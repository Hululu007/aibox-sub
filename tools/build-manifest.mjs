#!/usr/bin/env node
/**
 * 把一个装满 .js 规则的目录发布成订阅目录（清单 v2）。
 *
 * 输出目录结构（纯静态，扔到任何能 https 访问的地方即可：GitHub / Gitee / 对象存储 / 自建服务器）：
 *
 *   <out>/aibox.json     原生清单（App 推荐用这个）
 *   <out>/sub.json       与 aibox.json 相同，兼容旧地址
 *   <out>/tvbox.json     TVBox 形态
 *   <out>/js/*.js        规则本体 + 依赖库（_lib.*.js / base_*.js）
 *   <out>/.gitattributes 关闭换行转换，保证托管后字节不变、sha256 对得上
 *
 * 清单 v2 与 App 端解析器严格对应：
 *   { aiboxManifest: 2, name, updatedAt,
 *     libs:  [{ file, url, sha256, size }],
 *     sites: [{ title, aibox: { sourceUrl, sourceRef, category, groupTag, displayName,
 *                               sort, enabled, sha256, size, version, updatedAt } }] }
 *
 * 不传 --base 时所有地址都是相对清单的（如 `js/xxx.js`），同一份目录同时推到 GitHub、Gitee、
 * 自建服务器，App 从哪个地址拉到清单就从哪个地址下规则，备用地址天然可用。
 *
 * 分类与分组沿用 App 自己的命名约定：
 *   名称[分组].js       -> 分组为「分组」
 *   名称[书].js         -> 小说
 *   名称[画].js / [漫]  -> 漫画
 *   其余                -> 影视
 *   _名称.js            -> 与 App 一致，视为「已禁用」：装成 名称.js，enabled=false
 *   _lib.* / base_*.js  -> 依赖库，进 libs，不进 sites
 *
 * 用法：
 *   node build-manifest.mjs --dir ./rules --out ./dist
 *   node build-manifest.mjs --dir ./rules --out ./dist --github me/aibox-rules --gitee me/aibox-rules
 */
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

export const MANIFEST_SCHEMA = 2;
export const CATEGORIES = ['video', 'novel', 'comic', 'other'];
export const UNGROUPED = '未分组';

const MARKERS = [
  ['[书]', 'novel'],
  ['[画]', 'comic'],
  ['[漫]', 'comic'],
];

const PHP_SYSTEM_FILES = new Set(['config.php', 'index.php', 'test_runner.php']);
const LIBRARY_EXTS = new Set(['.js', '.cjs', '.mjs']);
// PY 源：AIBOX 的 Python 插件（yunwuee/AIBOX-python-runtime）执行 spider/py/*.py，
// 清单里对应 type=3 / lang=py / engineKind=py。这里只认 .py 为源规则。
const RULE_EXTS = new Set(['.js', '.py']);
const ENGINE_OF_EXT = { '.js': 'js', '.py': 'py' };

/** 与 App 的库文件判定保持一致。 */
export function isLibraryFile(filename) {
  const lower = filename.toLowerCase();
  if (lower.startsWith('_lib.')) return true;
  if (lower.startsWith('base_') && (lower.endsWith('.py') || lower.endsWith('.js'))) {
    return true;
  }
  return PHP_SYSTEM_FILES.has(lower);
}

/** 解析 `名称[分组].js`，前导下划线表示 App 里的「已禁用」。 */
export function parseRuleName(basename) {
  const ext = path.extname(basename);
  let stem = basename.slice(0, basename.length - ext.length);
  let enabled = true;
  if (stem.startsWith('_')) {
    enabled = false;
    stem = stem.slice(1);
  }
  const canonicalFilename = `${stem}${ext}`;
  let groupTag = '';
  const match = stem.match(/^(.*)\[([^\]]+)\]$/);
  if (match) {
    stem = match[1];
    const tag = match[2].trim();
    groupTag = tag === UNGROUPED ? '' : tag;
  }
  return { displayName: stem.trim(), groupTag, enabled, ext, canonicalFilename };
}

