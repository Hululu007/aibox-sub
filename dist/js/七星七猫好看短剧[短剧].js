/* @header({ searchable: 1, filterable: 0, quickSearch: 0, title: '七星七猫好看短剧', '类型': '影视', lang: 'zh' }) */
// ★ 三合一规则：整合 七星 / 七猫 / 好看 三个短剧平台，沿用 drpy 单文件规则写法。
// ★ 播放方案：三个平台详情接口返回的都是真实直链（七星 mp4、七猫 m3u8、好看 mp4），
//   无需二次解析，故 play_parse 开启但 lazy 内不发网络请求，只按平台补发精确 header，
//   起播延迟 = 详情页 1 次请求（相比需签名换链的站点少 1 次往返）。
// ★ 提速要点（详见文末性能优化说明）：三平台并发、凭据缓存、列表/详情缓存、分类静态化。

// ============ 全局超时与缓存时长 ============
var TMO_LIST = 8000;      // 列表/分类
var TMO_DETAIL = 10000;   // 详情（集数多，放宽）
var TMO_LOGIN = 6000;     // 七星登录
var TTL_TOKEN = 7200000;  // 七星 token 缓存 2 小时
var TTL_LIST = 60000;     // 列表缓存 60 秒
var TTL_DETAIL = 600000;  // 详情缓存 10 分钟
var PAGE_SIZE = 24;       // 分类页每页条数
var HOME_SIZE = 12;       // 推荐页每平台条数

// ============ 七星配置 ============
var QX_API = 'https://app.whjzjx.cn';
var QX_LOGIN_API = 'https://u.shytkjgs.com/user/v3/account/login';
var QX_AES_KEY = 'B@ecf920Od8A4df7';
var QX_FROM = '七星线路';
var QX_UA = 'Linux; Android 12; Pixel 3 XL) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/98.0.4758.101 Mobile Safari/537.36';
var QX_UA_LOGIN = 'Mozilla/5.0 (Linux; Android 9; V1938T Build/PQ3A.190705.08211809; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/91.0.4472.114 Safari/537.36';
// 七星登录请求头（content-type 为 json，body 是 AES 密文字符串）
var QX_HEADERS_LOGIN = {
    'platform': '1',
    'user_agent': QX_UA_LOGIN,
    'content-type': 'application/json; charset=utf-8'
};

// ============ 七猫配置 ============
var QM_API_STORE = 'https://api-store.qmplaylet.com';
var QM_API_READ = 'https://api-read.qmplaylet.com';
var QM_KEYS = 'd3dGiJc651gSQ8w1';
var QM_FROM = '七猫线路';
// qm-params 的字符替换表（base64 字符混淆）
var QM_CHAR_MAP = {
    '+': 'P', '/': 'X', '0': 'M', '1': 'U', '2': 'l', '3': 'E', '4': 'r',
    '5': 'Y', '6': 'W', '7': 'b', '8': 'd', '9': 'J', 'A': '9', 'B': 's',
    'C': 'a', 'D': 'I', 'E': '0', 'F': 'o', 'G': 'y', 'H': '_', 'I': 'H',
    'J': 'G', 'K': 'i', 'L': 't', 'M': 'g', 'N': 'N', 'O': 'A', 'P': '8',
    'Q': 'F', 'R': 'k', 'S': '3', 'T': 'h', 'U': 'f', 'V': 'R', 'W': 'q',
    'X': 'C', 'Y': '4', 'Z': 'p', 'a': 'm', 'b': 'B', 'c': 'O', 'd': 'u',
    'e': 'c', 'f': '6', 'g': 'K', 'h': 'x', 'i': '5', 'j': 'T', 'k': '-',
    'l': '2', 'm': 'z', 'n': 'S', 'o': 'Z', 'p': '1', 'q': 'V', 'r': 'v',
    's': 'j', 't': 'Q', 'u': '7', 'v': 'D', 'w': 'w', 'x': 'n', 'y': 'L',
    'z': 'e'
};
// 设备指纹（与原规则保持一致的固定值，用于生成 qm-params）
var QM_DEVICE = {
    'static_score': '0.8',
    'uuid': '00000000-7fc7-08dc-0000-000000000000',
    'device-id': '20250220125449b9b8cac84c2dd3d035c9052a2572f7dd0122edde3cc42a70',
    'mac': '',
    'sourceuid': 'aa7de295aad621a6',
    'refresh-type': '0',
    'model': '22021211RC',
    'wlb-imei': '',
    'client-id': 'aa7de295aad621a6',
    'brand': 'Redmi',
    'oaid': '',
    'oaid-no-cache': '',
    'sys-ver': '12',
    'trusted-id': '',
    'phone-level': 'H',
    'imei': '',
    'wlb-uid': 'aa7de295aad621a6',
    'session-id': ''
};

// ============ 好看配置 ============
var HK_API = 'https://sv.baidu.com';
var HK_FROM = '好看线路';
var HK_UA = 'Mozilla/5.0 (Linux; U; Android 8.0.0; zh-cn; Mi Note 2 Build/OPR1.170623.032) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/61.0.3163.128 Mobile Safari/537.36';
// 好看列表/集数接口必须显式声明 form 表单类型，否则返回空列表
var HK_HEADERS_FORM = {
    'User-Agent': HK_UA,
    'Content-Type': 'application/x-www-form-urlencoded'
};
var HK_HEADERS_JSON = {
    'User-Agent': HK_UA,
    'Content-Type': 'application/json; charset=utf-8'
};
// 集数接口基址（sv.baidu.com/appui/api），只需替换 cuid / androidId / zid 三个参数
var HK_TPL = 'https://sv.baidu.com/appui/api?cmd=video/commonlist&log=vhk&tn=1043677m&ctn=1043677m&blur=1&mac=&imei=AL5fB&cuid=B8B02D397EF5A5D8675FF92CDEDB833B%7C0&iid=A50-GZSWENRQHEZWMLJUHFSTALJUMYZDCLLBHEYWGLLCGZTDGNZQGBRGCOJQGE-OUABVLNI&c3_aid=A00-GGDKZORUQAP5GY6JC5BBPXTPVNC74IIA-V5QNYZSV&os=android&osbranch=a0&ua=900_1600_240&ut=V1938T_9_28_vivo&uh=vivo,qcom,V1938T&apiv=7.93.0.18&appv=793001&version=7.93.0.18&life=1773081846&clife=1773081846&nlife=1773081808&hid=empty&imsi=0&user_live_rec_source=yy,baijiahao,bjh_client,pc_client,bd_client&app_cpu_abi=64&device_prefer_abi=64&is_fold_screen=0&is_tablet=0&player_params=%7B%22ps%22:-1%7D&androidId=ec1280db12795506&zid=UW60kbyg6UiIf3uhVai1IDx_sCpGqcu19NSBuVuST5hB1Ho3bCpDReYbYo3zw3ZVdgFFLm7bHyMC7Kis_fOMAnA&network=1&sids=265_2-999990_2-999991_2-999989_2-999992_2-999988_2-999993_2-999999_72-123_2&young_mode=0&oaid=&honor_oaid=&nu=1&score=0.4330356&network5g=1&mpv=1&before_agree_sids=user_growth_15&fvt=1773081342&cp_isbg=0&is_playlet=1';

