/*
@header({
  类型: '影视',
  title: '动漫共和国',
  logo: '',
  lang: 'ds',
  searchable: 2,
  filterable: 1,
  quickSearch: 1
})
*/

const DG_CONFIG_API = 'http://175.178.11.16:7862/app/v2/config/host';
const DG_APPID = '4150439554430627';
const DG_AUTH_KEY = 'ziISjqkXPsGUMRNGyWigxDGtJbfTdcGv';
const DG_AUTH_IV = 'WonrnVkxeIxDcFbv';
const DG_RSA_KEY_B64 = 'MIIEowIBAAKCAQEAo0aDQMwcWpsCrvI0J222vaB6zRuAZ1U9VSjhCKwqicXodMlgfwhKhjoZ7jVoRKZ6hZ8GNDoANJ7FyV23Cet++aDot4JhkbL4RHBfi8sqUnjWYf+jGI/WWgIpGiJKTvzsG+by3Wr0f4c9Ajb334Kwu7bLFpU3nKqDDIfTYrF0hsDiWzJ4CN9pOnYa4FZ+pfPy0YaFxLT5MDbsBQ2lqWNxb+OVrjVX+8hiaYnWjwmHlIDAao2irnu+YIGduwv+/PNK6DXl0NN3W0S7PRT9wyBX8j1Tus230dAlHRj0hfCbrqfAX1vVTsHxgUnLgUQyQ4PITbJ7SRUqVsY8Y/Y9T4eVNQIDAQABAoIBAFj0HKQbz8LJOvAHQsTMcEfle6HtPsqNVQnlaJyp987xxNCDug/be4afdushq7njHVNZLS8c/mmsqsMnTIaaB6aGtOLtpKyVXc8jjdqCiH9AGERx2vCRxM1q6eu0DNn1z8jvzRc2oxgrnOBtBCSAdjr+vqyCBTdUamtUQKU/WuXip1LwjQ7C2L7AoILBmIFGAjN1rXQqsWi73No1/Xvov9y25DZnIgnVTGi++Ue9FXh3qfV7/CQkZ1X6dqQ01dW4PZtpjdI2Wr6A+IC8iRaj5HZYcJkJUmNHrFKxL0Z7b2yH/mmr9YXAccIk7yFMFSyhGSoqT1RYheOi5vvSVE0WY6ECgYEA0mQb6lBI87FYG79pc+Cb/G/3idZAT9DoTT2DaCFHLG1QKHEabLj9vad3v6AjRnFRRoUv3WSuLLIfha5vcpVZ13TvSlqVVd6n7XwSIfnthDQ2ypB75VJT//DWYJL4gexGZt0s/smQpK8iB1lKGfKqkOFU+J88wPopyN1QMuYBmVkCgYEAxqurUF+abXcYvTwdAbAGH0gkaXAbeLbrwDKZ/qcW+QGUvxoin5j6ZKUUhR1UMD+bF78jEQXM07+tpxcl1jM67aYWZTsPtqKi571Y2urIRmiBDDSb5B4AxrUSYAqq6RkA6lXDUxAaDT3Tz/TC1V2dtxwJssS/bEOwr/Z127nqAz0CgYAsZDsPoYkDAjRZBnY1oPrItMdCKha/wJCDW6tSWVMvKJF1NwggUJgZYDCAGkXXIynG+2syB4BIpfzItBmHz8N5Fo823Q4NZEGCdl9NE/Ltpia5bur1Y/2dTy+siNYuc7AXHCvWRqliViGT818TQoSCtUi8fLzQ6vfODgRR+P31YQKBgCDg/EMa71W6Zg+7SRmkZf77U3tXoFREAZQXS8EHKhgfmNxfmOdMy/OoFlNJXUt221X8vfLtQM6yZCzI+ewPImt+Fyq9sYYKOGedwHzKakasuN6qPjpsdLht8xKN8WcOSkZ91wuCGK2kU8+QtEXXbmiFbV12ji9+rFkSssKgbAgJAoGBAI1uglzCpiaLDUpMjqnk83xWu6rujFEWdyLHmzS9QNtQfbXNq4zCdPp8tofBtmz+7g30RwFYSJCHUp+kp0rwiNjj4JOMf9x4UtGMel8+CghY4uZP05GWjqRM51iy21+njFSSFxbs6PZTMcrNS5lQH0l0gxXmBa6m6bFFGRBMbR9s';
const DG_CHANNEL_MAP = {
  '日漫': { id: '20', sort: 'addtime' },
  '国漫': { id: '21', sort: 'addtime' },
  '剧场': { id: '22', sort: 'addtime' },
  '美漫': { id: '23', sort: 'addtime' }
};