/** 按 App 的标记推断内容类型：影视 / 小说 / 漫画。 */
export function inferCategory(text) {
  for (const [marker, category] of MARKERS) {
    if (text.includes(marker)) return category;
  }
  if (text.includes('小说')) return 'novel';
  if (text.includes('漫画')) return 'comic';
  return 'video';
}

/** 与 App 的 SourceFileManager.extractVersionFromCode 一致。 */
export function extractVersion(code) {
  const quoted = code.match(/version\s*:\s*['"]([^'"]+)['"]/);
  if (quoted) return quoted[1];
  const bare = code.match(/version\s*:\s*(\d+(?:\.\d+)*)/);
  return bare ? bare[1] : '';
}

/**
 * App 端对「下载到的文本再按 UTF-8 编码后的字节」做 sha256。
 *
 * 与原始字节的唯一差别是 BOM：Dart 解码 UTF-8 时会去掉开头的 EF BB BF，
 * 所以这里也先去掉 BOM 再哈希，带 BOM 的规则才不会每次都校验失败。
 * 非法 UTF-8 的文件 App 解码时会被替换字符，哈希必然对不上，由调用方提前告警。
 */
const UTF8_BOM = Buffer.from([0xef, 0xbb, 0xbf]);

export function stripBom(buffer) {
  return buffer.subarray(0, 3).equals(UTF8_BOM) ? buffer.subarray(3) : buffer;
}

export function sha256Of(buffer) {
  return crypto.createHash('sha256').update(stripBom(buffer)).digest('hex');
}

function isValidUtf8(buffer) {
  try {
    new TextDecoder('utf-8', { fatal: true }).decode(buffer);
    return true;
  } catch {
    return false;
  }
}

/** 优先用 git 的最后提交时间（CI 里 checkout 后 mtime 全是同一时刻），否则用 mtime。 */
function fileUpdatedAt(full, { useGit }) {
  if (useGit) {
    const result = spawnSync('git', ['log', '-1', '--format=%cI', '--', path.basename(full)], {
      cwd: path.dirname(full),
      encoding: 'utf8',
    });
    const value = result.status === 0 ? result.stdout.trim() : '';
    if (value) return new Date(value).toISOString();
  }
  return fs.statSync(full).mtime.toISOString();
}

function insideGitRepo(dir) {
  const result = spawnSync('git', ['rev-parse', '--show-toplevel'], { cwd: dir, encoding: 'utf8' });
  return result.status === 0 ? result.stdout.trim() : '';
}

/**
 * 扫描目录得到清单条目。
 * @param {string} rulesDir 规则目录
 * @param {{overrides?: Record<string, object>, useGit?: boolean}} [options]
 */
export function collectRules(rulesDir, { overrides = {}, useGit = false } = {}) {
  if (!fs.existsSync(rulesDir)) {
    throw new Error(`规则目录不存在：${rulesDir}`);
  }

  const filenames = fs
    .readdirSync(rulesDir)
    .filter((name) => fs.statSync(path.join(rulesDir, name)).isFile())
    .sort();

  const entries = [];
  const libs = [];
  const skipped = [];
  const warnings = [];
  const seen = new Map();
  let nextSort = 0;

  for (const filename of filenames) {
    const full = path.join(rulesDir, filename);
    const lowerExt = path.extname(filename).toLowerCase();
    if (filename.startsWith('.') || ['.json', '.md', '.html'].includes(lowerExt)) continue;
    const library = isLibraryFile(filename);
    // 依赖库允许 .js / .cjs / .mjs（drpy 引擎里 _lib.*.cjs 很常见）；源规则只装 .js 与 .py。
    if (library ? !LIBRARY_EXTS.has(lowerExt) : !RULE_EXTS.has(lowerExt)) {
      skipped.push(`${filename}（订阅只安装 .js / .py 规则）`);
      continue;
    }

    const buffer = fs.readFileSync(full);
    if (!isValidUtf8(buffer)) {
      warnings.push(`${filename} 不是合法的 UTF-8，App 端校验会失败，请转成 UTF-8 再发布`);
    }
    const common = {
      filename,
      sha256: sha256Of(buffer),
      size: buffer.length,
      updatedAt: fileUpdatedAt(full, { useGit }),
    };

    if (library) {
      libs.push(common);
      continue;
    }

    const override = overrides[filename] ?? {};
    const parsed = parseRuleName(filename);
    const key = parsed.canonicalFilename.toLowerCase();
    if (seen.has(key)) {
      warnings.push(`${filename} 与 ${seen.get(key)} 装进 App 后是同一个文件，已跳过前者`);
      continue;
    }
    seen.set(key, filename);
    // .py 也要去掉扩展名，否则 moduleName / stem 会带上 「.py」，与 App 的模块名对不上。
    const stem = parsed.canonicalFilename.replace(/\.(js|py)$/i, '');
    entries.push({
      ...common,
      canonicalFilename: parsed.canonicalFilename,
      moduleName: filename.replace(/\.(js|py)$/i, ''),
      engineKind: ENGINE_OF_EXT[lowerExt] || 'js',
      displayName: (override.displayName ?? parsed.displayName) || stem,
      groupTag: override.groupTag ?? parsed.groupTag,
      category: CATEGORIES.includes(override.category)
        ? override.category
        : inferCategory(`${parsed.displayName}${filename}`),
      enabled: override.enabled ?? parsed.enabled,
      sort: override.sort ?? nextSort++,
      version: extractVersion(buffer.toString('utf8')),
    });
  }

  return { entries, libs, skipped, warnings };
}