// ============ 内存缓存（提速核心：避免重复请求与重复签名） ============
var CACHE = {
    qxToken: '',      // 七星 token
    qxTokenAt: 0,     // token 获取时间
    qxTask: null,     // 登录并发去重（同一时刻只发一次登录）
    qmHeaders: null,  // 七猫请求头（本地计算，只算一次）
    list: {},         // 列表缓存 key -> {at, items}
    detail: {},       // 详情缓存 id -> {at, detail}
    home: null        // 推荐缓存
};

// ============ 通用工具 ============
function _trim(s) {
    return String(s === undefined || s === null ? '' : s).trim();
}

// 列表项标准化（drpy 列表格式）
function _vod(vid, title, pic, desc) {
    if (!vid || !title) return null;
    return { title: title, pic_url: pic || '', desc: desc || '', url: vid };
}

// 带缓存的并发安全读取
function _cacheGet(bucket, key, ttl) {
    var hit = bucket[key];
    if (hit && Date.now() - hit.at < ttl) return hit.value;
    return null;
}

function _cacheSet(bucket, key, value) {
    bucket[key] = { at: Date.now(), value: value };
}

// ============ 网络请求（统一封装，兼容 drpy 各种返回体） ============
async function _req(url, opt, timeout) {
    opt = opt || {};
    var conf = {
        headers: opt.headers || {},
        timeout: timeout || TMO_LIST
    };
    if (opt.method) conf.method = opt.method;
    if (opt.data !== undefined && opt.data !== '') conf.data = opt.data;
    return await _pickText(request(url, conf));
}

// 兼容各版本 request 返回体：字符串 / {content} / {body} / {text} / 已解析对象
async function _pickText(promise) {
    var rsp = await promise;
    if (rsp === undefined || rsp === null || rsp === '') return '';
    if (typeof rsp === 'string') return rsp;
    if (typeof rsp === 'object') {
        if (typeof rsp.content === 'string') return rsp.content;
        if (typeof rsp.body === 'string') return rsp.body;
        if (typeof rsp.text === 'string') return rsp.text;
        if (typeof rsp.data === 'string') return rsp.data;
        // 已解析的 JSON 对象：序列化后再交给上层解析
        try { return JSON.stringify(rsp); } catch (e) { return ''; }
    }
    return '';
}

// GET 并解析 JSON，失败返回 null
async function _reqJson(url, opt, timeout) {
    var text = await _req(url, opt, timeout);
    if (!text) return null;
    try {
        return JSON.parse(text);
    } catch (e) {
        return null;
    }
}

// form 表单序列化
function _form(obj) {
    var parts = [];
    for (var k in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, k)) {
            parts.push(encodeURIComponent(k) + '=' + encodeURIComponent(obj[k]));
        }
    }
    return parts.join('&');
}

// 随机十六进制串（好看接口需要模拟 cuid / androidId / zid）
function _hex(n) {
    var s = '', i;
    for (i = 0; i < n; i++) s += '0123456789abcdef'[Math.floor(Math.random() * 16)];
    return s;
}

// ============ 加密工具（纯 JS：UTF-8 / base64 / MD5 / AES-128-ECB） ============
// UTF-8 编码：返回字节数组（MD5 与 AES 输入都按 UTF-8 字节处理）
function _utf8(s) {
    s = String(s === undefined || s === null ? '' : s);
    var out = [], i = 0, c, c2, c3;
    for (; i < s.length; i++) {
        c = s.charCodeAt(i);
        if (c < 0x80) out.push(c);
        else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
        else if (c >= 0xd800 && c <= 0xdbff && i + 1 < s.length) {
            c2 = s.charCodeAt(i + 1);
            c3 = (c - 0xd800) * 0x400 + c2 - 0xdc00 + 0x10000;
            i++;
            out.push(0xf0 | (c3 >> 18), 0x80 | ((c3 >> 12) & 0x3f), 0x80 | ((c3 >> 6) & 0x3f), 0x80 | (c3 & 0x3f));
        } else out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
    }
    return out;
}

var _B64_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

function _b64encodeBytes(b) {
    var out = '', i;
    for (i = 0; i < b.length; i += 3) {
        var b1 = b[i] & 0xff;
        var b2 = i + 1 < b.length ? b[i + 1] & 0xff : 0;
        var b3 = i + 2 < b.length ? b[i + 2] & 0xff : 0;
        var n = (b1 << 16) | (b2 << 8) | b3;
        out += _B64_CHARS[(n >> 18) & 63] + _B64_CHARS[(n >> 12) & 63];
        out += i + 1 < b.length ? _B64_CHARS[(n >> 6) & 63] : '=';
        out += i + 2 < b.length ? _B64_CHARS[n & 63] : '=';
    }
    return out;
}

function _b64encode(s) {
    return _b64encodeBytes(_utf8(s));
}

var _MD5_S = [7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21];
var _MD5_K = (function () {
    var k = [], i;
    for (i = 0; i < 64; i++) k.push(Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296) >>> 0);
    return k;
})();

