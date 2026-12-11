#!/usr/bin/env node
/**
 * rules/overrides.json 支持版清单构建器。
 *
 * 官方 build-manifest.mjs 只按文件名推断分类（[书]/[画]），而本项目要求保留
 * 源文件原名（否则 App 会把已有源当成新增）。因此这里直接调用官方导出的
 * collectRules() + buildAiboxManifest()，把 overrides.json 里的 category、
 * groupTag、displayName 注入进去，其余行为与官方完全一致。
 *
 * overrides.json 格式（键为 rules/ 下的文件名）：
 *   {
 *     "轻之国度.js": { "category": "novel", "groupTag": "书", "displayName": "轻之国度" }
 *   }
 */
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import {
  collectRules,
  buildAiboxManifest,
  buildTvboxManifest,
} from './build-manifest.mjs'

function arg(name, fallback = '') {
  const i = process.argv.indexOf(name)
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : fallback
}

const dir = path.resolve(arg('--dir', 'rules'))
const out = path.resolve(arg('--out', 'dist'))
const name = arg('--name', 'aibox-sub')
const github = arg('--github', '')
const gitee = arg('--gitee', '')
// 源文件下载地址前缀。默认留空＝相对清单（官方推荐，适合全镜像）。
// 国内环境建议显式传 Gitee 绝对地址，避免 App 用主地址（GitHub）拼接而超时。
const base = arg('--base', '')

const overridesPath = path.join(dir, 'overrides.json')
let overrides = {}
if (fs.existsSync(overridesPath)) {
  overrides = JSON.parse(fs.readFileSync(overridesPath, 'utf8'))
  console.log(`读取 overrides: ${Object.keys(overrides).length} 条`)
} else {
  console.log('未找到 overrides.json，按文件名推断分类')
}

const { entries, libs, skipped, warnings } = collectRules(dir, { overrides, useGit: false })

// updatedAt 取文件 mtime，保证每次构建稳定
for (const item of [...entries, ...libs]) {
  delete item.updatedAt
}

const manifest = buildAiboxManifest(entries, { baseUrl: base, name, libs })

// 官方 extractVersion 用全局正则，会误抓到源码里诸如 need_version: 'false'
// 这类字段。这里改为只从 var rule = { ... } 顶层读取 version。
for (const site of manifest.sites) {
  const dirName = site.aibox.engineKind === 'py' ? 'py' : 'js';
  const full = path.join(dir, path.basename(decodeURIComponent(site.aibox.sourceUrl)));
  if (!fs.existsSync(full)) continue;
  const code = fs.readFileSync(full, 'utf8')
  const ruleAt = code.indexOf('var rule')
  if (ruleAt < 0) {
    // PY 源没有 var rule：从文件头部取 version= / __version__ 之类的声明，取不到就留空。
    if (dirName === 'py') {
      const head = code.slice(0, 4000)
      const m = head.match(/(?:^|\n)\s*(?:version|__version__)\s*[:=]\s*['"]([^'"]+)['"]/)
      if (m) site.aibox.version = m[1]
    }
    continue
  }
  const head = code.slice(ruleAt, ruleAt + 2000)
  const m = head.match(/\bversion\s*:\s*['"]([^'"]+)['"]/)
  site.aibox.version = m ? m[1] : ''
}

// 把 overrides 里的分组补充到产物中（官方 buildAiboxManifest 已含 groupTag）
const byCat = {}
for (const s of manifest.sites) byCat[s.aibox.category] = (byCat[s.aibox.category] || 0) + 1

// JS 源 + 依赖库进 dist/js/，PY 源进 dist/py/；两边都先清理旧文件，避免删除规则后残留。
const buckets = [
  { dir: 'js', ext: '.js' },
  { dir: 'py', ext: '.py' },
]
for (const bucket of buckets) {
  const bucketDir = path.join(out, bucket.dir)
  fs.mkdirSync(bucketDir, { recursive: true })
  for (const f of fs.readdirSync(bucketDir)) {
    if (f.toLowerCase().endsWith(bucket.ext)) fs.rmSync(path.join(bucketDir, f))
  }
  for (const item of [...entries, ...libs]) {
    if (!item.filename.toLowerCase().endsWith(bucket.ext)) continue
    fs.copyFileSync(path.join(dir, item.filename), path.join(bucketDir, item.filename))
  }
}

const text = `${JSON.stringify(manifest, null, 2)}\n`
fs.writeFileSync(path.join(out, 'aibox.json'), text, 'utf8')
fs.writeFileSync(path.join(out, 'sub.json'), text, 'utf8')
fs.writeFileSync(
  path.join(out, 'tvbox.json'),
  `${JSON.stringify(buildTvboxManifest(entries, { baseUrl: base }), null, 2)}\n`,
  'utf8',
)
fs.writeFileSync(path.join(out, '.gitattributes'), '* -text\n', 'utf8')
// 规则目录里的 overrides.json 不是规则，不要发布
fs.rmSync(path.join(out, 'js', 'overrides.json'), { force: true })

console.log(`规则 ${entries.length} 条，依赖库 ${libs.length} 个`)
console.log('分类: ' + JSON.stringify(byCat))
for (const s of skipped) console.log('  跳过 ' + s)
for (const w of warnings) console.log('  ⚠ ' + w)
if (github) console.log(`\n订阅地址：https://raw.githubusercontent.com/${github.replace('@', '/')}/dist/aibox.json`)
if (gitee) console.log(`Gitee 地址：https://gitee.com/${gitee.split('@')[0]}/raw/${gitee.split('@')[1] || 'main'}/dist/aibox.json`)