var dgHost = '';

var dgNodeCrypto = null;
try {
  if (typeof require === 'function') {
    dgNodeCrypto = require('crypto');
  }
} catch (e) {}

var dgNodeCrypto = null;
try {
  if (typeof require === 'function') {
    dgNodeCrypto = require('crypto');
  }
} catch (e) {}

function dgCrypto() {
  if (typeof CryptoJS !== 'undefined' && CryptoJS && CryptoJS.AES && CryptoJS.enc) return CryptoJS;
  if (typeof getCryptoJS === 'function') {
    try { getCryptoJS(); } catch (e) {}
  }
  if (typeof CryptoJS !== 'undefined' && CryptoJS && CryptoJS.AES) return CryptoJS;
  throw new Error('CryptoJS unavailable');
}

function dgAesEncrypt(plain, key, iv) {
  const c = dgCrypto();
  return c.AES.encrypt(String(plain || ''), c.enc.Utf8.parse(key), {
    iv: c.enc.Utf8.parse(iv),
    mode: c.mode.CBC,
    padding: c.pad.Pkcs7
  }).toString();
}

function dgAesDecrypt(cipher, key, iv) {
  const c = dgCrypto();
  return c.AES.decrypt(String(cipher || ''), c.enc.Utf8.parse(key), {
    iv: c.enc.Utf8.parse(iv),
    mode: c.mode.CBC,
    padding: c.pad.Pkcs7
  }).toString(c.enc.Utf8);
}

function dgAuth() {
  const ts = Date.now().toString();
  const uuid = [4, 2, 2, 2, 6].map(n => {
    let r = '';
    for (let i = 0; i < n; i++) r += Math.floor(Math.random() * 16).toString(16);
    return r;
  }).join('-');
  const plain = '2.4.7.7-' + ts + '-Android-1.0.0.0-' + uuid;
  return dgAesEncrypt(base64Encode(plain), DG_AUTH_KEY, DG_AUTH_IV);
}

function dgHeaders(hostHeader) {
  const ts = Date.now().toString();
  return {
    'x-version': '2024-09-24',
    'User-Agent': 'Dart/2.17 (dart:io)',
    'appid': DG_APPID,
    'ts': ts,
    'authentication': dgAuth(),
    'host': hostHeader,
    'Content-Type': 'application/json; charset=utf-8'
  };
}

function dgRsaDecrypt(cipherB64) {
  const pem = '-----BEGIN RSA PRIVATE KEY-----\n' + DG_RSA_KEY_B64 + '\n-----END RSA PRIVATE KEY-----';
  if (dgNodeCrypto && dgNodeCrypto.privateDecrypt) {
    try {
      const buf = Buffer.from(String(cipherB64 || ''), 'base64');
      const out = dgNodeCrypto.privateDecrypt({ key: pem, padding: dgNodeCrypto.constants.RSA_PKCS1_PADDING }, buf).toString('utf8');
      if (out) return out;
    } catch (e) {}
  }
  if (typeof NODERSA === 'object' && NODERSA && typeof NODERSA.decryptRSAWithPrivateKey === 'function') {
    try {
      const out = NODERSA.decryptRSAWithPrivateKey(cipherB64, pem, {
        PrivateFormat: 'pkcs1-private',
        options: { environment: 'browser', encryptionScheme: 'pkcs1' }
      });
      if (out) return out;
    } catch (e) {}
  }
  if (typeof JSEncrypt === 'function') {
    const dec = new JSEncrypt();
    dec.setPrivateKey(pem);
    const out = dec.decrypt(cipherB64);
    if (out) return out;
  }
  if (typeof rsaX === 'function') {
    const out = rsaX('RSA/PKCS1', false, false, cipherB64, true, pem, false);
    if (out) return out;
  }
  throw new Error('RSA decrypt failed');
}

function dgDecryptResponse(text) {
  const parts = String(text || '').split('.');
  if (parts.length < 2) throw new Error('invalid encrypted response');
  const aesKey = dgRsaDecrypt(parts[0]);
  const aesIv = aesKey.split('').reverse().join('');
  return dgAesDecrypt(parts[1], aesKey, aesIv);
}