// MD5，返回 32 位小写十六进制
function _md5(msg) {
    var bytes = _utf8(msg), ml = bytes.length, i;
    var bitLo = (ml * 8) >>> 0;
    var bitHi = Math.floor(ml * 8 / 4294967296);
    bytes.push(0x80);
    while (bytes.length % 64 !== 56) bytes.push(0);
    for (i = 0; i < 4; i++) bytes.push((bitLo >>> (i * 8)) & 0xff);
    for (i = 0; i < 4; i++) bytes.push((bitHi >>> (i * 8)) & 0xff);
    var a0 = 0x67452301, b0 = 0xefcdab89, c0 = 0x98badcfe, d0 = 0x10325476;
    for (var o = 0; o < bytes.length; o += 64) {
        var M = [];
        for (i = 0; i < 16; i++) M[i] = (bytes[o + i * 4] | (bytes[o + i * 4 + 1] << 8) | (bytes[o + i * 4 + 2] << 16) | (bytes[o + i * 4 + 3] << 24)) >>> 0;
        var A = a0, B = b0, C = c0, D = d0;
        for (i = 0; i < 64; i++) {
            var F, g;
            if (i < 16) { F = (B & C) | (~B & D); g = i; }
            else if (i < 32) { F = (D & B) | (~D & C); g = (5 * i + 1) % 16; }
            else if (i < 48) { F = B ^ C ^ D; g = (3 * i + 5) % 16; }
            else { F = C ^ (B | ~D); g = (7 * i) % 16; }
            F = (F + A + _MD5_K[i] + M[g]) >>> 0;
            A = D; D = C; C = B;
            B = (B + ((F << _MD5_S[i]) | (F >>> (32 - _MD5_S[i])))) >>> 0;
        }
        a0 = (a0 + A) >>> 0; b0 = (b0 + B) >>> 0; c0 = (c0 + C) >>> 0; d0 = (d0 + D) >>> 0;
    }
    function _le(x) {
        var s = '', j, v;
        for (j = 0; j < 4; j++) {
            v = (x >>> (j * 8)) & 0xff;
            s += (v < 16 ? '0' : '') + v.toString(16);
        }
        return s;
    }
    return _le(a0) + _le(b0) + _le(c0) + _le(d0);
}

var _AES_SBOX = [
    0x63, 0x7c, 0x77, 0x7b, 0xf2, 0x6b, 0x6f, 0xc5, 0x30, 0x01, 0x67, 0x2b, 0xfe, 0xd7, 0xab, 0x76,
    0xca, 0x82, 0xc9, 0x7d, 0xfa, 0x59, 0x47, 0xf0, 0xad, 0xd4, 0xa2, 0xaf, 0x9c, 0xa4, 0x72, 0xc0,
    0xb7, 0xfd, 0x93, 0x26, 0x36, 0x3f, 0xf7, 0xcc, 0x34, 0xa5, 0xe5, 0xf1, 0x71, 0xd8, 0x31, 0x15,
    0x04, 0xc7, 0x23, 0xc3, 0x18, 0x96, 0x05, 0x9a, 0x07, 0x12, 0x80, 0xe2, 0xeb, 0x27, 0xb2, 0x75,
    0x09, 0x83, 0x2c, 0x1a, 0x1b, 0x6e, 0x5a, 0xa0, 0x52, 0x3b, 0xd6, 0xb3, 0x29, 0xe3, 0x2f, 0x84,
    0x53, 0xd1, 0x00, 0xed, 0x20, 0xfc, 0xb1, 0x5b, 0x6a, 0xcb, 0xbe, 0x39, 0x4a, 0x4c, 0x58, 0xcf,
    0xd0, 0xef, 0xaa, 0xfb, 0x43, 0x4d, 0x33, 0x85, 0x45, 0xf9, 0x02, 0x7f, 0x50, 0x3c, 0x9f, 0xa8,
    0x51, 0xa3, 0x40, 0x8f, 0x92, 0x9d, 0x38, 0xf5, 0xbc, 0xb6, 0xda, 0x21, 0x10, 0xff, 0xf3, 0xd2,
    0xcd, 0x0c, 0x13, 0xec, 0x5f, 0x97, 0x44, 0x17, 0xc4, 0xa7, 0x7e, 0x3d, 0x64, 0x5d, 0x19, 0x73,
    0x60, 0x81, 0x4f, 0xdc, 0x22, 0x2a, 0x90, 0x88, 0x46, 0xee, 0xb8, 0x14, 0xde, 0x5e, 0x0b, 0xdb,
    0xe0, 0x32, 0x3a, 0x0a, 0x49, 0x06, 0x24, 0x5c, 0xc2, 0xd3, 0xac, 0x62, 0x91, 0x95, 0xe4, 0x79,
    0xe7, 0xc8, 0x37, 0x6d, 0x8d, 0xd5, 0x4e, 0xa9, 0x6c, 0x56, 0xf4, 0xea, 0x65, 0x7a, 0xae, 0x08,
    0xba, 0x78, 0x25, 0x2e, 0x1c, 0xa6, 0xb4, 0xc6, 0xe8, 0xdd, 0x74, 0x1f, 0x4b, 0xbd, 0x8b, 0x8a,
    0x70, 0x3e, 0xb5, 0x66, 0x48, 0x03, 0xf6, 0x0e, 0x61, 0x35, 0x57, 0xb9, 0x86, 0xc1, 0x1d, 0x9e,
    0xe1, 0xf8, 0x98, 0x11, 0x69, 0xd9, 0x8e, 0x94, 0x9b, 0x1e, 0x87, 0xe9, 0xce, 0x55, 0x28, 0xdf,
    0x8c, 0xa1, 0x89, 0x0d, 0xbf, 0xe6, 0x42, 0x68, 0x41, 0x99, 0x2d, 0x0f, 0xb0, 0x54, 0xbb, 0x16
];
var _AES_RCON = [0x01, 0x02, 0x04, 0x08, 0x10, 0x20, 0x40, 0x80, 0x1b, 0x36];

function _xtime(a) {
    return ((a << 1) ^ ((a & 0x80) ? 0x1b : 0)) & 0xff;
}

// AES-128 密钥扩展，返回 176 字节（11 组轮密钥）
function _aesKeyExpand(key) {
    var w = [], i, j, round;
    for (i = 0; i < 16; i++) w.push(key[i] & 0xff);
    var prev = w.slice(0);
    for (round = 1; round <= 10; round++) {
        var cur = [];
        var g = prev.slice(12, 16);
        var tmp = g[0]; g[0] = g[1]; g[1] = g[2]; g[2] = g[3]; g[3] = tmp;
        for (i = 0; i < 4; i++) g[i] = _AES_SBOX[g[i] & 0xff];
        g[0] = (g[0] ^ _AES_RCON[round - 1]) & 0xff;
        for (i = 0; i < 4; i++) cur.push((prev[i] ^ g[i]) & 0xff);
        for (i = 1; i < 4; i++) {
            for (j = 0; j < 4; j++) cur.push((cur[(i - 1) * 4 + j] ^ prev[i * 4 + j]) & 0xff);
        }
        for (i = 0; i < 16; i++) w.push(cur[i]);
        prev = cur;
    }
    return w;
}

