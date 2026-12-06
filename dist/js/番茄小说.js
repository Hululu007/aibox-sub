/*
@header({
  searchable: 2,
  filterable: 1,
  quickSearch: 0,
  title: '番茄小说[纯协议]',
  author: 'aibox/纯协议',
  '类型': '小说',
  logo: 'https://www.18zf.net/d/file/p/2023/1107/3ty5orktxrc.jpg',
  lang: 'ds'
})
*/
/**
 * 番茄小说 · 纯 JS 协议源（不依赖 Java / Python / 原生 so）
 *
 *  - 内置 TikTok-Encryption 风格四签名：x-gorgon / x-argus / x-ladon / x-khronos
 *  - registerkey AES + 正文 AES-CBC + gzip
 *  - Web 兜底：分类 + 书库 + 目录
 *  - 若注入了 globalThis.__fqSign 则优先用外部签名，失败再回退纯 JS
 */

// ───────── 可选 Node 内置 ─────────
let nodeCrypto = null;
let nodeZlib = null;
try {
  nodeCrypto = require('crypto');
} catch (e) {}
try {
  nodeZlib = require('zlib');
} catch (e) {}

const REG_KEY = 'ac25c67ddd8f38c1b37a2348828e222e';

const DEVICE = {
  userAgent:
    'com.dragon.read.oversea.gp/68132 (Linux; U; Android 13; zh_CN; Sirius; Build/V417IR;tt-ok/3.12.13.4-tiktok)',
  cookie: 'store-region=cn-zj; store-region-src=did; install_id=573270579220059',
  aid: '1967',
  cdid: '9daf93bf-4dcf-417e-8795-20284ad26a1f',
  deviceBrand: 'Xiaomi',
  deviceId: '1778337441136410',
  deviceType: 'Sirius',
  dpi: '440',
  hostAbi: 'arm64-v8a',
  installId: '573270579220059',
  resolution: '2244*1080',
  romVersion: 'V417IR+release-keys',
  updateVersionCode: '68132',
  versionCode: '68132',
  versionName: '6.8.1.32',
  osVersion: '13',
  osApi: '33',
};

const PATHS = {
  baseB: 'https://api5-normal-sinfonlineb.fqnovel.com',
  baseC: 'https://api5-normal-sinfonlinec.fqnovel.com',
  search: '/reading/bookapi/search/tab/v',
  directory: '/reading/bookapi/directory/all_items/v',
  batchFull: '/reading/reader/batch_full/v',
  registerKey: '/reading/crypt/registerkey',
};

const BOOK_META = new Map();

function rememberBook(raw = {}) {
  const bookId = String(raw.book_id || raw.bookId || raw.id || '').trim();
  if (!bookId) return null;
  const previous = BOOK_META.get(bookId) || {};
  const meta = {
    bookId,
    name: decodeText(raw.book_name || raw.bookName || raw.name || previous.name || ''),
    author: decodeText(raw.author || raw.author_name || previous.author || ''),
    cover:
      raw.thumb_url ||
      raw.cover_url ||
      raw.cover ||
      (raw.thumb_uri ? 'http://p6-novel.byteimg.com/large/' + raw.thumb_uri : '') ||
      previous.cover ||
      '',
    content: decodeText(
      raw.abstract || raw.book_abstract || raw.description || previous.content || ''
    ),
  };
  BOOK_META.delete(bookId);
  BOOK_META.set(bookId, meta);
  while (BOOK_META.size > 500) BOOK_META.delete(BOOK_META.keys().next().value);
  return meta;
}