async function dgInitHost() {
  if (dgHost) return dgHost;
  const hostHeader = '175.178.11.16:7862';
  const raw = await request(DG_CONFIG_API, { headers: dgHeaders(hostHeader), timeout: 15000 });
  const outer = JSON.parse(raw);
  if (!outer.data) throw new Error('config: no data');
  const dec = dgAesDecrypt(outer.data, DG_AUTH_KEY, DG_AUTH_IV);
  const inner = JSON.parse(base64Decode(dec));
  dgHost = String(inner.host || '').replace(/\/+$/g, '');
  return dgHost;
}

async function dgGet(path) {
  const host = await dgInitHost();
  const url = host + path;
  const raw = await request(url, { headers: dgHeaders(host.replace(/^https?:\/\//, '')), timeout: 20000 });
  const dec = dgDecryptResponse(raw);
  const obj = JSON.parse(dec);
  return obj.data || {};
}

async function dgPost(path, body) {
  const host = await dgInitHost();
  const url = host + path;
  const raw = await request(url, {
    headers: dgHeaders(host.replace(/^https?:\/\//, '')),
    body: body || '',
    method: 'POST',
    timeout: 20000
  });
  const dec = dgDecryptResponse(raw);
  const obj = JSON.parse(dec);
  return obj.data || [];
}

function dgCard(item) {
  const cid = String(item.cid || item.extra && item.extra.id || '');
  const vid = String(item.id || item.extra && item.extra.id || '');
  return {
    title: item.name || item.vname || '',
    pic_url: item.pic || item.img || '',
    desc: [item.area, item.year, item.continu].filter(Boolean).join(' / '),
    content: vid + '|' + cid,
    url: vid + '|' + cid
  };
}

function dgExtractLuaKeys(parse) {
  const p = String(parse || '');
  const get = (re) => {
    const m = p.match(re);
    return m ? m[1] : '';
  };
  return {
    md5Key: get(/MD5_AES_KEY\s*=\s*"([^"]+)"/),
    md5Iv: get(/MD5_AES_IV\s*=\s*"([^"]+)"/),
    apiEndpoint: get(/API_ENDPOINT\s*=\s*"([^"]+)"/),
    newApiEndpoint: get(/NEW_API_ENDPOINT\s*=\s*"([^"]+)"/),
    apiAuthKey: get(/API_AUTH_CONFIG\s*=\s*\{[\s\S]*?KEY\s*=\s*"([^"]+)"/),
    apiAuthPath: get(/API_AUTH_CONFIG\s*=\s*\{[\s\S]*?PATH\s*=\s*"([^"]+)"/),
    apiAuthExpire: parseInt(get(/API_AUTH_CONFIG\s*=\s*\{[\s\S]*?EXPIRE\s*=\s*(\d+)/)) || 600,
    hdAuthKey: get(/API_HEADER_AUTH\s*=\s*\{[\s\S]*?KEY\s*=\s*"([^"]+)"/),
    hdExtraKey: get(/API_HEADER_AUTH\s*=\s*\{[\s\S]*?EXTRA_KEY\s*=\s*"([^"]+)"/),
    hdProbeKey: get(/API_HEADER_AUTH\s*=\s*\{[\s\S]*?PROBE_KEY\s*=\s*"([^"]+)"/)
  };
}

async function dgResolvePlay(md5Id, keys) {
  const randomPrefix = String(Math.floor(Math.random() * 10000)).padStart(4, '0');
  const scrambled = md5Id.toLowerCase().split('').reverse().join('');
  const guardSeed = randomPrefix + ':' + scrambled + ':' + keys.md5Key + ':' + keys.md5Iv;
  const guard = md5(guardSeed).toLowerCase().substring(0, 2);
  const wrapped = scrambled.substring(0, 16) + guard + scrambled.substring(16);
  const encidPlain = randomPrefix + '-' + wrapped;
  const encid = dgAesEncrypt(encidPlain, keys.md5Key, keys.md5Iv);

  const normPath = '/' + (keys.apiAuthPath || '').replace(/^\/+|\/+$/g, '');
  const expireAt = Math.floor(Date.now() / 1000) + keys.apiAuthExpire;
  const rand = Array.from({length: 16}, () => 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'[Math.floor(Math.random() * 62)]).join('');
  const signInput = [normPath, String(expireAt), rand, '0', keys.apiAuthKey].join('-');
  const signHash = md5(signInput).toLowerCase();
  const authParam = 'sign=' + expireAt + '-' + rand + '-0-' + signHash;

  function genNonce(n) {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let out = '';
    for (let i = 0; i < n; i++) out += chars[Math.floor(Math.random() * chars.length)];
    return out;
  }

  function buildClientHeader(path, md5Param, authParam, key, bindValues, expireSeconds) {
    const nonce = genNonce(20);
    const seed = [normPath, md5Param, authParam];
    let exp = null;
    if (expireSeconds) {
      exp = Math.floor(Date.now() / 1000) + expireSeconds;
      seed.push(String(exp));
    }
    if (bindValues && bindValues.length) seed.push(...bindValues);
    seed.push(nonce);
    seed.push(key);
    const sig = md5(seed.join('|')).toLowerCase();
    return exp !== null ? 'v1:' + exp + ':' + nonce + ':' + sig : 'v1:' + nonce + ':' + sig;
  }

  const clientAuth = buildClientHeader(keys.apiAuthPath, encid, authParam, keys.hdAuthKey, null, keys.apiAuthExpire);
  const clientExtra = buildClientHeader(keys.apiAuthPath, encid, authParam, keys.hdExtraKey, [clientAuth], null);
  const clientCheck = buildClientHeader(keys.apiAuthPath, encid, authParam, keys.hdProbeKey, [clientAuth, clientExtra], null);

  const baseUrl = keys.apiEndpoint + encid + '&' + authParam;
  const raw = await request(baseUrl, {
    headers: {
      'User-Agent': 'Dart/3.6 (dart:io)',
      'Accept': '*/*',
      'Connection': 'keep-alive',
      'X-Goepp-Client-Auth': clientAuth,
      'X-Goepp-Client-Proof': clientExtra,
      'X-Goepp-Client-Probe': keys.hdProbeKey,
      'X-Goepp-Client-Check': clientCheck
    },
    timeout: 20000
  });
  return JSON.parse(raw);
}

function dgCleanUrl(url) {
  return String(url || '').replace(/[\t\n\r]/g, '').trim();
}

var rule = {
  类型: '影视',
  title: '动漫共和国',
  logo: '',
  version: '1.0.0',
  host: 'http://bkbfdm.hzhcbkj.cn',
  homeUrl: '/',
  url: '/',
  searchUrl: '/?f_search=**',
  detailUrl: '/',
  searchable: 2,
  quickSearch: 1,
  filterable: 1,
  timeout: 20000,
  class_name: '日漫&国漫&剧场&美漫',
  class_url: '日漫&国漫&剧场&美漫',
  filter: {},
  filter_def: {},
  play_parse: true,
  play_json: [],

  class_parse: async function () {
    const classes = Object.keys(DG_CHANNEL_MAP).map(name => ({
      type_name: name,
      type_id: name
    }));
    return { class: classes, filters: {} };
  },

  推荐: async function () {
    const banners = await dgGet('/app/banners/0');
    const result = [];
    (Array.isArray(banners) ? banners : []).forEach(b => {
      result.push({
        title: b.vname || '',
        pic_url: b.img || '',
        desc: b.continu || '',
        content: String(b.vid || '') + '|',
        url: String(b.vid || '') + '|'
      });
    });
    for (const name of Object.keys(DG_CHANNEL_MAP)) {
      const ch = DG_CHANNEL_MAP[name];
      try {
        const data = await dgGet('/app/video/list?channel=' + ch.id + '&sort=' + ch.sort + '&type=&area=&year=&limit=6&page=1');
        (data.items || []).forEach(item => {
          result.push(dgCard(item));
        });
      } catch (e) {}
    }
    return result;
  },

  一级: async function (tid, pg, filter, extend) {
    const page = Number(this.MY_PAGE || pg || 1) || 1;
    const name = String(tid || this.MY_CATE || '日漫');
    const ch = DG_CHANNEL_MAP[name];
    if (!ch) return [];
    const data = await dgGet('/app/video/list?channel=' + ch.id + '&sort=' + ch.sort + '&type=&area=&year=&limit=30&page=' + page);
    return (data.items || []).map(dgCard);
  },

  二级: async function (ids) {
    const raw = String(Array.isArray(ids) ? ids[0] : ids);
    const [vid, cid] = raw.split('|');
    if (!vid) throw new Error('缺少视频 ID');
    const data = await dgGet('/app/video/detail?id=' + vid);
    const title = data.name || vid;
    const pic = data.pic || '';
    const parts = data.parts || [];
    const chapters = [];
    const playUrls = [];
    const playNames = [];
    const playGroups = [];
    parts.forEach(part => {
      const flag = part.play_zh || part.play || '线路';
      chapters.push(flag);
      (part.part || []).forEach((p, i) => {
        playNames.push(p);
        playUrls.push(vid + '|' + part.play + '|' + p);
      });
      playGroups.push(playNames.map((name, i) => name + '$' + playUrls[i]).join('#'));
      playNames.length = 0;
      playUrls.length = 0;
    });
    const typeLine = [data.area, data.year, data.type].filter(Boolean).join(' / ');
    const remark = data.continu || '';
    const desc = String(data.content || '').replace(/&quot/g, '').replace(/<[^>]*>/g, '\n').trim();
    return {
      vod_id: vid,
      vod_name: title,
      vod_pic: pic,
      type_name: typeLine,
      vod_remarks: remark,
      vod_content: desc,
      vod_play_from: chapters.join('$$$'),
      vod_play_url: playGroups.join('$$$')
    };
  },

  搜索: async function (wd, quick, pg) {
    const keyword = String(wd || this.KEY || '').trim();
    if (!keyword) return [];
    const page = Number(this.MY_PAGE || pg || 1) || 1;
    const data = await dgGet('/app/video/search?key=' + encodeURIComponent(keyword) + '&limit=22&page=' + page);
    return (data.items || []).map(dgCard);
  },

  lazy: async function (flag, id) {
    const raw = String(id || '');
    const [vid, play, part] = raw.split('|');
    if (!vid || !play || !part) throw new Error('缺少播放参数');
    const partEnc = encodeURIComponent(part);
    const playEnc = encodeURIComponent(play);
    const playData = await dgPost('/app/video/play?id=' + vid + '&play=' + playEnc + '&part=' + partEnc, '');
    if (!Array.isArray(playData) || !playData[0]) throw new Error('播放接口无数据');
    const d0 = playData[0];
    const url = dgCleanUrl(d0.url || '');
    if (/^https?:\/\//i.test(url)) {
      return { parse: 0, url: url, header: { 'User-Agent': 'Dart/3.6 (dart:io)' } };
    }
    const md5Id = url.replace(/^new-/, '');
    const keys = dgExtractLuaKeys(d0.parse || '');
    if (!keys.md5Key || !keys.apiEndpoint) throw new Error('无法解析 Lua 配置');
    const resolved = await dgResolvePlay(md5Id, keys);
    if (!resolved.data || !Array.isArray(resolved.data.playAddr) || !resolved.data.playAddr.length) {
      throw new Error('resolve 无播放地址');
    }
    let bestUrl = '';
    let bestDesc = '';
    for (const pa of resolved.data.playAddr) {
      try {
        const addr = dgCleanUrl(dgAesDecrypt(pa.addr || '', keys.md5Iv, keys.md5Key));
        const domain = dgCleanUrl(dgAesDecrypt(pa.m3u8FileDomain || '', keys.md5Iv, keys.md5Key));
        let playUrl = domain + addr;
        playUrl = playUrl.replace(/play\.ddmm\.hzhcbkj\.cn/g, 'm3bkbfdm.hzhcbkj.cn');
        playUrl = playUrl.replace(/new\.ddmm\.hzhcbkj\.cn/g, 'm3bkbfdm.hzhcbkj.cn');
        const desc = String(pa.desc || '') + ' ' + String(pa.title || '');
        if (/\.m3u8/i.test(playUrl)) {
          if (!bestUrl || /4K/i.test(desc)) {
            bestUrl = playUrl;
            bestDesc = desc;
          }
        } else if (!bestUrl) {
          bestUrl = playUrl;
          bestDesc = desc;
        }
      } catch (e) {}
    }
    if (!bestUrl) throw new Error('无可播放地址');
    const headers = { 'User-Agent': 'Dart/3.6 (dart:io)' };
    return {
      parse: 0,
      url: bestUrl,
      header: headers
    };
  }
};