// 单块加密（state 按列填充：state[row][col] = s[row + 4 * col]）
function _aesEncryptBlock(k, input, inOff) {
    var s = [], i, rnd, c, row;
    for (i = 0; i < 16; i++) s.push((input[inOff + i] ^ k[i]) & 0xff);
    for (rnd = 1; rnd <= 10; rnd++) {
        for (i = 0; i < 16; i++) s[i] = _AES_SBOX[s[i] & 0xff];
        // ShiftRows：新 state[row][col] 取自 旧 state[row][(col + row) % 4]
        var t = s.slice(0);
        for (c = 0; c < 4; c++) {
            for (row = 0; row < 4; row++) s[row + 4 * c] = t[row + 4 * ((c + row) % 4)];
        }
        if (rnd !== 10) {
            var ns = s.slice(0);
            for (c = 0; c < 4; c++) {
                var a0 = s[0 + 4 * c], a1 = s[1 + 4 * c], a2 = s[2 + 4 * c], a3 = s[3 + 4 * c];
                ns[0 + 4 * c] = (_xtime(a0) ^ (_xtime(a1) ^ a1) ^ a2 ^ a3) & 0xff;
                ns[1 + 4 * c] = (a0 ^ _xtime(a1) ^ (_xtime(a2) ^ a2) ^ a3) & 0xff;
                ns[2 + 4 * c] = (a0 ^ a1 ^ _xtime(a2) ^ (_xtime(a3) ^ a3)) & 0xff;
                ns[3 + 4 * c] = ((_xtime(a0) ^ a0) ^ a1 ^ a2 ^ _xtime(a3)) & 0xff;
            }
            s = ns;
        }
        for (i = 0; i < 16; i++) s[i] = (s[i] ^ k[rnd * 16 + i]) & 0xff;
    }
    return s;
}

// AES-128-ECB + PKCS7 填充，返回密文字节数组
function _aesEcbEncrypt(keyBytes, plainBytes) {
    var k = _aesKeyExpand(keyBytes), i;
    var pad = 16 - (plainBytes.length % 16);
    var buf = plainBytes.slice(0);
    for (i = 0; i < pad; i++) buf.push(pad);
    var out = [];
    for (var o = 0; o < buf.length; o += 16) {
        var blk = _aesEncryptBlock(k, buf, o);
        for (i = 0; i < 16; i++) out.push(blk[i]);
    }
    return out;
}

// ============ 七星：登录与凭据（带缓存与并发去重） ============
function _qxLogin() {
    var data = {
        'device': '2a50580e69d38388c94c93605241fb306',
        'package_name': 'com.jz.xydj',
        'android_id': 'ec1280db12795506',
        'install_first_open': true,
        'first_install_time': 1752505243345,
        'last_update_time': 1752505243345,
        'report_link_url': '',
        'authorization': '',
        'timestamp': Date.now()
    };
    // 明文 JSON -> AES-128-ECB -> base64
    var plain = JSON.stringify(data);
    var cipher = _aesEcbEncrypt(_utf8(QX_AES_KEY), _utf8(plain));
    return _reqJson(QX_LOGIN_API, {
        method: 'POST',
        headers: QX_HEADERS_LOGIN,
        data: _b64encodeBytes(cipher)
    }, TMO_LOGIN).then(function (j) {
        if (j && j.data && j.data.token) return j.data.token;
        return '';
    });
}

// 获取七星 token：命中缓存直接返回，否则复用同一个登录 Promise
function _qxAuth() {
    if (CACHE.qxToken && Date.now() - CACHE.qxTokenAt < TTL_TOKEN) {
        return Promise.resolve(CACHE.qxToken);
    }
    if (CACHE.qxTask) return CACHE.qxTask;
    CACHE.qxTask = _qxLogin().then(function (token) {
        CACHE.qxToken = token;
        CACHE.qxTokenAt = Date.now();
        CACHE.qxTask = null;
        return token;
    }).catch(function () {
        CACHE.qxTask = null;
        return '';
    });
    return CACHE.qxTask;
}

function _qxHeaders() {
    return {
        'authorization': CACHE.qxToken,
        'platform': '1',
        'version_name': '3.8.3.1',
        'User-Agent': QX_UA
    };
}

// ============ 七星：列表 / 详情 ============
function _qxParseList(json, remarkKey) {
    var items = [];
    if (!json || !json.data || !json.data.list) return items;
    var list = json.data.list;
    for (var i = 0; i < list.length; i++) {
        var th = (list[i] || {}).theater || {};
        var vid = String(th.id || '');
        var nm = _trim(th.title);
        if (!vid || !nm) continue;
        var item = _vod('qx_' + vid, nm, _trim(th.cover_url), _trim(th[remarkKey] || '七星'));
        if (item) items.push(item);
    }
    return items;
}

async function _qxHome() {
    var token = await _qxAuth();
    if (!token) return [];
    var json = await _reqJson(QX_API + '/v1/theater/home_page?theater_class_id=1&class2_id=4&page_num=1&page_size=' + HOME_SIZE,
        { headers: _qxHeaders() }, TMO_LIST);
    return _qxParseList(json, 'play_amount_str').slice(0, HOME_SIZE);
}

async function _qxCategory(cid, page) {
    var token = await _qxAuth();
    if (!token) return [];
    var json = await _reqJson(QX_API + '/v1/theater/home_page?theater_class_id=' + cid + '&page_num=' + page + '&page_size=' + PAGE_SIZE,
        { headers: _qxHeaders() }, TMO_LIST);
    return _qxParseList(json, 'theme');
}

