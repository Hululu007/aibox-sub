/*
@header({
  类型: '影视',
  title: '囧次元APP',
  lang: 'ds',
  searchable: 1,
  filterable: 0,
  quickSearch: 0
})
*/

var rule = {
  类型: '影视',
  title: '囧次元APP',
  version: '1.0.0',
  host: 'http://zkjma.zshtys888.com',
  url: '/app/video/list',
  searchUrl: '/app/video/search?key=**&limit=22&page=fypage',
  searchable: 1,
  quickSearch: 0,
  filterable: 0,
  play_parse: true,
  play_json: [],
  double: false,

  _AUTH_KEY: 'ziISjqkXPsGUMRNGyWigxDGtJbfTdcGv',
  _AUTH_IV: 'WonrnVkxeIxDcFbv',
  _APP_ID: '4150439554430529',
  _BOOTSTRAP: 'http://110.41.183.233:7862/app/v2/config/host',
  _FALLBACK_HOSTS: ['http://zkjma.zshtys888.com'],
  _STD_B64: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/',
  _CUSTOM_B64: '5iW7S0GX6uf1cv3ny4q8es2Q+bdkYgKOIT/tzhAxUrFlVPmow9BHCZNMDpEaJRLj',
  _AES_SBOX_HEX: '637c777bf26b6fc53001672bfed7ab76ca82c97dfa5947f0add4a2af9ca472c0b7fd9326363ff7cc34a5e5f171d8311504c723c31896059a071280e2eb27b27509832c1a1b6e5aa0523bd6b329e32f8453d100ed20fcb15b6acbbe394a4c58cfd0efaafb434d338545f9027f503c9fa851a3408f929d38f5bcb6da2110fff3d2cd0c13ec5f974417c4a77e3d645d197360814fdc222a908846eeb814de5e0bdbe0323a0a4906245cc2d3ac629195e479e7c8376d8dd54ea96c56f4ea657aae08ba78252e1ca6b4c6e8dd741f4bbd8b8a703eb5664803f60e613557b986c11d9ee1f8981169d98e949b1e87e9ce5528df8ca1890dbfe6426841992d0fb054bb16',
  _PRIVATE_KEY_PEM: '-----BEGIN RSA PRIVATE KEY-----\nMIIEowIBAAKCAQEAxm2Kzu9L/FNX42em9Xo73JXtJCtrhleKN9jqclpK6/Iyah/TUjH5RCNItWiTKHg6LcsGxZs9+4fP6uU8oO5Qp1akaOrJTg3QTQQFyRxDrv+LN/nL6/MpSf3SnihyVPQWwlkj3yHZWrVC9HI3q2JmzGV/kzwnpVIj2as8zl4cO7OZr0F9bR+G4jblqLPmB/x/BBOGrWWCxn+YI2RVHw23dev9jql284eN/KV4tlDlbtoJGy4+Cb7nEV/THvRVZYbHAp+fMY0+NyqyslLX/btJqT8eSH6Hb8c+BSC77Dry4G8/m/wUYPdvXiL3cVhZmEaqjs8rUafGyQmW3mrflAbIJwIDAQABAoIBAQCbRhUdIbzAUyevV+kapvA5CUlsyF133wDV+vRbT7TZNcmlqgnfhCOe4k1/R7oALTS5qOo/r9+s+PYGxiPPey26BN7bCv9ECSM7YS511ZxRUL9MqjidBscEk49BHD17pRY6Ny8O6JoBlV4zkz1k67etsq9GNAiCIejT6F/IzXQicmO5MaJWCjBNSP+IPTvd5NW3DUNlt2NcCBvO2sCgSq2Z4B0IdNWeSvd4ZmA2qSkqk60A8glNR4HdRTG9VWR0fUOd/qzpN1vjBUKMaIHeUX50NCRdK8EGqrVOCq4uUgBRj7bjt0DOb9ck4vYxgBdkyK4HMYsAGdirYKxdDkseicqhAoGBAOZ750Vky38kq3MucAE/uaFpaDUSeOKDy03fumM6TLlkeAxnTQZWNBDzlrqNgQPMLu+tmm+ZsEN5buF8C2oKc97+Rz21rvrOufr4sX2PqHfj/kerYGq/NzX1jpRbqsmcs+3JxveeozHuXBbOFpd8teCGZPFPHREFDe4sZFtFmwX1AoGBANxlJNlKIz0TVmPgGCUZ4j8BRBiLPHMeFkUoam6Djou2iJLYey3ZNHhyMiRER7Smia0fY/QjqJIeSRWQlZExu6s9ijl4VSmoh4hLanOxxAE+gFnuhgK4XwMV0hvHbqSaupQdfkULZ+t3rGKzt+t+0ob7xx+LjYWEwpLsKCQKRKgrAoGADLPvfyea/5rpyCNbEPaOKJNCpwopl3JkFhqqjyV7bQxYgXaADEVcAUMrn4SFA8yRGaybwmLaEB31OoA3sNR6pmOlUYVd63zRSz/BqIXuZw0tyo1rdvaq+FJcVVjoBMyaLhTc3nDj1bCpaqhZHmhFLea6UYJmu7VnmyTfMxiW/rECgYAh4MJLTGQiTUioTZgoi9QFT1KCW1TNdUCDHPVPS5Wr0EEqIXC92XeBVDx06rIDCN586ChbLOgKnfEqCXGUQgrRBcKrlt2wa6F5x+3zHs48Srk8Gbgrzt97/+yuLHfLgaVQg0AXqOsufNTYzztkTbha23T+WltEvOWT5A0/jPyExQKBgCGbq62piyIEeMNoP/SoLvh4hTq/eeNw5yCcLEsLrgt45Xb/2YgeyXWvxTXl4c8bPdZTFYQ9A7IUYvhizpH032tDouqCsvgu3KtDO/pW6IteL17YBco7fRMQJhBuQjGDCMEGEJW76GwlXj/xUW32TN/5KeQXtHHZ4z2lZlJLU81B\n-----END RSA PRIVATE KEY-----\n',
  _LOGIN_BODY: 'ip8htJcYHoiiAalLcEKEe64ZJK0HF7cI9JyGuNRNLWVIaD9j6oN09D6VfM9h4T3r9eUFz28+ctPGfE2sLJiZ0nuoLImw0aSW4QZq4q6HFyoGtVRvB82GeOLLdDJlTtBQwQdCFFUeOqoOhBdvcOUZydXJTZbdsGrW5JPsQqS9kXd9drarQp0f8VEZK7WRP7HJXJWntaYsL1b2xFko3YCyPTZsmsLlcoQB6Wk9jyWjbASLadoCeAfMUeHyR2v5hHMmjF8cT6XAHzScnUXmXRYltv4bpQAaIu5gwSZlunTRXlECmcTnf16cBEMP5d9c74PuSgL9vSqvzIcBY9gNESPc25==.l54eVX+yf/h6SvTG93wb1dVVtNdwoMBS03QZNgD2TVCTnF5h92MFDuj/6XQAhH2yQDxC46zyOMq4sQsZ+qAWyCQjsSojHNnDqot6Es1qJqzXVGNokUULyfkjsszMJaxE82akbAPupct9chCem6xz55==',

  _ncrypto: typeof require === 'function' ? require('node:crypto') : undefined,

  _md5(s) {
    if (rule._ncrypto) return rule._ncrypto.createHash('md5').update(String(s || ''), 'utf8').digest('hex');
    if (typeof md5 === 'function') return md5(String(s || ''));
    return '';
  },

  _log(...args) {
    if (typeof log === 'function') return log.apply(null, args);
    return undefined;
  },

  _hostOf(url) {
    const m = String(url || '').match(/^https?:\/\/[^/]+/i);
    return m ? m[0] : '';
  },

  _splitOnce(str, start, end) {
    const text = String(str || '');
    const a = text.indexOf(start);
    if (a === -1) return '';
    const b = text.indexOf(end, a + start.length);
    return b === -1 ? text.slice(a + start.length) : text.slice(a + start.length, b);
  },

  _uuid32() {
    return 'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx'.replace(/x/g, () => (Math.random() * 16 | 0).toString(16));
  },

  _weekDates() {
    const out = [];
    const week = ['日', '一', '二', '三', '四', '五', '六'];
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      const date = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      const label = i === 0 ? '今天' : (i === 1 ? '明天' : '周' + week[d.getDay()]);
      out.push({ label: label, date: date });
    }
    return out;
  },

  _stdB64encode(str) {
    const chars = rule._STD_B64;
    let out = '';
    for (let i = 0; i < str.length; i += 3) {
      const b1 = str.charCodeAt(i) & 0xff;
      const b2 = (i + 1 < str.length) ? str.charCodeAt(i + 1) & 0xff : 0;
      const b3 = (i + 2 < str.length) ? str.charCodeAt(i + 2) & 0xff : 0;
      const e1 = b1 >> 2;
      const e2 = ((b1 & 3) << 4) | (b2 >> 4);
      const e3 = ((b2 & 15) << 2) | (b3 >> 6);
      const e4 = b3 & 63;
      out += chars.charAt(e1) + chars.charAt(e2);
      out += (i + 1 < str.length) ? chars.charAt(e3) : '=';
      out += (i + 2 < str.length) ? chars.charAt(e4) : '=';
    }
    return out;
  },

  _customB64Encode(str) {
    const std = rule._stdB64encode(String(str || ''));
    let out = '';
    for (let i = 0; i < std.length; i++) {
      const ch = std.charAt(i);
      const idx = rule._STD_B64.indexOf(ch);
      out += (idx !== -1) ? rule._CUSTOM_B64.charAt(idx) : ch;
    }
    return out;
  },

  _customB64Decode(text) {
    let std = '';
    const replaceMap = rule._b64Replace || (() => {
      const map = {};
      for (let i = 0; i < rule._STD_B64.length; i++) map[rule._CUSTOM_B64.charAt(i)] = rule._STD_B64.charAt(i);
      rule._b64Replace = map;
      return map;
    })();
    const str = String(text || '');
    for (let i = 0; i < str.length; i++) {
      const ch = str.charAt(i);
      std += (replaceMap[ch] != null) ? replaceMap[ch] : ch;
    }
    return Buffer.from(std, 'base64');
  },

  _transpose16(buf) {
    const out = Buffer.alloc(16);
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) out[c * 4 + r] = buf[r * 4 + c];
    return out;
  },

  _aesEcbDecrypt(block, key) {
    const c = rule._ncrypto;
    const alg = key.length === 16 ? 'aes-128-ecb' : (key.length === 32 ? 'aes-256-ecb' : '');
    if (!alg || !c) throw new Error('aes-ecb key error');
    const d = c.createDecipheriv(alg, key, null);
    d.setAutoPadding(false);
    return Buffer.concat([d.update(block), d.final()]);
  },

  _aes128EcbEncrypt(block, key16) {
    const c = rule._ncrypto.createCipheriv('aes-128-ecb', key16, null);
    c.setAutoPadding(false);
    return Buffer.concat([c.update(block), c.final()]);
  },

  _transposedCbcDecrypt(data, key, ivBytes) {
    const out = Buffer.alloc(data.length);
    let prev = Buffer.from(ivBytes);
    for (let pos = 0; pos < data.length; pos += 16) {
      const block = data.slice(pos, pos + 16);
      const decrypted = rule._transpose16(rule._aesEcbDecrypt(rule._transpose16(block), key));
      for (let i = 0; i < 16; i++) out[pos + i] = decrypted[i] ^ prev[i];
      prev = block;
    }
    const pad = out[out.length - 1] & 0xff;
    if (pad >= 1 && pad <= 16) {
      let ok = true;
      for (let i = out.length - pad; i < out.length; i++) {
        if ((out[i] & 0xff) !== pad) { ok = false; break; }
      }
      if (ok) return out.slice(0, out.length - pad);
    }
    return out;
  },

  _rc4Bytes(dataBuf, keyBuf) {
    const src = rule._aesSbox || (() => {
      const arr = [];
      const hex = rule._AES_SBOX_HEX;
      for (let i = 0; i < 256; i++) arr[i] = parseInt(hex.substr(i * 2, 2), 16);
      rule._aesSbox = arr;
      return arr;
    })();
    const s = src.slice();
    let j = 0;
    for (let i = 0; i < 256; i++) {
      j = (j + s[i] + (keyBuf[i % keyBuf.length] & 0xff)) & 0xff;
      const tmp = s[i]; s[i] = s[j]; s[j] = tmp;
      s[j] = (s[j] ^ 0x66) & 0xff;
    }
    const out = Buffer.alloc(dataBuf.length);
    let ii = 0;
    j = 0;
    for (let index = 0; index < dataBuf.length; index++) {
      ii = (ii + 1) & 0xff;
      j = (j + s[ii]) & 0xff;
      const temp = s[ii]; s[ii] = s[j]; s[j] = temp;
      const k = s[(s[ii] + s[j]) & 0xff];
      out[index] = (dataBuf[index] ^ k ^ ((index + 0x34) & 0xff)) & 0xff;
    }
    return out;
  },

  _transposedCbcEnc(data, key, iv) {
    const key16 = Buffer.from(key.substring(0, 16), 'utf8');
    const ivBytes = Buffer.from(iv, 'utf8');
    const dataBuf = Buffer.from(String(data || ''), 'binary');
    const padN = 16 - (dataBuf.length % 16);
    const padded = Buffer.concat([dataBuf, Buffer.alloc(padN, padN)]);
    let prev = ivBytes;
    const out = Buffer.alloc(padded.length);
    for (let pos = 0; pos < padded.length; pos += 16) {
      const xored = Buffer.alloc(16);
      for (let i = 0; i < 16; i++) xored[i] = padded[pos + i] ^ prev[i];
      const cipher = rule._transpose16(rule._aes128EcbEncrypt(rule._transpose16(xored), key16));
      cipher.copy(out, pos);
      prev = cipher;
    }
    return out.toString('binary');
  },

  _rc4String(data, keyStr) {
    return Buffer.from(rule._rc4Bytes(Buffer.from(String(data || ''), 'binary'), Buffer.from(keyStr, 'utf8'))).toString('binary');
  },

  _hostAuth(ts) {
    const c = rule._ncrypto.createCipheriv('aes-256-cbc', Buffer.from(rule._AUTH_KEY, 'utf8'), Buffer.from(rule._AUTH_IV, 'utf8'));
    const plain = '1.0.0.0-' + ts + '-Android-1.0.0.0-0e2249b4-8e78-43a6-888d-90d89e1b2bcf';
    return Buffer.concat([c.update(Buffer.from(plain, 'utf8')), c.final()]).toString('base64');
  },

  _newHeaders(host, extra) {
    const ts = Date.now().toString();
    const codeVersion = '3.0.0.8';
    const appVersion = '1.5.8.0';
    const deviceId = rule._uuid32();
    const nonce = String(Math.floor(Math.random() * 90000000) + 10000000);
    const plain = codeVersion + '-' + ts + '-Android-' + appVersion + '-' + deviceId + '-' + nonce;
    const stage1 = rule._customB64Encode(plain);
    const stage2 = rule._transposedCbcEnc(stage1, rule._AUTH_KEY, rule._AUTH_IV);
    const raw = rule._rc4String(stage2, rule._AUTH_KEY);
    const auth = rule._customB64Encode(raw);
    const headers = {
      'x-version': '2020-09-17',
      'User-Agent': 'Dart/3.6 (dart:io)',
      'appid': rule._APP_ID,
      'ts': ts,
      'authentication': auth,
      'host': String(host).split('//')[1],
      'tcs': '2',
      'nonce': nonce,
    };
    const token = rule._token || getItem('jcy_token');
    if (token && token !== 'undefined' && token !== 'null' && token !== '') headers['x-token'] = token;
    return Object.assign(headers, extra || {});
  },

  _decryptResponse(text) {
    const str = String(text || '');
    const pos = str.indexOf('.');
    if (pos === -1 || !rule._ncrypto) return str;
    try {
      const rsaBytes = rule._customB64Decode(str.substring(0, pos));
      const aesKey = rule._ncrypto.privateDecrypt({ key: rule._PRIVATE_KEY_PEM, padding: rule._ncrypto.constants.RSA_PKCS1_PADDING }, rsaBytes);
      const iv = Buffer.from(aesKey).reverse();
      const bodyCipher = rule._customB64Decode(str.substring(pos + 1));
      const aesCipher = rule._rc4Bytes(bodyCipher, aesKey);
      const plain = rule._transposedCbcDecrypt(aesCipher, aesKey, iv);
      return plain.toString('utf8');
    } catch (e) {
      return str;
    }
  },

  _aesCbcDecryptStr(cipherB64, keyStr, ivStr) {
    const d = rule._ncrypto.createDecipheriv('aes-128-cbc', Buffer.from(keyStr, 'utf8'), Buffer.from(ivStr, 'utf8'));
    return Buffer.concat([d.update(Buffer.from(String(cipherB64 || ''), 'base64')), d.final()]).toString('utf8');
  },

  _getHost(force) {
    const cached = !force ? (getItem('jcy_host') || rule._host || '') : '';
    if (cached) {
      rule._host = cached;
      return Promise.resolve(cached);
    }
    return rule._discoverHost().catch((e) => {
      rule._log('host discovery failed: ' + (e && e.message));
      return rule._fallbackHost();
    }).then((host) => {
      if (!host) return rule._fallbackHost();
      rule._host = host;
      setItem('jcy_host', host);
      return host;
    });
  },

  _fallbackHost() {
    return rule._FALLBACK_HOSTS[0] || '';
  },

  async _discoverHost() {
    const hostT13 = String(Math.floor(Date.now() / 1000)) + '000';
    const text = await request(rule._BOOTSTRAP, {
      method: 'GET',
      headers: {
        'User-Agent': 'Dart/2.17 (dart:io)',
        'APPID': rule._APP_ID,
        'ts': hostT13,
        'authentication': rule._hostAuth(hostT13),
      },
    });
    const env = JSON.parse(text);
    const data = env.data;
    if (typeof data !== 'string' || !data || data.toLowerCase().indexOf('"html"') > -1) {
      throw new Error('bootstrap rejected');
    }
    const aesPlain = (() => {
      const d = rule._ncrypto.createDecipheriv('aes-256-cbc', Buffer.from(rule._AUTH_KEY, 'utf8'), Buffer.from(rule._AUTH_IV, 'utf8'));
      return Buffer.concat([d.update(Buffer.from(data, 'base64')), d.final()]).toString('utf8');
    })();
    const hostJson = JSON.parse(base64Decode(aesPlain));
    const host = String(hostJson.host || '').trim();
    if (!/^https?:\/\//i.test(host)) throw new Error('bad discovered host');
    return host.replace(/\/+$/, '');
  },

  _login(host) {
    const today = String(new Date().getDate());
    const savedTime = getItem('jcy_time');
    const savedToken = getItem('jcy_token');
    if (savedTime === today && savedToken && savedToken !== 'undefined' && savedToken !== 'null') {
      rule._token = savedToken;
      return Promise.resolve(savedToken);
    }
    return (async () => {
      const headers = rule._newHeaders(host, { 'Content-Type': 'application/json; charset=utf-8' });
      const text = await request(host + '/app/users/login', { method: 'POST', body: rule._LOGIN_BODY, headers: headers });
      const json = JSON.parse(rule._decryptResponse(text));
      const token = ((json.data || {}).token || '');
      setItem('jcy_time', today);
      setItem('jcy_token', token);
      rule._token = token;
      return token;
    })().catch((e) => {
      rule._log('login error: ' + (e && e.message));
      return rule._token || getItem('jcy_token') || '';
    });
  },

  async _getText(host, path) {
    const url = /^https?:\/\//i.test(path) ? path : host + path;
    const text = await request(url, { method: 'GET', headers: rule._newHeaders(host) });
    return rule._decryptResponse(text);
  },

  async _getJson(host, path) {
    const text = await rule._getText(host, path);
    return (typeof text === 'string') ? JSON.parse(text) : text;
  },

  async _postJson(host, path) {
    const url = /^https?:\/\//i.test(path) ? path : host + path;
    const headers = rule._newHeaders(host, { 'Content-Type': 'application/json; charset=utf-8' });
    const text = await request(url, { method: 'POST', headers: headers });
    const dec = rule._decryptResponse(text);
    return (typeof dec === 'string') ? JSON.parse(dec) : dec;
  },

  _join(value) {
    if (value === null || value === undefined) return '';
    return Array.isArray(value) ? value.join('/') : String(value);
  },

  _playReferer(url) {
    const u = String(url || '');
    if (u.indexOf('aliyuncs.com') > -1) return 'https://www.piccopilot.com';
    if (u.indexOf('toutiaovod.com') > -1) return '';
    if (u.indexOf('kwimgs.com') > -1) return 'https://www.kuaishou.com';
    if (u.indexOf('dcarvod.com') > -1) return 'https://www.dongchedi.com';
    if (u.indexOf('douyinvod.com') > -1) return 'https://www.douyin.com';
    return '';
  },

  class_parse: async function () {
    const classes = [
      { type_id: '1', type_name: '日漫' },
      { type_id: '2', type_name: '国漫' },
      { type_id: '26', type_name: '动漫电影' },
      { type_id: '3', type_name: '其他动漫' },
    ];
    const week = rule._weekDates();
    for (let i = 0; i < week.length; i++) classes.push({ type_id: 'w' + i, type_name: week[i].label });
    return classes;
  },

  推荐: async function () {
    try {
      const host = await rule._getHost();
      await rule._login(host);
      const list = [];
      try {
        const banners = (await rule._getJson(host, '/app/banners/0')).data || [];
        for (const b of banners) {
          if (b.vid == null) continue;
          list.push({
            title: String(b.vname || ''),
            pic_url: String(b.img || ''),
            desc: String(b.continu || '轮播推荐'),
            content: String(b.content || '').slice(0, 120),
            url: String(b.vid),
          });
        }
      } catch (e) { rule._log('banner error: ' + (e && e.message)); }
      const sections = [['推荐◎日漫', '1'], ['推荐◎国漫', '2'], ['推荐◎动漫电影', '26'], ['推荐◎其他动漫', '3']];
      for (const sec of sections) {
        try {
          const arr = (await rule._getJson(host, '/app/video/list?channel=' + sec[1] + '&sort=weight&type=&area=&year=&limit=6&page=1'))?.data?.items || [];
          for (const it of arr) {
            if (it.id == null || !it.name) continue;
            list.push({
              title: String(it.name),
              pic_url: String(it.pic || ''),
              desc: String(it.continu || '') + ' ' + sec[0],
              content: sec[0],
              url: String(it.id),
            });
          }
        } catch (e) { rule._log('section error: ' + (e && e.message)); }
      }
      return setResult(list);
    } catch (e) {
      rule._log('home error: ' + (e && e.message));
      return [];
    }
  },

  一级: async function (tid, page) {
    const host = await rule._getHost();
    await rule._login(host);
    const pg = Number(page || (this && this.MY_PAGE) || 1) || 1;
    const cate = String(tid || (this && this.MY_CATE) || '1');
    const list = [];
    if (/^w\d+$/.test(cate)) {
      const date = rule._weekDates()[Number(cate.slice(1))]?.date || '';
      if (!date) return list;
      const json = await rule._getJson(host, '/app/video_update_list/' + date + '?limit=500&page=1');
      const arr = (json.data || {}).items || [];
      for (const it of arr) {
        if (it.vid == null || !it.vod_name) continue;
        let desc = '';
        if (it.date) {
          const ds = String(it.date).split('T');
          desc = '更新日期：' + ds[0];
        }
        list.push({ title: String(it.vod_name), pic_url: String(it.vod_pic || ''), desc: desc, content: String(it.vod_name), url: String(it.vid) });
      }
      return list;
    }
    const json = await rule._getJson(host, '/app/video/list?channel=' + cate + '&sort=addtime&type=&area=&year=&limit=30&page=' + pg);
    const arr = (json.data || {}).items || [];
    for (const it of arr) {
      if (it.id == null || !it.name) continue;
      list.push({
        title: String(it.name),
        pic_url: String(it.pic || ''),
        desc: String(it.continu || ''),
        content: String(it.content || '').slice(0, 120),
        url: String(it.id),
      });
    }
    return list;
  },

  二级: async function (ids) {
    const host = await rule._getHost();
    await rule._login(host);
    const id = String((ids && ids[0]) || '');
    const json = await rule._getJson(host, '/app/video/detail?id=' + id);
    const data = json.data || {};
    const vod = {
      vod_id: id,
      vod_name: String(data.name || ''),
      vod_pic: String(data.pic || ''),
      vod_remarks: String(data.continu || ''),
      vod_year: String(data.year || ''),
      vod_area: String(data.area || ''),
      vod_actor: rule._join(data.actor),
      vod_director: rule._join(data.director),
      vod_content: String(data.content || '').replace(/&quot/g, ''),
      vod_play_from: '',
      vod_play_url: '',
    };
    const parts = Array.isArray(data.parts) ? data.parts : [];
    const froms = [];
    const urls = [];
    for (const p of parts) {
      const fromName = String(p.play_zh || '').replace(/[$#]/g, ' ').trim();
      const playId = String(p.play || '').trim();
      const eps = Array.isArray(p.part) ? p.part : [];
      const line = eps.map((ep) => {
        const title = String(ep).replace(/[#$]/g, ' ').trim();
        return title ? title + '$' + id + '@@' + playId + '@@' + String(ep).trim() : '';
      }).filter(Boolean).join('#');
      if (fromName && line) {
        froms.push(fromName);
        urls.push(line);
      }
    }
    vod.vod_play_from = froms.join('$$$');
    vod.vod_play_url = urls.join('$$$');
    return vod;
  },

  搜索: async function () {
    const host = await rule._getHost();
    await rule._login(host);
    const key = String((this && this.KEY) || '');
    const pg = Number((this && this.MY_PAGE) || 1) || 1;
    if (!key) return [];
    const json = await rule._getJson(host, '/app/video/search?key=' + encodeURIComponent(key) + '&limit=22&page=' + pg);
    const arr = (json.data || {}).items || [];
    const list = [];
    for (const it of arr) {
      if (it.id == null || !it.name) continue;
      list.push({
        title: String(it.name),
        pic_url: String(it.pic || ''),
        desc: '状态：' + String(it.continu || ''),
        content: '地区：' + String(it.area || '') + ' 类型：' + String(it.type || '') + ' 年代：' + String(it.year || ''),
        url: String(it.id),
      });
    }
    return list;
  },

  lazy: async function (flag, id) {
    const host = await rule._getHost();
    await rule._login(host);
    const pieces = String(id || '').split('@@');
    const vid = pieces[0];
    const playId = pieces[1] || '';
    const partTitle = pieces.slice(2).join('@@') || '';
    if (!vid || !playId || !partTitle) return { parse: 0, url: String(id) };
    const json = await rule._postJson(host, '/app/video/play?id=' + vid + '&play=' + encodeURIComponent(playId) + '&part=' + encodeURIComponent(partTitle));
    const d0 = ((json && json.data && json.data[0]) || {});
    const parseStr = String(d0.parse || '');
    const source = ((d0.extension || {}).url || '');
    const key = rule._splitOnce(parseStr, 'aes_key = "', '"');
    const iv = rule._splitOnce(parseStr, 'aes_iv = "', '"');
    const jxMatch = parseStr.match(/http.*?url=/);
    const jx = jxMatch ? jxMatch[0] : '';
    const saltMatch = parseStr.match(/utils\.md5\([^)]*?\.\.\s*["']([^"']+)["']\s*\.\./);
    const salt = saltMatch ? saltMatch[1] : '';
    if (!jx || !source) return { parse: 0, url: String(id) };
    const t = String(Math.floor(Date.now() / 1000));
    const fullUrl = jx + source + '&t=' + t;
    const respText = await request(fullUrl, {
      method: 'GET',
      headers: {
        'user-agent': 'Dart/2.17 (dart:io)',
        'x-form': 'Android',
        'x-sign2': rule._md5(source + salt + t),
        'x-sign1': rule._md5('1.5.8.0' + salt + t),
        'host': rule._hostOf(jx).split('//')[1],
        'x-time': t,
      },
    });
    let mediaUrl = '';
    try {
      if (String(respText).indexOf('playAddr') > -1) {
        const pa = ((JSON.parse(respText).data || {}).playAddr) || [];
        let best = pa[0] || {};
        for (const item of pa) {
          if ((item.height || 0) > (best.height || 0)) best = item;
        }
        mediaUrl = String((best.m3u8FileDomain || '') + (best.addr || ''));
      } else {
        const dec = rule._aesCbcDecryptStr(respText, key, iv);
        const obj = JSON.parse(dec);
        let u = obj.url;
        if (Array.isArray(u)) u = u[0];
        if (u && typeof u === 'object') u = u.url;
        mediaUrl = String(u || '');
      }
    } catch (e) {
      rule._log('play resolve error: ' + (e && e.message));
    }
    if (!mediaUrl) return { parse: 0, url: String(id) };
    const result = { parse: 0, url: mediaUrl };
    const referer = rule._playReferer(mediaUrl);
    if (referer) result.header = { Referer: referer, 'User-Agent': 'Mozilla/5.0' };
    return result;
  },
};