function trimSlash(value) {
  return String(value ?? '').replace(/\/+$/, '');
}

function prefixOf(baseUrl, dir) {
  const base = trimSlash(baseUrl);
  return base ? `${base}/${dir}/` : `${dir}/`;
}

function latest(items) {
  return items.reduce((max, item) => (item.updatedAt > max ? item.updatedAt : max), '');
}

/** App 接收的原生清单（v2）。baseUrl 为空时地址全部相对清单。 */
export function buildAiboxManifest(entries, { baseUrl = '', name = '', libs = [] } = {}) {
  return {
    aiboxManifest: MANIFEST_SCHEMA,
    name,
    updatedAt: latest([...entries, ...libs]),
    libs: libs.map((lib) => ({
      file: lib.filename,
      url: `${prefixOf(baseUrl, 'js')}${encodeURIComponent(lib.filename)}`,
      sha256: lib.sha256,
      size: lib.size,
    })),
    sites: entries.map((entry) => {
      // PY 源要从 py/ 取、并落到 spider/py/；JS 源保持原来的 js/ 与 spider/js/。
      const dir = entry.engineKind === 'py' ? 'py' : 'js';
      return {
        title: entry.displayName,
        aibox: {
          sourceUrl: `${prefixOf(baseUrl, dir)}${encodeURIComponent(entry.filename)}`,
          sourceRef: `spider/${dir}/${entry.canonicalFilename ?? entry.filename}`,
          category: entry.category,
          groupTag: entry.groupTag,
          displayName: entry.displayName,
          sort: entry.sort,
          enabled: entry.enabled,
          // 缺省不写，避免改动既有 JS 源的清单字节。
          ...(entry.engineKind === 'py' ? { engineKind: 'py' } : {}),
          sha256: entry.sha256,
          size: entry.size,
          version: entry.version ?? '',
          updatedAt: entry.updatedAt ?? '',
        },
      };
    }),
    parses: [],
  };
}

/**
 * TVBox 形态，App 由 api 推导出 /js/<模块>.js。
 * 注意：别的 TVBox 客户端大多不认相对地址，要给它们用就传 --base。
 */
export function buildTvboxManifest(entries, { baseUrl = '' } = {}) {
  const prefix = prefixOf(baseUrl, 'api');
  return {
    // TVBox 客户端没有 Python 执行器，PY 源不放进 tvbox 清单，只留在 aibox.json。
    sites: entries
      .filter((entry) => entry.engineKind !== 'py')
      .map((entry) => ({
        key: `aibox-sub-${entry.moduleName}`,
        name: entry.displayName,
        type: 4,
        api: `${prefix}${encodeURIComponent(entry.moduleName)}`,
        searchable: 1,
        quickSearch: 1,
        filterable: 0,
      })),
    parses: [],
  };
}