async function _qxDetail(did) {
    var token = await _qxAuth();
    if (!token) return null;
    var json = await _reqJson(QX_API + '/v2/theater_parent/detail?theater_parent_id=' + did,
        { headers: _qxHeaders() }, TMO_DETAIL);
    if (!json || !json.data) return null;
    var d = json.data;

    // 集数：优先多集 theaters，其次单集 video_url
    var eps = [];
    var arr = d.theaters || [];
    for (var i = 0; i < arr.length; i++) {
        var u = _trim(arr[i].son_video_url);
        if (!u) continue;
        eps.push('第' + (arr[i].num || (i + 1)) + '集$' + u);
    }
    if (!eps.length && _trim(d.video_url)) {
        eps.push('第1集$' + _trim(d.video_url));
    }
    if (!eps.length) return null;

    var tags = Array.isArray(d.tags) ? d.tags.join(',') : _trim(d.tags);
    var descTags = Array.isArray(d.desc_tags) ? d.desc_tags.join(',') : '';
    return {
        vod_id: 'qx_' + did,
        vod_name: _trim(d.title) || ('七星剧集' + did),
        vod_pic: _trim(d.cover_url),
        vod_year: '',
        vod_area: descTags || '内地',
        vod_actor: '',
        vod_director: '',
        vod_remarks: _trim(d.filing) || (eps.length + '集'),
        vod_content: _trim(d.introduction) || _trim(d.descrip) || '暂无简介',
        vod_play_from: QX_FROM,
        vod_play_url: eps.join('#'),
        type_name: tags
    };
}

async function _qxSearch(wd) {
    var token = await _qxAuth();
    if (!token) return [];
    var json = await _reqJson(QX_API + '/v3/search', {
        method: 'POST',
        headers: _qxHeaders(),
        data: JSON.stringify({ 'text': wd })
    }, TMO_LIST);
    var items = [];
    if (!json || !json.data || !json.data.theater || !json.data.theater.search_data) return items;
    var list = json.data.theater.search_data;
    for (var i = 0; i < list.length; i++) {
        var it = list[i] || {};
        var item = _vod('qx_' + String(it.id || ''), _trim(it.title), _trim(it.cover_url), _trim(it.score_str) || '七星');
        if (item) items.push(item);
    }
    return items;
}

// ============ 七猫：签名与请求头（本地计算，无网络开销） ============
function _qmBuildParams() {
    QM_DEVICE['session-id'] = String(Date.now());
    var encoded = _b64encode(JSON.stringify(QM_DEVICE));
    var qmParams = '';
    for (var i = 0; i < encoded.length; i++) {
        var ch = encoded.charAt(i);
        qmParams += QM_CHAR_MAP[ch] === undefined ? ch : QM_CHAR_MAP[ch];
    }
    // 签名串按固定顺序拼接（AUTHORIZATION 值为空）
    var signStr = 'AUTHORIZATION=' + 'app-version=10001' + 'application-id=com.duoduo.read' +
        'channel=unknown' + 'is-white=' + 'net-env=5' + 'platform=android' +
        'qm-params=' + qmParams + 'reg=' + QM_KEYS;
    return {
        'net-env': '5',
        'reg': '',
        'channel': 'unknown',
        'is-white': '',
        'platform': 'android',
        'application-id': 'com.duoduo.read',
        'authorization': '',
        'app-version': '10001',
        'user-agent': 'webviewversion/0',
        'qm-params': qmParams,
        'sign': _md5(signStr)
    };
}

function _qmHeaders() {
    if (!CACHE.qmHeaders) CACHE.qmHeaders = _qmBuildParams();
    return CACHE.qmHeaders;
}

// ============ 七猫：列表 / 详情 / 搜索 ============
function _qmParseList(json) {
    var items = [];
    if (!json || !json.data || !json.data.list) return items;
    var list = json.data.list;
    for (var i = 0; i < list.length; i++) {
        var it = list[i] || {};
        var vid = String(it.playlet_id || '');
        if (!vid) continue;
        var item = _vod('qm_' + vid, _trim(it.title), _trim(it.image_link), _trim(it.hot_value) || '七猫');
        if (item) items.push(item);
    }
    return items;
}

// 七猫 index 接口同时用于首页与标签列表（签名随 tag_id 变化）
async function _qmIndex(tagId, page) {
    var tag = tagId === undefined ? '0' : String(tagId);
    var sign, url;
    if (page && page > 1) {
        sign = _md5('next_id=' + page + 'operation=1playlet_privacy=1tag_id=' + tag + QM_KEYS);
        url = QM_API_STORE + '/api/v1/playlet/index?tag_id=' + tag + '&next_id=' + page + '&playlet_privacy=1&operation=1&sign=' + sign;
    } else {
        sign = _md5('operation=1playlet_privacy=1tag_id=' + tag + QM_KEYS);
        url = QM_API_STORE + '/api/v1/playlet/index?tag_id=' + tag + '&playlet_privacy=1&operation=1&sign=' + sign;
    }
    return await _reqJson(url, { headers: _qmHeaders() }, TMO_LIST);
}

async function _qmHome() {
    var json = await _qmIndex(0, 1);
    return _qmParseList(json).slice(0, HOME_SIZE);
}

async function _qmCategory(tagId, page) {
    var json = await _qmIndex(tagId, page);
    return _qmParseList(json);
}

async function _qmDetail(did) {
    var sign = _md5('playlet_id=' + did + QM_KEYS);
    var json = await _reqJson(QM_API_READ + '/player/api/v1/playlet/info?playlet_id=' + did + '&sign=' + sign,
        { headers: _qmHeaders() }, TMO_DETAIL);
    if (!json || !json.data) return null;
    var d = json.data;

    var eps = [];
    var arr = d.play_list || [];
    for (var i = 0; i < arr.length; i++) {
        var u = _trim(arr[i].video_url);
        if (!u) continue;
        eps.push('第' + (arr[i].sort || (i + 1)) + '集$' + u);
    }
    if (!eps.length) return null;

    var tags = Array.isArray(d.tags) ? d.tags.join(',') : _trim(d.tags);
    return {
        vod_id: 'qm_' + did,
        vod_name: _trim(d.title) || ('七猫剧集' + did),
        vod_pic: _trim(d.image_link),
        vod_year: '',
        vod_area: '内地',
        vod_actor: '',
        vod_director: '',
        vod_remarks: (tags ? tags + ' ' : '') + (d.total_episode_num || eps.length) + '全集',
        vod_content: _trim(d.intro) || '暂无简介',
        vod_play_from: QM_FROM,
        vod_play_url: eps.join('#'),
        type_name: tags
    };
}