function safeEpisodeTitle(value, fallback) {
  return String(value || fallback || '正文')
    .replace(/#/g, '＃')
    .replace(/\$/g, '＄')
    .replace(/\r?\n/g, ' ')
    .trim();
}

function buildChapterInput(bookId, chapterId, title) {
  return (
    'fq://chapter/' +
    encodeURIComponent(String(chapterId)) +
    '?bookId=' +
    encodeURIComponent(String(bookId)) +
    '&title=' +
    encodeURIComponent(String(title || '正文'))
  );
}

function parseChapterInput(value) {
  const input = String(value || '');
  if (input.startsWith('fq://chapter/')) {
    const parsed = new URL(input);
    return {
      itemId: decodeURIComponent(parsed.pathname.split('/').filter(Boolean).pop() || ''),
      bookId: parsed.searchParams.get('bookId') || '',
      title: parsed.searchParams.get('title') || '正文',
    };
  }
  const parts = input.split('@');
  return {
    itemId: parts[0],
    bookId: parts[1] || parts[0],
    title: parts[2] || '正文',
  };
}

// ───────── 工具 ─────────
function hexToBuf(hex) {
  return Buffer.from(hex, 'hex');
}
function bufToHexU(buf) {
  return Buffer.from(buf).toString('hex').toUpperCase();
}
function md5Hex(s) {
  if (!nodeCrypto) return '';
  return nodeCrypto.createHash('md5').update(s).digest('hex');
}
function md5Buf(s) {
  return nodeCrypto.createHash('md5').update(s).digest();
}
function uuid() {
  if (nodeCrypto?.randomUUID) return nodeCrypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

/**
 * 从 img 标签生成阅读器可识别的插图行标记：
 * @@IMG:宽x高@@https://...@@
 */
function _imgTagToMarker(tag) {
  if (!tag) return '';
  const srcM = tag.match(/\bsrc\s*=\s*["']([^"']+)["']/i);
  if (!srcM) return '';
  let src = srcM[1]
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
  if (!src || !/^https?:\/\//i.test(src)) return '';
  const w =
    (tag.match(/\bimg-width\s*=\s*["']?(\d+)/i) ||
      tag.match(/\bwidth\s*=\s*["']?(\d+)/i) ||
      [])[1] || '0';
  const h =
    (tag.match(/\bimg-height\s*=\s*["']?(\d+)/i) ||
      tag.match(/\bheight\s*=\s*["']?(\d+)/i) ||
      [])[1] || '0';
  return `@@IMG:${w}x${h}@@${src}@@`;
}

/**
 * 番茄 App 正文 HTML → 纯文本（保留插图标记）
 * - 去掉 <style> 标题皮肤/卷图装饰，避免 CSS 进正文
 * - 正文插图（data-fanqie-type=image）转为 @@IMG:...@@ 标记供 Flutter 渲染
 */
function htmlToText(html) {
  if (!html) return '';
  let s = String(html);
  // 只取 body
  const bodyMatch = s.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  if (bodyMatch) s = bodyMatch[1];
  // 去掉样式/脚本/头/注释（必须整段删除，不能只剥标签）
  s = s.replace(/<!--[\s\S]*?-->/g, '');
  s = s.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
  s = s.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  s = s.replace(/<head\b[^>]*>[\s\S]*?<\/head>/gi, '');
  // 卷图、装饰图（非正文插图）
  s = s.replace(/<p[^>]*class="[^"]*volumePicture[^"]*"[^>]*>[\s\S]*?<\/p>/gi, '');
  s = s.replace(/<div[^>]*class="[^"]*pageBg[^"]*"[^>]*>[\s\S]*?<\/div>/gi, '');

  // 番茄插图块：div[data-fanqie-type=image] > p.picture > img + 可选 p.pictureDesc
  // 图注用 @@CAP@@...@@，阅读器可单独样式，避免与正文段落混排
  s = s.replace(
    /<div\b[^>]*data-fanqie-type\s*=\s*["']image["'][^>]*>[\s\S]*?<\/div>/gi,
    (block) => {
      const imgTag = (block.match(/<img\b[^>]*>/i) || [])[0] || '';
      const marker = _imgTagToMarker(imgTag);
      let desc = '';
      const descM = block.match(
        /class\s*=\s*["'][^"']*pictureDesc[^"']*["'][^>]*>([\s\S]*?)<\/p>/i
      );
      if (descM) {
        desc = descM[1]
          .replace(/<[^>]+>/g, '')
          .r2eplace(/&nbsp;/g, ' ')
          .replace(/&amp;/g, '&')
          .replace(/&lt;/g, '<')
          .replace(/&gt;/g, '>')
          .replace(/&quot;/g, '"')
          .replace(/@@/g, '')
          .replace(/\s+/g, ' ')
          .trim();
      }
      if (!marker && !desc) return '\n';
      let out = '\n';
      if (marker) out += marker + '\n';
      if (desc) out += '@@CAP@@' + desc + '@@\n';
      return out;
    }
  );
  // 保护图注标记
  // （与 IMG 标记一并在下方 holders 中保护）
  // 残留独立 img（非卷图）
  s = s.replace(/<img\b[^>]*>/gi, (tag) => {
    const marker = _imgTagToMarker(tag);
    return marker ? '\n' + marker + '\n' : '';
  });

  // 保护插图/图注标记，避免后续清 CSS/URL 时误伤
  const holders = [];
  s = s.replace(/@@IMG(?::\d+x\d+)?@@[\s\S]*?@@/g, (m) => {
    const i = holders.length;
    holders.push(m.replace(/\s+/g, ' ').trim());
    return `\n@@HOLD${i}@@\n`;
  });
  s = s.replace(/@@CAP@@[\s\S]*?@@/g, (m) => {
    const i = holders.length;
    holders.push(m.replace(/\s+/g, ' ').trim());
    return `\n@@HOLD${i}@@\n`;
  });

  // 块级换行
  s = s.replace(/<\s*br\s*\/?>/gi, '\n');
  s = s.replace(/<\/\s*(?:p|div|h[1-6]|li|tr|blockquote)\s*>/gi, '\n');
  s = s.replace(/<\s*(?:p|div|h[1-6]|li|tr|blockquote)\b[^>]*>/gi, '');
  // 其余标签
  s = s.replace(/<[^>]+>/g, '');
  s = s
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => {
      try {
        return String.fromCharCode(Number(n));
      } catch {
        return '';
      }
    });
  // 去掉残留 CSS 痕迹（兜底）；此时插图 URL 已保护
  s = s.replace(/\{[^{}]{0,400}\}/g, '');
  s = s.replace(/\/\*[\s\S]*?\*\//g, '');
  s = s.replace(/https?:\/\/[^\s]+/g, '');
  // 还原插图标记
  s = s.replace(/@@HOLD(\d+)@@/g, (_, i) => holders[Number(i)] || '');
  s = s.replace(/[ \t]+\n/g, '\n').replace(/\n[ \t]+/g, '\n');
  s = s.replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  return s;
}

// 字库解码（web 书库书名）
function decodeText(text) {
  const CODE_ST = 58344;
  const charset = [
    '体','y','十','现','快','便','话','却','月','物','水','的','放','知','爱','万','','表','风','理','O','老','也','p','常','克','平','几','最','主','她','s','将','法','情','o','光','a','我','呢','J','员','太','每','望','受','教','w','利','军','已','U','人','如','变','得','要','少','斯','门','电','m','男','没','A','K','国','时','中','走','么','何','口','小','向','问','轻','T','d','神','下','间','车','f','G','度','D','又','大','面','远','就','写','j','给','通','起','实','E','','它','去','S','到','道','数','吃','们','加','P','是','云','把','事','西','多','界','','发','新','外','活','解','孩','只','作','前','Y','尔','经','','u','心','告','父','等','Q','民','全','这','9','果','安','','i','母','8','r','说','任','先','和','地','C','张','战','场','g','像','c','q','你','使','','样','总','目','x','性','处','音','头','','应','乐','关','能','花','l','当','名','手','4','重','字','声','力','友','然','生','代','内','里','本','回','真','入','师','象','','0','点','R','亲','V','种','动','英','命','Z','h','X','做','特','边','高','有','B','为','期','自','年','马','认','出','接','至','H','正','方','感','所','明','者','稜','F','住','学','还','分','意','更','其','n','但','比','觉','以','由','死','家','让','失','士','L','2','I','金','叫','身','报','听','W','再','原','山','海','白','很','见','5','直','位','第','工','个','开','岁','好','用','都','于','可','同','3','次','四','','日','信','与','女','笑','满','并','部','什','不','从','或','机','此','','了','记','三','e','些','b','N','夫','会','才','儿','眼','两','美','被','一','公','来','立','z','长','对','己','看','k','许','因','相','色','后','往','打','结','格','过','世','气','7','子','条','在','书','之','定','v','拉','成','进','带','着','东','上','想','天','他','妈','1','文','而','路','那','别','德','6','M','t','行','候','难',
  ];
  let out = '';
  for (let i = 0; i < text.length; i++) {
    const cc = text.charCodeAt(i);
    if (cc >= CODE_ST && cc <= 58715) {
      const ch = charset[cc - CODE_ST];
      out += ch && ch !== '?' ? ch : text[i];
    } else out += text[i];
  }
  return out;
}

// ───────── AES / registerkey（FqCrypto） ─────────
function aesDecryptB64(encoded, keyHex) {
  if (!nodeCrypto) throw new Error('需要 node crypto 模块（请加入 drpy）');
  const raw = Buffer.from(encoded, 'base64');
  if (raw.length < 16) throw new Error('Encrypted data too short');
  const iv = raw.subarray(0, 16);
  const data = raw.subarray(16);
  const decipher = nodeCrypto.createDecipheriv('aes-128-cbc', hexToBuf(keyHex), iv);
  return Buffer.concat([decipher.update(data), decipher.final()]);
}

function gunzipMaybe(buf) {
  if (!nodeZlib) return buf;
  if (buf.length >= 2 && buf[0] === 0x1f && buf[1] === 0x8b) return nodeZlib.gunzipSync(buf);
  try {
    return nodeZlib.inflateSync(buf);
  } catch {
    return buf;
  }
}

function decryptContent(encryptedB64, keyHex) {
  return gunzipMaybe(aesDecryptB64(encryptedB64, keyHex)).toString('utf8');
}

function getRealKey(registerKeyB64) {
  const plain = aesDecryptB64(registerKeyB64, REG_KEY);
  return bufToHexU(plain).slice(0, 32);
}

function newRegisterKeyContent(deviceId, strVal = '0') {
  if (!nodeCrypto) throw new Error('需要 node crypto');
  const did = BigInt(deviceId);
  const val = BigInt(strVal);
  const combined = Buffer.alloc(16);
  combined.writeBigUInt64LE(did, 0);
  combined.writeBigUInt64LE(val, 8);
  const iv = nodeCrypto.randomBytes(16);
  const cipher = nodeCrypto.createCipheriv('aes-128-cbc', hexToBuf(REG_KEY), iv);
  const enc = Buffer.concat([cipher.update(combined), cipher.final()]);
  return Buffer.concat([iv, enc]).toString('base64');
}

// ───────── 纯 JS 四签名（TikTok-Encryption 移植，BigInt 64 位） ─────────
const _FQ_MASK64 = (1n << 64n) - 1n;
const _FQ_LICENSE = 1611921764;

function _rotl32(a, k) {
  k %= 32;
  return ((a << k) | (a >>> (32 - k))) >>> 0;
}
const _SM3_IV = [1937774191, 1226093241, 388252375, 3666478592, 2842636476, 372324522, 3817729613, 2969243214];
const _SM3_TJ = (() => {
  const t = [];
  for (let i = 0; i < 16; i++) t.push(2043430169);
  for (let i = 0; i < 48; i++) t.push(2055708042);
  return t;
})();
function _sm3Hash(msg) {
  const arr = Array.from(Buffer.isBuffer(msg) || msg instanceof Uint8Array ? msg : Buffer.from(msg));
  const len1 = arr.length;
  arr.push(0x80);
  let reserve1 = (len1 % 64) + 1;
  let rangeEnd = 56;
  if (reserve1 > rangeEnd) rangeEnd += 64;
  for (let i = reserve1; i < rangeEnd; i++) arr.push(0x00);
  let bitLength = len1 * 8;
  const bitLengthStr = [];
  for (let i = 0; i < 8; i++) {
    bitLengthStr.push(bitLength % 0x100);
    bitLength = Math.floor(bitLength / 0x100);
  }
  for (let i = 7; i >= 0; i--) arr.push(bitLengthStr[i]);
  const groupCount = Math.round(arr.length / 64);
  let V = _SM3_IV.slice();
  for (let gi = 0; gi < groupCount; gi++) {
    const B = arr.slice(gi * 64, (gi + 1) * 64);
    const W = [];
    for (let i = 0; i < 16; i++) {
      W.push(((B[i * 4] << 24) | (B[i * 4 + 1] << 16) | (B[i * 4 + 2] << 8) | B[i * 4 + 3]) >>> 0);
    }
    for (let j = 16; j < 68; j++) {
      const p1 = (W[j - 16] ^ W[j - 9] ^ _rotl32(W[j - 3], 15)) >>> 0;
      const p1x = (p1 ^ _rotl32(p1, 15) ^ _rotl32(p1, 23)) >>> 0;
      W[j] = (p1x ^ _rotl32(W[j - 13], 7) ^ W[j - 6]) >>> 0;
    }
    const W1 = [];
    for (let j = 0; j < 64; j++) W1[j] = (W[j] ^ W[j + 4]) >>> 0;
    let [A, B0, C, D, E, F, G, H] = V;
    for (let j = 0; j < 64; j++) {
      const FF = j < 16 ? (A ^ B0 ^ C) >>> 0 : ((A & B0) | (A & C) | (B0 & C)) >>> 0;
      const GG = j < 16 ? (E ^ F ^ G) >>> 0 : ((E & F) | (~E & G)) >>> 0;
      const SS1 = _rotl32((_rotl32(A, 12) + E + _rotl32(_SM3_TJ[j], j)) >>> 0, 7);
      const SS2 = (SS1 ^ _rotl32(A, 12)) >>> 0;
      const TT1 = (FF + D + SS2 + W1[j]) >>> 0;
      const TT2 = (GG + H + SS1 + W[j]) >>> 0;
      D = C;
      C = _rotl32(B0, 9);
      B0 = A;
      A = TT1;
      H = G;
      G = _rotl32(F, 19);
      F = E;
      E = (TT2 ^ _rotl32(TT2, 9) ^ _rotl32(TT2, 17)) >>> 0;
    }
    V = [(A ^ V[0]) >>> 0, (B0 ^ V[1]) >>> 0, (C ^ V[2]) >>> 0, (D ^ V[3]) >>> 0, (E ^ V[4]) >>> 0, (F ^ V[5]) >>> 0, (G ^ V[6]) >>> 0, (H ^ V[7]) >>> 0];
  }
  const out = Buffer.alloc(32);
  for (let i = 0; i < 8; i++) out.writeUInt32BE(V[i], i * 4);
  return out;
}

function _ror64(value, count) {
  count = BigInt(count) % 64n;
  value = BigInt(value) & _FQ_MASK64;
  return ((value >> count) | (value << (64n - count))) & _FQ_MASK64;
}
function _rol64(value, count) {
  count = BigInt(count) % 64n;
  value = BigInt(value) & _FQ_MASK64;
  return ((value << count) | (value >> (64n - count))) & _FQ_MASK64;
}
function _simonEnc(pt, k) {
  const key = [BigInt(k[0]), BigInt(k[1]), BigInt(k[2]), BigInt(k[3])];
  const Z = 0x3dc94c3a046d678bn;
  for (let i = 4; i < 72; i++) {
    let tmp = _ror64(key[i - 1], 3);
    tmp = tmp ^ key[i - 3];
    tmp = tmp ^ _ror64(tmp, 1);
    const zb = (Z >> BigInt((i - 4) % 62)) & 1n;
    key[i] = ((~key[i - 4]) & _FQ_MASK64) ^ tmp ^ zb ^ 3n;
    key[i] &= _FQ_MASK64;
  }
  let x_i = BigInt(pt[0]) & _FQ_MASK64;
  let x_i1 = BigInt(pt[1]) & _FQ_MASK64;
  for (let i = 0; i < 72; i++) {
    const tmp = x_i1;
    const f = _rol64(x_i1, 1) & _rol64(x_i1, 8);
    x_i1 = (x_i ^ f ^ _rol64(x_i1, 2) ^ key[i]) & _FQ_MASK64;
    x_i = tmp;
  }
  return [x_i, x_i1];
}

function _pkcs7Pad(buf, block = 16) {
  const pad = block - (buf.length % block);
  return Buffer.concat([buf, Buffer.alloc(pad, pad)]);
}

function _encodeProto(obj) {
  const data = [];
  const write0 = (b) => data.push(b & 0xff);
  const writeVarint = (vint) => {
    let v = Number(BigInt(vint) & 0xffffffffn) >>> 0;
    while (v > 0x80) {
      write0((v & 0x7f) | 0x80);
      v >>>= 7;
    }
    write0(v & 0x7f);
  };
  const writeString = (bytes) => {
    const buf = Buffer.isBuffer(bytes) ? bytes : Buffer.from(bytes);
    writeVarint(buf.length);
    for (const b of buf) write0(b);
  };
  for (const [k, v] of Object.entries(obj)) {
    const idx = Number(k);
    if (typeof v === 'number' || typeof v === 'bigint') {
      writeVarint((idx << 3) | 0);
      writeVarint(v);
    } else if (typeof v === 'string') {
      writeVarint((idx << 3) | 2);
      writeString(Buffer.from(v, 'utf8'));
    } else if (Buffer.isBuffer(v) || v instanceof Uint8Array) {
      writeVarint((idx << 3) | 2);
      writeString(v);
    } else if (v && typeof v === 'object') {
      writeVarint((idx << 3) | 2);
      writeString(_encodeProto(v));
    }
  }
  return Buffer.from(data);
}

function _hexByte(num) {
  const s = (num & 0xff).toString(16);
  return s.length < 2 ? '0' + s : s;
}
function _reverseByte(num) {
  const tmp = _hexByte(num);
  return parseInt(tmp.slice(1) + tmp.slice(0, 1), 16);
}
function _RBIT(num) {
  let tmp = (num & 0xff).toString(2);
  while (tmp.length < 8) tmp = '0' + tmp;
  let result = '';
  for (let i = 0; i < 8; i++) result += tmp[7 - i];
  return parseInt(result, 2);
}
function _xGorgonMain(debugIn) {
  const length = 0x14;
  const hex_510 = [0x1e, 0x00, 0xe0, 228, 0x93, 0x45, 0x01, 208];
  let tmp = '';
  const hex_920 = [];
  for (let i = 0; i < 0x100; i++) hex_920.push(i);
  for (let i = 0; i < 0x100; i++) {
    let A;
    if (i === 0) A = 0;
    else if (tmp !== '') A = tmp;
    else A = hex_920[i - 1];
    const B = hex_510[i % 0x8];
    if (A === 0x55 && i !== 1 && tmp !== 0x55) A = 0;
    let C = A + i + B;
    while (C >= 0x100) C -= 0x100;
    tmp = C < i ? C : '';
    hex_920[i] = hex_920[C];
  }
  const debug = debugIn.slice();
  const tmp_add = [];
  const tmp_hex = hex_920.slice();
  for (let i = 0; i < length; i++) {
    const A = debug[i];
    const B = tmp_add.length === 0 ? 0 : tmp_add[tmp_add.length - 1];
    let C = hex_920[i + 1] + B;
    while (C >= 0x100) C -= 0x100;
    tmp_add.push(C);
    const D = tmp_hex[C];
    tmp_hex[i + 1] = D;
    let E = D + D;
    while (E >= 0x100) E -= 0x100;
    debug[i] = A ^ tmp_hex[E];
  }
  for (let i = 0; i < length; i++) {
    const A = debug[i];
    const B = _reverseByte(A);
    const C = debug[(i + 1) % length];
    const E = _RBIT(B ^ C);
    let G = ~(E ^ length);
    while (G < 0) G += 0x100000000;
    debug[i] = parseInt(G.toString(16).slice(-2), 16);
  }
  let result = '';
  for (const item of debug) result += _hexByte(item);
  return '0404' + _hexByte(hex_510[7]) + _hexByte(hex_510[3]) + '0001' + result;
}
function _getXGorgon(params, ticket, data, cookie) {
  if (!nodeCrypto) throw new Error('需要 node crypto');
  const gorgon = [];
  let Khronos = Math.floor(ticket).toString(16);
  const urlMd5 = nodeCrypto.createHash('md5').update(params, 'utf8').digest('hex');
  for (let i = 0; i < 4; i++) gorgon.push(parseInt(urlMd5.slice(2 * i, 2 * i + 2), 16));
  if (data) {
    const dataMd5 = nodeCrypto.createHash('md5').update(data, 'utf8').digest('hex');
    for (let i = 0; i < 4; i++) gorgon.push(parseInt(dataMd5.slice(2 * i, 2 * i + 2), 16));
  } else {
    for (let i = 0; i < 4; i++) gorgon.push(0);
  }
  if (cookie) {
    const cookieMd5 = nodeCrypto.createHash('md5').update(cookie, 'utf8').digest('hex');
    for (let i = 0; i < 4; i++) gorgon.push(parseInt(cookieMd5.slice(2 * i, 2 * i + 2), 16));
  } else {
    for (let i = 0; i < 4; i++) gorgon.push(0);
  }
  for (let i = 0; i < 4; i++) gorgon.push(0);
  if (Khronos.length % 2) Khronos = '0' + Khronos;
  while (Khronos.length < 8) Khronos = '0' + Khronos;
  for (let i = 0; i < 4; i++) gorgon.push(parseInt(Khronos.slice(2 * i, 2 * i + 2), 16));
  return _xGorgonMain(gorgon);
}

function _ladonEncrypt(khronos, lcId, aid) {
  if (!nodeCrypto) throw new Error('需要 node crypto');
  const rb = nodeCrypto.randomBytes(4);
  const dataStr = `${khronos}-${lcId}-${aid}`;
  const md5hex = nodeCrypto.createHash('md5').update(Buffer.concat([rb, Buffer.from(String(aid), 'utf8')])).digest('hex');
  const size = Buffer.byteLength(dataStr, 'utf8');
  const newSize = size % 16 === 0 ? size : size + (16 - (size % 16));
  const hashTable = Buffer.alloc(272 + 16);
  Buffer.from(md5hex, 'utf8').copy(hashTable, 0, 0, 32);
  const temp = [];
  for (let i = 0; i < 4; i++) temp.push(hashTable.readBigUInt64LE(i * 8));
  let buffer_b0 = temp[0];
  let buffer_b8 = temp[1];
  temp.shift();
  temp.shift();
  for (let i = 0; i < 0x22; i++) {
    let x9 = buffer_b0;
    let x8 = buffer_b8;
    x8 = _ror64(x8, 8);
    x8 = (x8 + x9) & _FQ_MASK64;
    x8 = (x8 ^ BigInt(i)) & _FQ_MASK64;
    temp.push(x8);
    x8 = (x8 ^ _ror64(x9, 61)) & _FQ_MASK64;
    hashTable.writeBigUInt64LE(x8, (i + 1) * 8);
    buffer_b0 = x8;
    buffer_b8 = temp.shift();
  }
  const input = Buffer.alloc(newSize);
  Buffer.from(dataStr, 'utf8').copy(input, 0, 0, size);
  const padByte = 16 - (size % 16);
  if (padByte > 0 && padByte < 16) {
    for (let i = 0; i < padByte; i++) input[size + i] = padByte;
  } else if (size % 16 === 0) {
    /* exact block — Python padding_size returns size when mod==0, then pad still adds? */
  }
  // Match Python pkcs7_padding_pad_buffer: pad_byte = modulus - (data_length % modulus)
  // when size%16==0, pad_byte=16, needs extra 16 bytes — but padding_size returns size when mod==0
  // Looking at Python again: when size%16==0, new_size=size, then pad_byte=16, writes past if buffer only new_size...
  // Actually: pad_byte = 16 - (size % 16); if size%16==0, pad_byte=16. data_length+pad_byte > buffer_size returns -pad_byte.
  // In practice encrypt_ladon still runs on new_size blocks. For size=len("ts-lc-aid") typically not multiple of 16.
  const pad = 16 - (size % 16);
  if (pad !== 16) {
    for (let i = 0; i < pad; i++) input[size + i] = pad;
  }
  const encryptBlock = (block) => {
    let data0 = block.readBigUInt64LE(0);
    let data1 = block.readBigUInt64LE(8);
    for (let i = 0; i < 0x22; i++) {
      const hash = hashTable.readBigUInt64LE(i * 8);
      data1 = (hash ^ ((data0 + _ror64(data1, 8)) & _FQ_MASK64)) & _FQ_MASK64;
      data0 = (data1 ^ _ror64(data0, 0x3d)) & _FQ_MASK64;
    }
    const out = Buffer.alloc(16);
    out.writeBigUInt64LE(data0, 0);
    out.writeBigUInt64LE(data1, 8);
    return out;
  };
  const outputEnc = Buffer.alloc(newSize);
  for (let i = 0; i < newSize / 16; i++) {
    encryptBlock(input.subarray(i * 16, (i + 1) * 16)).copy(outputEnc, i * 16);
  }
  return Buffer.concat([rb, outputEnc]).toString('base64');
}

function _argusSign(queryhash, stubHex, timestamp, aid, licenseId) {
  if (!nodeCrypto) throw new Error('需要 node crypto');
  const bodyHash =
    !stubHex || stubHex === ''
      ? _sm3Hash(Buffer.alloc(16)).subarray(0, 6)
      : _sm3Hash(Buffer.from(String(stubHex), 'hex')).subarray(0, 6);
  const queryHash =
    !queryhash || queryhash === ''
      ? _sm3Hash(Buffer.alloc(16)).subarray(0, 6)
      : _sm3Hash(Buffer.from(queryhash, 'utf8')).subarray(0, 6);
  const qs = {};
  for (const part of String(queryhash || '').split('&')) {
    if (!part) continue;
    const eq = part.indexOf('=');
    const k = eq >= 0 ? part.slice(0, eq) : part;
    const v = eq >= 0 ? decodeURIComponent(part.slice(eq + 1).replace(/\+/g, ' ')) : '';
    if (!qs[k]) qs[k] = [];
    qs[k].push(v);
  }
  const bean = {
    1: (0x20200929 << 1) >>> 0,
    2: 2,
    3: Math.floor(Math.random() * 0x7fffffff),
    4: String(aid),
    5: (qs.device_id && qs.device_id[0]) || '',
    6: String(licenseId),
    7: (qs.version_name && qs.version_name[0]) || '',
    8: 'v04.04.05-ov-android',
    9: 134744640,
    10: Buffer.alloc(8),
    11: 0,
    12: (Number(timestamp) << 1) >>> 0,
    13: bodyHash,
    14: queryHash,
    15: { 1: 1, 2: 1, 3: 1, 7: 3348294860 },
    16: '',
    20: 'none',
    21: 738,
    23: { 1: 'NX551J', 2: 8196, 4: 2162219008 },
    25: 2,
  };
  const protobuf = _pkcs7Pad(_encodeProto(bean), 16);
  const signKey = Buffer.from(
    'ac1adaae95a7af94a5114ab3b3a97dd80050aa0a39314c40528caec95256c28c',
    'hex'
  );
  const sm3Output = Buffer.from(
    'fc78e0a9657a0c748ce51559903ccf03510e51d3cff232d71343e88a321c5304',
    'hex'
  );
  const keyList = [];
  for (let i = 0; i < 2; i++) {
    keyList.push(sm3Output.readBigUInt64LE(i * 16));
    keyList.push(sm3Output.readBigUInt64LE(i * 16 + 8));
  }
  const encPb = Buffer.alloc(protobuf.length);
  for (let i = 0; i < protobuf.length / 16; i++) {
    const ct = _simonEnc(
      [protobuf.readBigUInt64LE(i * 16), protobuf.readBigUInt64LE(i * 16 + 8)],
      keyList
    );
    encPb.writeBigUInt64LE(ct[0], i * 16);
    encPb.writeBigUInt64LE(ct[1], i * 16 + 8);
  }
  let arr = Array.from(
    Buffer.concat([Buffer.from([0xf2, 0xf7, 0xfc, 0xff, 0xf2, 0xf7, 0xfc, 0xff]), encPb])
  );
  const xorArray = arr.slice(0, 8);
  for (let i = 8; i < arr.length; i++) arr[i] ^= xorArray[i % 8];
  arr = arr.reverse();
  let bBuffer = Buffer.concat([
    Buffer.from([0xa6, 0x6e, 0xad, 0x9f, 0x77, 0x01, 0xd0, 0x0c, 0x18]),
    Buffer.from(arr),
    Buffer.from([0x61, 0x6f]),
  ]);
  const aesKey = nodeCrypto.createHash('md5').update(signKey.subarray(0, 16)).digest();
  const aesIv = nodeCrypto.createHash('md5').update(signKey.subarray(16)).digest();
  const cipher = nodeCrypto.createCipheriv('aes-128-cbc', aesKey, aesIv);
  const encrypted = Buffer.concat([cipher.update(bBuffer), cipher.final()]);
  return Buffer.concat([Buffer.from([0xf2, 0x81]), encrypted]).toString('base64');
}

function pureSignHeaders(queryString, body = '') {
  if (!nodeCrypto) throw new Error('[FQ_CRYPTO_MISSING] 内置引擎需要 node crypto');
  const ticket = Date.now() / 1000;
  const unix = Math.floor(ticket);
  const data = body || '';
  const stub = data ? nodeCrypto.createHash('md5').update(data, 'utf8').digest('hex').toUpperCase() : null;
  const aid = Number(DEVICE.aid);
  const out = {
    'x-argus': _argusSign(queryString, stub, unix, aid, _FQ_LICENSE),
    'x-ladon': _ladonEncrypt(unix, _FQ_LICENSE, aid),
    'x-gorgon': _getXGorgon(queryString, ticket, data, DEVICE.cookie),
    'x-khronos': String(unix),
  };
  if (stub) out['x-ss-stub'] = stub;
  return out;
}

function extractQuery(url) {
  try {
    const u = new URL(url);
    return u.search.startsWith('?') ? u.search.slice(1) : u.search;
  } catch {
    const i = String(url).indexOf('?');
    return i >= 0 ? String(url).slice(i + 1) : '';
  }
}

function normalizeAppSignature(value) {
  const raw = value?.data?.headers || value?.headers || value?.data || value;
  const required = ['x-gorgon', 'x-argus', 'x-khronos', 'x-ladon'];
  const normalized = {};
  for (const [key, item] of Object.entries(raw || {})) {
    const name = String(key).toLowerCase();
    if (!required.includes(name)) continue;
    const text = String(item ?? '').trim();
    if (text && !/[\r\n]/.test(text)) normalized[name] = text;
  }
  const missing = required.filter((name) => !normalized[name]);
  if (missing.length) {
    throw new Error('[FQ_SIGNER_INVALID_RESPONSE] 签名 Provider 缺少: ' + missing.join(', '));
  }
  if (
    !/^[0-9a-f]{40,128}$/i.test(normalized['x-gorgon']) ||
    !/^[a-z0-9+/_=-]{32,2048}$/i.test(normalized['x-argus']) ||
    !/^\d{9,13}$/.test(normalized['x-khronos']) ||
    !/^[a-z0-9+/_=-]{16,1024}$/i.test(normalized['x-ladon'])
  ) {
    throw new Error('[FQ_SIGNER_INVALID_RESPONSE] 签名 Provider 返回格式无效');
  }
  return normalized;
}

async function signHeaders(url, headers, body = '', method = 'GET') {
  // 外部 Provider 优先（原生 so / 注入钩子）
  const external =
    typeof globalThis.__fqSign === 'function'
      ? globalThis.__fqSign
      : typeof globalThis.fqSign === 'function'
        ? globalThis.fqSign
        : null;
  if (external) {
    try {
      const extra = await external(url, headers, body, { method, device: DEVICE });
      return { ...headers, ...normalizeAppSignature(extra) };
    } catch (e) {
      try {
        log('[fq] 外部签名失败，回退纯 JS: ' + (e && e.message));
      } catch (_) {}
    }
  }
  // 内置纯 JS 四签名
  const signed = pureSignHeaders(extractQuery(url), body || '');
  return { ...headers, ...signed };
}

// ───────── 参数 ─────────
function commonParams() {
  const d = DEVICE;
  return {
    iid: d.installId,
    device_id: d.deviceId,
    ac: 'wifi',
    channel: 'googleplay',
    aid: d.aid,
    app_name: 'novelapp',
    version_code: d.versionCode,
    version_name: d.versionName,
    device_platform: 'android',
    os: 'android',
    ssmix: 'a',
    device_type: d.deviceType,
    device_brand: d.deviceBrand,
    language: 'zh',
    os_api: d.osApi,
    os_version: d.osVersion,
    manifest_version_code: d.versionCode,
    resolution: d.resolution,
    dpi: d.dpi,
    update_version_code: d.updateVersionCode,
    _rticket: String(Date.now()),
    host_abi: d.hostAbi,
    dragon_device_type: 'phone',
    pv_player: d.versionCode,
    compliance_status: '0',
    need_personal_recommend: '1',
    player_so_load: '1',
    is_android_pad_screen: '0',
    rom_version: d.romVersion,
    cdid: d.cdid,
  };
}

function commonHeaders() {
  const now = Date.now();
  return {
    accept: 'application/json; charset=utf-8,application/x-protobuf',
    cookie: DEVICE.cookie,
    'user-agent': DEVICE.userAgent,
    'x-xs-from-web': '0',
    'x-vc-bdturing-sdk-version': '3.7.2.cn',
    'x-reading-request': `${now}-${Math.floor(Math.random() * 2e9)}`,
    'sdk-version': '2',
    'x-tt-store-region-src': 'did',
    'x-tt-store-region': 'cn-zj',
    lc: '101',
    'x-ss-req-ticket': String(now),
    'passport-sdk-version': '50564',
    'x-ss-dp': DEVICE.aid,
  };
}

function buildUrl(base, path, params) {
  const qs = Object.entries(params)
    .map(([k, v]) => {
      const val = v == null ? '' : String(v);
      if (['query', 'client_ab_info', 'search_source_id', 'search_id', 'device_type', 'resolution', 'rom_version'].includes(k)) {
        return `${k}=${encodeURIComponent(val)}`;
      }
      return `${k}=${val}`;
    })
    .join('&');
  return `${base}${path}?${qs}`;
}

async function appGet(url, headers) {
  const h = await signHeaders(url, headers);
  const res = await req(url, { headers: h, timeout: 25000 });
  return res.content ?? res;
}

async function appPost(url, headers, bodyObj) {
  const body = JSON.stringify(bodyObj);
  const base = { ...headers, 'content-type': 'application/json' };
  const h = await signHeaders(url, base, body, 'POST');
  const res = await req(url, { method: 'POST', headers: h, body, timeout: 25000 });
  return res.content ?? res;
}

function parseJson(text) {
  if (text == null) return null;
  if (typeof text === 'object') return text;
  const s = String(text).trim();
  if (!s) return null;
  try {
    return JSON.parse(s);
  } catch {
    return null;
  }
}

function requireAppJson(raw, operation) {
  const json = parseJson(raw);
  if (!json) {
    throw new Error(
      '[FQ_UPSTREAM_EMPTY] ' + operation + '收到 HTTP 成功空包，请检查签名与设备参数'
    );
  }
  const code = Number(json.code ?? 0);
  if (Number.isFinite(code) && code !== 0) {
    throw new Error(
      '[FQ_UPSTREAM_REJECTED] ' + operation + '被上游拒绝 code=' + code
    );
  }
  return json;
}

// ───────── App 协议 ─────────
let _regKey = null;
let _regKeyver = null;

async function refreshRegisterKey() {
  const params = commonParams();
  const url = buildUrl(PATHS.baseB, PATHS.registerKey, params);
  const headers = { ...commonHeaders(), 'content-type': 'application/json' };
  const body = { content: newRegisterKeyContent(DEVICE.deviceId, '0'), keyver: 1 };
  const raw = await appPost(url, headers, body);
  const j = requireAppJson(raw, 'registerkey');
  const keyB64 = j.data?.key;
  if (!keyB64) throw new Error('registerkey empty');
  _regKey = getRealKey(keyB64);
  _regKeyver = j.data?.keyver || 1;
  return _regKey;
}

async function appSearch(keyword, page = 1, size = 10) {
  const offset = (page - 1) * size;
  const params = {
    ...commonParams(),
    bookshelf_search_plan: '4',
    offset: String(offset),
    from_rs: '0',
    user_is_login: '0',
    bookstore_tab: '2',
    query: keyword,
    count: String(size),
    search_source: '1',
    clicked_content: 'search_history',
    search_source_id: 'his###',
    use_lynx: '0',
    use_correct: '1',
    last_search_page_interval: '0',
    line_words_num: '0',
    tab_name: 'store',
    last_consume_interval: '0',
    pad_column_cover: '0',
    is_first_enter_search: '1',
    passback: String(offset),
    tab_type: '3',
    client_ab_info: '{}',
    normal_session_id: uuid(),
    cold_start_session_id: uuid(),
    charging: '1',
    screen_brightness: '72',
    battery_pct: '78',
    down_speed: '89121',
    sys_dark_mode: '0',
    app_dark_mode: '0',
    font_scale: '100',
    network_type: '4',
    current_volume: '75',
  };
  const url = buildUrl(PATHS.baseC, PATHS.search, params);
  const headers = { ...commonHeaders(), authorization: 'Bearer' };
  const raw = await appGet(url, headers);
  const j = requireAppJson(raw, '搜索');
  const tabs = j.data?.search_tabs || j.search_tabs || [];
  let tab = tabs.find((t) => Number(t.tab_type) === 3) || tabs.find((t) => Array.isArray(t.data) && t.data.length);
  const books = [];
  for (const cell of tab?.data || []) {
    const b = cell.book_data?.[0] || cell;
    if (!b?.book_id) continue;
    books.push({
      book_id: String(b.book_id),
      book_name: b.book_name || '',
      author: b.author || '',
      abstract: b.abstract || b.book_abstract || '',
      thumb_url: b.thumb_url || '',
    });
  }
  return books;
}

async function appToc(bookId) {
  const params = { ...commonParams(), book_type: '0', book_id: String(bookId), need_version: 'false' };
  const url = buildUrl(PATHS.baseC, PATHS.directory, params);
  const raw = await appGet(url, commonHeaders());
  const j = requireAppJson(raw, 'App 目录');
  const data = j.data || j;
  const list = data.item_data_list || data.lists || [];
  return list.map((it) => ({
    item_id: String(it.item_id || it.itemId),
    title: it.title || '',
  }));
}

async function appChapter(bookId, chapterId) {
  const params = {
    ...commonParams(),
    item_ids: String(chapterId),
    key_register_ts: '0',
    book_id: String(bookId),
    req_type: '1',
  };
  const url = buildUrl(PATHS.baseB, PATHS.batchFull, params);
  const raw = await appGet(url, commonHeaders());
  const j = requireAppJson(raw, '正文');
  const data = j.data || {};
  let item = data[chapterId] || data[String(chapterId)];
  if (!item && data.data) item = data.data[chapterId] || Object.values(data.data)[0];
  if (!item) item = Object.values(data).find((x) => x && (x.content || x.code != null));
  if (!item) throw new Error('无章节条目');
  let content = item.content || '';
  if (content && !/[<>]/.test(content.slice(0, 40)) && content.length > 40 && /^[A-Za-z0-9+/=]+$/.test(content.slice(0, 80))) {
    // 加密
    const itemKeyver = Number(item.key_version ?? item.keyVersion ?? item.keyver ?? 0);
    if (!_regKey || (itemKeyver > 0 && itemKeyver !== Number(_regKeyver))) {
      await refreshRegisterKey();
    }
    try {
      content = decryptContent(content, _regKey);
    } catch {
      await refreshRegisterKey();
      content = decryptContent(content, _regKey);
    }
  }
  return {
    title: item.title || '',
    content: htmlToText(content),
  };
}

// ───────── Web 协议（无签名） ─────────
async function webGet(url) {
  const res = await req(url, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
      Cookie: 'novel_web_id=7357767624615331361',
      Referer: 'https://fanqienovel.com/',
    },
    timeout: 20000,
  });
  return res.content ?? res;
}

async function webToc(bookId) {
  const raw = await webGet(`https://fanqienovel.com/api/reader/directory/detail?bookId=${bookId}`);
  const j = parseJson(raw);
  if (!j?.data) throw new Error('web 目录失败');
  const items = [];
  for (const vol of j.data.chapterListWithVolume || []) {
    for (const ch of vol || []) {
      if (!ch?.itemId) continue;
      items.push({ item_id: String(ch.itemId), title: ch.title || `章节${ch.itemId}` });
    }
  }
  if (!items.length) {
    for (const id of j.data.allItemIds || []) items.push({ item_id: String(id), title: `章节${id}` });
  }
  return items;
}

async function webBookList(categoryId, page) {
  const pageIndex = Math.max(0, page - 1);
  const url =
    `https://fanqienovel.com/api/author/library/book_list/v0/?page_count=18&page_index=${pageIndex}` +
    `&gender=1&category_id=${categoryId}&creation_status=-1&word_count=-1&book_type=-1&sort=0`;
  const raw = await webGet(url);
  const j = parseJson(raw);
  return j?.data?.book_list || [];
}

// ───────── rule ─────────
var rule = {
  author: 'aibox/纯协议',
  version: '1.2.1',
  类型: '小说',
  title: '番茄小说[纯协议]',
  desc: '纯 JS 协议：内置四签名，正文插图与图注，搜索/阅读无需 Python / 原生 so',
  host: 'https://fanqienovel.com/',
  logo: 'https://www.18zf.net/d/file/p/2023/1107/3ty5orktxrc.jpg',
  homeUrl: 'https://fanqienovel.com/api/author/book/category_list/v0/',
  url: '/api/author/library/book_list/v0/?page_count=18&page_index=(fypage-1)&gender=1&category_id=fyclass&creation_status=-1&word_count=-1&book_type=-1&sort=0#fyfilter',
  searchUrl: '**',
  searchable: 2,
  quickSearch: 0,
  filterable: 1,
  filter: '',
  filter_url: '{{fl.筛选}}',
  filter_def: {
    主分类: { 筛选: '1016' },
    主题: { 筛选: '516' },
    角色: { 筛选: '29' },
    情节: { 筛选: '1034' },
  },
  headers: {
    'User-Agent':
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/129.0.0.0 Safari/537.36',
  },
  timeout: 25000,
  play_parse: true,
  play_json: [],

  class_parse: async () => {
    const raw = await webGet(rule.homeUrl);
    const json = parseJson(raw);
    const data_list = json?.data || [];
    const ret = {};
    for (const data of data_list) {
      if (!ret[data.label]) ret[data.label] = { title: [], url: [] };
      ret[data.label].title.push(data.name);
      ret[data.label].url.push(String(data.category_id));
    }
    const classes = [];
    const filters = {};
    for (const key of Object.keys(ret)) {
      classes.push({ type_name: key, type_id: key });
      filters[key] = [
        {
          key: '筛选',
          name: '筛选',
          value: ret[key].title.map((n, i) => ({ n, v: ret[key].url[i] })),
        },
      ];
    }
    classes.unshift({ type_name: '全部', type_id: '-1' });
    return { class: classes, filters };
  },

  推荐: async () => [],

  一级: async function (tid, pg, filter, extend) {
    let { MY_CATE, input } = this;
    let category_id = '-1';
    if (MY_CATE !== '-1') {
      category_id = (input.split('#')[1] || input.match(/category_id=([^&]+)/)?.[1] || MY_CATE);
      // filter 覆盖
      if (extend?.筛选) category_id = extend.筛选;
    } else if (extend?.筛选) {
      category_id = extend.筛选;
    }
    const page = Number(pg) || 1;
    const list = await webBookList(category_id, page);
    const d = [];
    for (const it of list) {
      const meta = rememberBook(it);
      if (!meta) continue;
      d.push({
        title: meta.name || '书籍' + it.book_id,
        url: 'fq://book/' + meta.bookId,
        desc: meta.author,
        pic_url: meta.cover,
        content: meta.content,
      });
    }
    return setResult(d);
  },

  二级: async function (ids) {
    let { input } = this;
    let bookId = String(input).replace(/^fq:\/\/book\//, '').replace(/.*page\//, '').replace(/\/$/, '');
    bookId = bookId.match(/\d+/)?.[0] || bookId;

    let chapters = [];
    let from = '番茄Web';
    try {
      chapters = await webToc(bookId);
    } catch (e) {
      try {
        chapters = await appToc(bookId);
        from = '番茄App';
      } catch (e2) {
        throw e;
      }
    }

    if (!chapters.length) throw new Error('[FQ_DIRECTORY_EMPTY] 番茄目录为空');
    const meta = BOOK_META.get(bookId) || {};
    const urls = chapters.map((chapter, index) => {
      const title = safeEpisodeTitle(chapter.title, '第' + (index + 1) + '章');
      return title + '$' + buildChapterInput(bookId, chapter.item_id, title);
    });
    const vod = {
      vod_id: 'fq://book/' + bookId,
      vod_name: meta.name || '书籍' + bookId,
      vod_pic: meta.cover || '',
      vod_actor: meta.author || '',
      vod_content: meta.content || '纯协议目录 · ' + chapters.length + '章 · ' + from,
      vod_remarks: chapters[chapters.length - 1]?.title || '',
      vod_director: meta.author || '',
      vod_play_from: from,
      vod_play_url: urls.join('#'),
    };
    return vod;
  },

  搜索: async function (wd, quick, pg) {
    const page = Number(pg) || 1;
    const d = [];
    // 纯数字：当 bookId
    if (/^\d{10,}$/.test(String(wd).trim())) {
      const id = String(wd).trim();
      rememberBook({ book_id: id, book_name: '书籍ID ' + id });
      d.push({
        title: '书籍ID ' + id,
        url: 'fq://book/' + id,
        desc: '直接打开',
        content: '输入的是番茄 bookId',
        pic_url: '',
      });
      return setResult(d);
    }
    try {
      const books = await appSearch(wd, page, 10);
      for (const b of books) {
        const meta = rememberBook(b);
        if (!meta) continue;
        d.push({
          title: meta.name,
          url: 'fq://book/' + meta.bookId,
          desc: meta.author,
          content: meta.content,
          pic_url: meta.cover,
        });
      }
    } catch (e) {
      log('app 搜索失败: ' + e.message);
      // 兜底：从「全部」书库捞一页（弱相关）
      try {
        const list = await webBookList(-1, page);
        for (const it of list) {
          const meta = rememberBook(it);
          if (!meta) continue;
          if (wd && !meta.name.includes(wd) && !meta.content.includes(wd)) continue;
          d.push({
            title: meta.name,
            url: 'fq://book/' + meta.bookId,
            desc: meta.author,
            content: meta.content,
            pic_url: meta.cover,
          });
        }
      } catch (e2) {
        log('web 兜底也失败: ' + e2.message);
      }
    }
    if (!d.length) {
      throw new Error(
        '[FQ_SEARCH_EMPTY] 未搜到结果；可直接搜索数字 bookId，或检查网络/签名是否被拒'
      );
    }
    return setResult(d);
  },

  lazy: async function (flag, id, flags) {
    let { input } = this;
    const chapter = parseChapterInput(input);
    const response = await appChapter(chapter.bookId, chapter.itemId);
    const content = String(response.content || '').trim();
    if (!content) throw new Error('[FQ_CONTENT_EMPTY] 番茄章节正文为空');
    const ret = JSON.stringify({
      title: response.title || chapter.title,
      content,
    });
    return { parse: 0, url: 'novel://' + ret, js: '' };
  },
};