/** 生成各托管平台的订阅地址，主地址在前，其余作为 App 里的备用地址。 */
export function hostingUrls({ github = '', gitee = '', repoPath = '', file = 'aibox.json' } = {}) {
  const sub = repoPath ? `${trimSlash(repoPath).replace(/^\/+/, '')}/` : '';
  const split = (spec) => {
    const [repo, branch = 'main'] = spec.split('@');
    const [owner, name] = repo.split('/');
    if (!owner || !name) throw new Error(`仓库格式应为 owner/repo[@branch]：${spec}`);
    return { owner, name, branch };
  };
  const urls = [];
  if (github) {
    const { owner, name, branch } = split(github);
    urls.push({
      label: 'GitHub raw',
      url: `https://raw.githubusercontent.com/${owner}/${name}/${branch}/${sub}${file}`,
    });
    urls.push({
      label: 'jsDelivr（GitHub 的 CDN）',
      url: `https://cdn.jsdelivr.net/gh/${owner}/${name}@${branch}/${sub}${file}`,
      purge: `https://purge.jsdelivr.net/gh/${owner}/${name}@${branch}/${sub}${file}`,
    });
  }
  if (gitee) {
    const { owner, name, branch } = split(gitee);
    urls.push({
      label: 'Gitee raw',
      url: `https://gitee.com/${owner}/${name}/raw/${branch}/${sub}${file}`,
    });
  }
  return urls;
}

/**
 * 写出完整的发布目录。
 * @returns {{ entries, libs, skipped, warnings, outDir, written: string[] }}
 */
export function publish({ dir, out, base = '', name = '', copy = true, useGit } = {}) {
  const rulesDir = path.resolve(dir);
  const outDir = path.resolve(out);
  const jsDir = path.join(outDir, 'js');
  const pyDir = path.join(outDir, 'py');
  const git = useGit ?? Boolean(insideGitRepo(rulesDir));
  const collected = collectRules(rulesDir, { useGit: git });
  const { entries, libs } = collected;
  const written = [];

  fs.mkdirSync(outDir, { recursive: true });
  const sameDir = path.resolve(jsDir) === rulesDir;
  if (copy && !sameDir) {
    if (outDir === rulesDir || rulesDir.startsWith(jsDir + path.sep)) {
      throw new Error('--out 不能是规则目录本身，请换一个输出目录');
    }
    // JS 源 + 依赖库 -> dist/js/；PY 源 -> dist/py/。两边都清理陈旧文件。
    const buckets = [
      { dir: jsDir, ext: '.js' },
      { dir: pyDir, ext: '.py' },
    ];
    for (const bucket of buckets) {
      fs.mkdirSync(bucket.dir, { recursive: true });
      const keep = new Set(
        [...entries, ...libs]
          .filter((item) => item.filename.toLowerCase().endsWith(bucket.ext))
          .map((item) => item.filename),
      );
      // 只清理本工具管理的同类文件：规则删掉后发布目录里也要跟着消失，App 才能看到「远端已移除」。
      for (const stale of fs.readdirSync(bucket.dir)) {
        if (stale.toLowerCase().endsWith(bucket.ext) && !keep.has(stale)) {
          fs.rmSync(path.join(bucket.dir, stale));
        }
      }
      for (const name of keep) {
        fs.copyFileSync(path.join(rulesDir, name), path.join(bucket.dir, name));
      }
    }
  }

  const manifest = buildAiboxManifest(entries, { baseUrl: base, name, libs });
  const manifestText = `${JSON.stringify(manifest, null, 2)}\n`;
  for (const file of ['aibox.json', 'sub.json']) {
    fs.writeFileSync(path.join(outDir, file), manifestText, 'utf8');
    written.push(path.join(outDir, file));
  }
  fs.writeFileSync(
    path.join(outDir, 'tvbox.json'),
    `${JSON.stringify(buildTvboxManifest(entries, { baseUrl: base }), null, 2)}\n`,
    'utf8',
  );
  written.push(path.join(outDir, 'tvbox.json'));
  // 关键：git 的换行转换会改掉规则字节，导致 App 端 sha256 校验失败。
  fs.writeFileSync(path.join(outDir, '.gitattributes'), '* -text\n', 'utf8');
  written.push(path.join(outDir, '.gitattributes'));

  return { ...collected, outDir, written };
}