async function _qmSearch(wd, page) {
    var pg = page || 1;
    var sign = _md5('extend=page=' + pg + 'read_preference=0track_id=ec1280db127955061754851657967wd=' + wd + QM_KEYS);
    var url = QM_API_STORE + '/api/v1/playlet/search?extend=&page=' + pg +
        '&wd=' + encodeURIComponent(wd) + '&read_preference=0' +
        '&track_id=ec1280db127955061754851657967&sign=' + sign;
    var json = await _reqJson(url, { headers: _qmHeaders() }, TMO_LIST);
    var items = [];
    if (!json || !json.data || !json.data.list) return items;
    var list = json.data.list;
    for (var i = 0; i < list.length; i++) {
        var it = list[i] || {};
        // 标题里可能带高亮标签，去掉后再压缩空白
        var nm = _trim(it.title).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ');
        var item = _vod('qm_' + String(it.id || ''), nm, _trim(it.image_link), _trim(it.total_num) || '七猫');
        if (item) items.push(item);
    }
    return items;
}

// ============ 好看：列表 / 集数 ============
function _hkParseList(json) {
    var items = [];
    if (!json || !json.data || !json.data.list) return items;
    var list = json.data.list;
    for (var i = 0; i < list.length; i++) {
        var it = list[i] || {};
        var vid = String(it.playlet_id || '');
        if (!vid) continue;
        var item = _vod('hk_' + vid, _trim(it.playlet_title), _trim(it.playlet_poster), _trim(it.episodes_num_text) || '好看');
        if (item) items.push(item);
    }
    return items;
}

async function _hkCategory(tagId, page) {
    var json = await _reqJson(HK_API + '/haokan/ui-feed/playletTagsFeed', {
        method: 'POST',
        headers: HK_HEADERS_FORM,
        data: _form({ 'tag_id': tagId, 'pn': page || 1, 'rn': PAGE_SIZE })
    }, TMO_LIST);
    return _hkParseList(json);
}

// ★ 已实测：好看集数接口忽略 pn / rn 参数，单次固定返回 10 集且 has_more 恒为 1，
//   翻页请求返回的是完全相同的数据，故这里只发一次请求，不做无谓翻页。

// 单页集数请求
async function _hkEpPage(sid, pn) {
    var inner = {
        'source_from': 'kanju_shelf_playlet',
        'enable_enter_playlet': '0',
        'seek_time': '0',
        'hotspot': '0',
        'page_value': 'playlet',
        'auto_show_hot_point_panel': '0',
        'type': 'playlet',
        'commonlist_id': String(Date.now()),
        'scene': '',
        'vid': '',
        'enable_atlas': '0',
        'mark_pn': '',
        'uk': '',
        'ctime': '0',
        'from': 'playlet_talos',
        'id': sid,
        'rn': '100',
        'pn': String(pn),
        'direction': '3'
    };
    var body = 'video/commonlist=' + _form(inner);
    // 每次请求替换三个设备参数，避免被判定为固定指纹
    var url = HK_TPL
        .replace(/cuid=[^&]*/, 'cuid=' + _hex(32).toUpperCase() + '%7C0')
        .replace(/androidId=[^&]*/, 'androidId=' + _hex(16))
        .replace(/zid=[^&]*/, 'zid=' + _hex(32));
    var json = await _reqJson(url, {
        method: 'POST',
        headers: HK_HEADERS_FORM,
        data: body
    }, TMO_DETAIL);
    if (!json) return { list: [], hasMore: false };
    var sec = (json['video/commonlist'] || {}).data || {};
    return { list: sec.list || sec.results || [], hasMore: !!sec.has_more };
}

// 集数拉取：单次请求（接口不支持真实翻页），按 vid 去重兜底
async function _hkEpisodes(sid) {
    var all = [], seen = {};
    var r = await _hkEpPage(sid, 1);
    for (var j = 0; j < r.list.length; j++) {
        var c = (r.list[j] || {}).content || {};
        var key = _trim(c.vid) || _trim(c.id) || ('i' + j);
        if (seen[key]) continue;
        seen[key] = 1;
        all.push(r.list[j]);
    }
    return all;
}

async function _hkHome() {
    var json = await _reqJson(HK_API + '/haokan/ui-feed/playletShelfFeed', {
        method: 'POST',
        headers: HK_HEADERS_JSON,
        data: JSON.stringify({ 'data': JSON.stringify({ 'from': 'feed' }) })
    }, TMO_LIST);
    var items = [];
    var seen = {};
    // 首页 banner 位
    var banner = (json && json.data && json.data.playlet_banner) || [];
    for (var i = 0; i < banner.length && items.length < HOME_SIZE; i++) {
        var b = banner[i] || {};
        var vid = String(b.playlet_id || '');
        if (!vid || seen[vid]) continue;
        seen[vid] = 1;
        var item = _vod('hk_' + vid, _trim(b.playlet_title), _trim(b.playlet_poster), _trim(b.episodes_num_text) || '好看');
        if (item) items.push(item);
    }
    // banner 不足时补热播分类
    if (items.length < HOME_SIZE) {
        var more = await _hkCategory('1', 1);
        for (var j = 0; j < more.length && items.length < HOME_SIZE; j++) {
            if (seen[more[j].url]) continue;
            seen[more[j].url] = 1;
            items.push(more[j]);
        }
    }
    return items;
}

async function _hkDetail(did) {
    var eps = await _hkEpisodes(did);
    if (!eps.length) return null;

    var parts = [];
    var title = '';
    for (var i = 0; i < eps.length; i++) {
        var c = (eps[i] || {}).content || {};
        if (!c.clarityUrl || !c.clarityUrl.length) continue;
        var u = _hkPickUrl(c.clarityUrl);
        if (!u) continue;
        if (!title) {
            // 接口标题常带集数后缀（如尾部空格 + 01），去掉后作为剧名
            title = _trim(c.title).replace(/\s*\d{1,3}$/, '') || _trim(c.title);
        }
        parts.push('第' + (i + 1) + '集$' + u);
    }
    if (!parts.length) return null;

    return {
        vod_id: 'hk_' + did,
        vod_name: title || ('好看剧集' + did),
        vod_pic: _trim(((eps[0] || {}).content || {}).poster),
        vod_year: '',
        vod_area: '内地',
        vod_actor: '',
        vod_director: '',
        vod_remarks: '共' + parts.length + '集',
        vod_content: '好看短剧',
        vod_play_from: HK_FROM,
        vod_play_url: parts.join('#')
    };
}

// 清晰度选择：蓝光 1080p > 超清 sc > 标清 sd，逐级降级，取不到则退回首个可用
function _hkPickUrl(list) {
    var keys = ['1080p', 'sc', 'sd'];
    var i, j;
    for (i = 0; i < keys.length; i++) {
        for (j = 0; j < list.length; j++) {
            if (list[j].key === keys[i] && _trim(list[j].url)) return _trim(list[j].url);
        }
    }
    for (j = 0; j < list.length; j++) {
        if (_trim(list[j].url)) return _trim(list[j].url);
    }
    return '';
}

async function _hkSearch(wd) {
    var json = await _reqJson(HK_API + '/haokan/ui-interact/playlet/search/sugs', {
        method: 'POST',
        headers: HK_HEADERS_FORM,
        data: _form({ 'search_word': wd })
    }, TMO_LIST);
    var items = [];
    if (!json || !json.data) return items;
    // 接口改版兜底：data 可能是数组，也可能是 {list} / {sugs} 包装
    var list = json.data;
    if (!Array.isArray(list)) list = list.list || list.sugs || [];
    for (var i = 0; i < list.length; i++) {
        var it = list[i] || {};
        var item = _vod('hk_' + String(it.id || ''), _trim(it.title), _trim(it.cover_url), '好看');
        if (item) items.push(item);
    }
    return items;
}

// ============ 分类（★静态化：启动零请求，分类页秒开） ============
// 数据来源：七星为固定剧场位；七猫取自 /api/v1/playlet/index 的 tag_categories；
//           好看取自 /haokan/ui-feed/playletShelfFeed 的 playlet_tags。
// id 规则：qx_ 七星 / qm_ 七猫 / hk_ 好看，前缀决定路由到哪个平台。
var CATS = [
    // ---- 七星剧场（5 个）----
    { id: 'qx_1', name: '七星-剧场' },
    { id: 'qx_3', name: '七星-新剧' },
    { id: 'qx_2', name: '七星-热播' },
    { id: 'qx_7', name: '七星-星选' },
    { id: 'qx_5', name: '七星-阳光' },

    // ---- 七猫标签（58 个）----
    { id: 'qm_-1', name: '七猫-新剧' },
    { id: 'qm_1273', name: '七猫-都市情感' },
    { id: 'qm_571', name: '七猫-都市' },
    { id: 'qm_1272', name: '七猫-古装' },
    { id: 'qm_1286', name: '七猫-玄幻仙侠' },
    { id: 'qm_572', name: '七猫-年代' },
    { id: 'qm_570', name: '七猫-奇幻' },
    { id: 'qm_590', name: '七猫-乡村' },
    { id: 'qm_573', name: '七猫-民国' },
    { id: 'qm_1288', name: '七猫-青春校园' },
    { id: 'qm_556', name: '七猫-末世' },
    { id: 'qm_371', name: '七猫-武侠' },
    { id: 'qm_594', name: '七猫-科幻' },
    { id: 'qm_400', name: '七猫-逆袭' },
    { id: 'qm_795', name: '七猫-复仇' },
    { id: 'qm_716', name: '七猫-打脸虐渣' },
    { id: 'qm_670', name: '七猫-家庭' },
    { id: 'qm_784', name: '七猫-重生' },
    { id: 'qm_373', name: '七猫-穿越' },
    { id: 'qm_715', name: '七猫-追妻火葬场' },
    { id: 'qm_1294', name: '七猫-女性成长' },
    { id: 'qm_480', name: '七猫-闪婚' },
    { id: 'qm_558', name: '七猫-马甲' },
    { id: 'qm_790', name: '七猫-权谋' },
    { id: 'qm_402', name: '七猫-强者回归' },
    { id: 'qm_787', name: '七猫-系统' },
    { id: 'qm_724', name: '七猫-职场' },
    { id: 'qm_723', name: '七猫-商战' },
    { id: 'qm_1293', name: '七猫-伦理' },
    { id: 'qm_343', name: '七猫-宫斗' },
    { id: 'qm_492', name: '七猫-致富' },
    { id: 'qm_342', name: '七猫-宅斗' },
    { id: 'qm_1299', name: '七猫-高手下山' },
    { id: 'qm_727', name: '七猫-异能' },
    { id: 'qm_1258', name: '七猫-偷听心声' },
    { id: 'qm_1295', name: '七猫-娱乐明星' },
    { id: 'qm_526', name: '七猫-脑洞' },
    { id: 'qm_712', name: '七猫-替身' },
    { id: 'qm_338', name: '七猫-穿书' },
    { id: 'qm_1290', name: '七猫-社会话题' },
    { id: 'qm_1291', name: '七猫-种田经商' },
    { id: 'qm_624', name: '七猫-豪门总裁' },
    { id: 'qm_527', name: '七猫-战神' },
    { id: 'qm_812', name: '七猫-真假千金' },
    { id: 'qm_36', name: '七猫-赘婿' },
    { id: 'qm_1269', name: '七猫-神医' },
    { id: 'qm_464', name: '七猫-欢喜冤家' },
    { id: 'qm_1296', name: '七猫-小人物' },
    { id: 'qm_37', name: '七猫-神豪' },
    { id: 'qm_545', name: '七猫-团宠' },
    { id: 'qm_1297', name: '七猫-银发' },
    { id: 'qm_617', name: '七猫-女帝' },
    { id: 'qm_28', name: '七猫-兵王' },
    { id: 'qm_16', name: '七猫-虐恋' },
    { id: 'qm_21', name: '七猫-甜宠' },
    { id: 'qm_793', name: '七猫-搞笑' },
    { id: 'qm_27', name: '七猫-悬疑' },
    { id: 'qm_1287', name: '七猫-灵异' },

    // ---- 好看标签（13 个，含固定新剧位）----
    { id: 'hk_1', name: '好看-热播剧' },
    { id: 'hk_1001', name: '好看-战神' },
    { id: 'hk_2001', name: '好看-神豪' },
    { id: 'hk_1002', name: '好看-神医' },
    { id: 'hk_1007', name: '好看-甜宠' },
    { id: 'hk_1003', name: '好看-赘婿' },
    { id: 'hk_2004', name: '好看-穿越重生' },
    { id: 'hk_2005', name: '好看-异能' },
    { id: 'hk_1006', name: '好看-虐恋' },
    { id: 'hk_2006', name: '好看-宫斗宅斗' },
    { id: 'hk_2009', name: '好看-玄幻' },
    { id: 'hk_1005', name: '好看-穿越' },
    { id: 'hk_2', name: '好看-新剧' }
];

var CAT_FILTERS = {};

// 分类 id 反查（用于路由判断，避免每次字符串切分）
var CAT_MAP = {};
(function () {
    for (var i = 0; i < CATS.length; i++) CAT_MAP[CATS[i].id] = CATS[i].name;
})();