function parseArgs(argv) {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const options = {
    dir: path.join(here, 'rules'),
    out: path.join(here, 'dist'),
    base: '',
    name: '',
    copy: true,
    github: '',
    gitee: '',
    repoPath: null,
  };
  const valueOf = (index, flag) => {
    const value = argv[index + 1];
    if (value === undefined || value.startsWith('--')) {
      console.error(`${flag} 需要一个值`);
      process.exit(1);
    }
    return value;
  };
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    switch (arg) {
      case '--dir':
        options.dir = path.resolve(valueOf(index, arg));
        index += 1;
        break;
      case '--out':
        options.out = path.resolve(valueOf(index, arg));
        index += 1;
        break;
      case '--base':
        options.base = valueOf(index, arg);
        index += 1;
        break;
      case '--name':
        options.name = valueOf(index, arg);
        index += 1;
        break;
      case '--github':
        options.github = valueOf(index, arg);
        index += 1;
        break;
      case '--gitee':
        options.gitee = valueOf(index, arg);
        index += 1;
        break;
      case '--repo-path':
        options.repoPath = valueOf(index, arg);
        index += 1;
        break;
      case '--no-copy':
        options.copy = false;
        break;
      case '--help':
      case '-h':
        console.log(
          [
            '用法：node build-manifest.mjs [--dir <规则目录>] [--out <发布目录>] [选项]',
            '',
            '--dir        规则目录，默认 ./rules',
            '--out        发布目录，默认 ./dist；会写出 aibox.json / tvbox.json / js/',
            '--name       清单名称，显示在 App 的订阅卡片上',
            '--base       清单里用的绝对地址前缀；不传则全部用相对地址（推荐，镜像通用）',
            '--no-copy    不复制规则到 <out>/js（规则目录本身就是 <out>/js 时自动跳过）',
            '--github     owner/repo[@branch]，打印 GitHub raw 与 jsDelivr 地址',
            '--gitee      owner/repo[@branch]，打印 Gitee raw 地址',
            '--repo-path  发布目录在仓库里的路径，默认按 git 自动推断',
          ].join('\n'),
        );
        process.exit(0);
        break;
      default:
        console.error(`未知参数：${arg}`);
        process.exit(1);
    }
  }
  return options;
}

function main() {
  const options = parseArgs(process.argv.slice(2));
  const repoRoot = insideGitRepo(path.resolve(options.dir));
  const name = options.name || (repoRoot ? path.basename(repoRoot) : path.basename(options.dir));
  const result = publish({
    dir: options.dir,
    out: options.out,
    base: options.base,
    name,
    copy: options.copy,
  });

  const disabled = result.entries.filter((entry) => !entry.enabled).length;
  console.log(`规则目录：${options.dir}`);
  console.log(`发布目录：${result.outDir}`);
  console.log(`清单名称：${name}`);
  console.log(`地址形式：${options.base ? `绝对（${options.base}）` : '相对清单（镜像通用）'}`);
  console.log(
    `规则 ${result.entries.length} 条${disabled ? `（其中 ${disabled} 条默认不启用）` : ''}，依赖库 ${result.libs.length} 个`,
  );
  for (const item of result.skipped) console.log(`  跳过：${item}`);
  for (const item of result.warnings) console.log(`  ⚠ ${item}`);

  let repoPath = options.repoPath;
  if (repoPath === null) {
    const root = insideGitRepo(result.outDir);
    repoPath = root ? path.relative(root, result.outDir).split(path.sep).join('/') : path.basename(result.outDir);
  }
  const urls = hostingUrls({ github: options.github, gitee: options.gitee, repoPath });
  if (urls.length) {
    console.log('');
    console.log('推送到仓库后，在 App「设置 › 源订阅 › 添加订阅」里：');
    console.log(`  订阅地址：${urls[0].url}`);
    for (const item of urls.slice(1)) console.log(`  备用地址：${item.url}    # ${item.label}`);
    const purge = urls.find((item) => item.purge);
    if (purge) console.log(`更新后可访问 ${purge.purge} 立即刷新 jsDelivr 缓存。`);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main();
  } catch (error) {
    console.error(error?.message ?? error);
    process.exit(1);
  }
}