// ============ drpy rule ============
// ★ 播放说明：三平台详情返回的均为真实直链（mp4 / m3u8），
//   lazy 内不发任何网络请求，仅按来源补发对应 header，起播无额外等待。
var rule = {
    类型: '影视',
    title: '七星七猫好看短剧',
    host: QX_API,
    homeUrl: '/',
    headers: { 'User-Agent': QX_UA },
    searchable: 1,
    filterable: 0,
    quickSearch: 0,
    timeout: 10000,
    play_parse: true,
    play_json: [],
    class_name: CATS.map(function (c) { return c.name; }).join('&'),
    class_url: CATS.map(function (c) { return c.id; }).join('&'),
    filter: CAT_FILTERS,

    // 推荐：三平台并发拉取，总耗时 ≈ 最慢的那个平台
    推荐: async function () {
        var hit = _cacheGet({ home: CACHE.home }, 'home', TTL_LIST);
        if (hit) return setResult(hit);

        var res = await Promise.all([
            _qxHome().catch(function () { return []; }),
            _qmHome().catch(function () { return []; }),
            _hkHome().catch(function () { return []; })
        ]);

        var list = [];
        var seen = {};
        for (var i = 0; i < res.length; i++) {
            var part = res[i] || [];
            for (var j = 0; j < part.length; j++) {
                if (seen[part[j].url]) continue;
                seen[part[j].url] = 1;
                list.push(part[j]);
            }
        }
        CACHE.home = { at: Date.now(), value: list };
        console.log('[三合一] 推荐 七星' + res[0].length + ' 七猫' + res[1].length + ' 好看' + res[2].length + ' 合计' + list.length + ' 条');
        return setResult(list);
    },

    // 分类列表：按前缀路由，结果进缓存
    一级: async function (tid, pg, filter, extend) {
        var page = parseInt(pg || '1', 10) || 1;
        var key = tid + '_' + page;
        var hit = _cacheGet(CACHE.list, key, TTL_LIST);
        if (hit) return setResult(hit);

        var list = [];
        try {
            if (tid.indexOf('qx_') === 0) {
                list = await _qxCategory(tid.slice(3), page);
            } else if (tid.indexOf('qm_') === 0) {
                list = await _qmCategory(tid.slice(3), page);
            } else if (tid.indexOf('hk_') === 0) {
                list = await _hkCategory(tid.slice(3), page);
            }
        } catch (e) {
            console.log('[三合一] 一级失败: ' + e);
        }
        if (list.length) _cacheSet(CACHE.list, key, list);
        console.log('[三合一] 一级 ' + (CAT_MAP[tid] || tid) + ' 第' + page + '页 解析 ' + list.length + ' 条');
        return setResult(list);
    },

    // 详情：按前缀路由，带缓存
    二级: async function (ids) {
        var id = String((ids && ids[0]) || '').split('@@')[0].split('#')[0];
        if (!id) return {};

        var hit = _cacheGet(CACHE.detail, id, TTL_DETAIL);
        if (hit) return hit;

        var detail = null;
        try {
            if (id.indexOf('qx_') === 0) detail = await _qxDetail(id.slice(3));
            else if (id.indexOf('qm_') === 0) detail = await _qmDetail(id.slice(3));
            else if (id.indexOf('hk_') === 0) detail = await _hkDetail(id.slice(3));
        } catch (e) {
            console.log('[三合一] 二级异常: ' + e);
        }
        if (!detail) {
            return {
                vod_id: id,
                vod_name: '未知影片',
                vod_content: '获取失败或影片不存在'
            };
        }
        _cacheSet(CACHE.detail, id, detail);
        console.log('[三合一] 详情 ' + detail.vod_name + ' 线路=' + detail.vod_play_from);
        return detail;
    },

    // 搜索：三平台并发
    搜索: async function (wd, quick, pg) {
        var page = parseInt(pg || '1', 10) || 1;
        var res = await Promise.all([
            _qxSearch(wd).catch(function () { return []; }),
            _qmSearch(wd, page).catch(function () { return []; }),
            _hkSearch(wd).catch(function () { return []; })
        ]);

        var list = [];
        var seen = {};
        for (var i = 0; i < res.length; i++) {
            var part = res[i] || [];
            for (var j = 0; j < part.length; j++) {
                if (seen[part[j].url]) continue;
                seen[part[j].url] = 1;
                list.push(part[j]);
            }
        }
        console.log('[三合一] 搜索 ' + wd + ' 命中 ' + list.length + ' 条');
        return setResult(list);
    },

    // 播放：直链直出，仅按来源补 header（不发起任何网络请求）
    lazy: async function (flag, id) {
        var url = String(id || '');
        var header = { 'User-Agent': QX_UA };
        if (url.indexOf('xingya.com.cn') > -1) {
            // 七星：mp4 走 http，需带来源
            header = { 'User-Agent': QX_UA, 'Referer': QX_API + '/' };
        } else if (url.indexOf('wtzw.com') > -1) {
            // 七猫：m3u8 CDN
            header = { 'User-Agent': QX_UA };
        } else if (url.indexOf('bdstatic.com') > -1) {
            // 好看：mp4 走 http，需带来源
            header = { 'User-Agent': HK_UA, 'Referer': 'https://sv.baidu.com/' };
        }
        return { parse: 0, url: url, header: header };
    }
};

// ============ 性能优化说明 ============
// 1. 三平台并发：推荐与搜索用 Promise.all 并行，总耗时由最慢平台决定，
//    相比原串行实现（登录→七星→七猫→好看）节省约 60%~70% 等待时间。
// 2. 凭据缓存：七星 token 缓存 2 小时并用共享 Promise 做并发去重，
//    避免首页与分类同时触发多次登录；七猫请求头纯本地计算，只生成一次。
// 3. 分类静态化：76 个分类直接内联，启动时零请求，分类页切换无需等待接口。
// 4. 结果缓存：列表 60 秒、详情 10 分钟、推荐 60 秒，翻页返回与重复进入秒开。
// 5. 播放零解析：详情返回的就是直链，lazy 只补 header 不发请求，
//    起播仅 1 次网络往返（需签名换链的站点通常要 2~3 次）。
// 6. 好看集数只发 1 次请求：实测该接口忽略 pn/rn，翻页返回的是同一批数据，
//    多翻页纯属浪费（原本 15 次请求拿到的仍是同样的 10 集）。
