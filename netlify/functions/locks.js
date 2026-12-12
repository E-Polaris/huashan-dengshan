/* 山顶铁索上的锁:所有玩家共用一个列表,存在 Netlify Blobs 里。
   GET  /.netlify/functions/locks    -> {locks:[{t,d},...], total:n}
   POST /.netlify/functions/locks    body {t:"愿家人平安"} -> {ok:true,total:n} */
const { getStore } = require('@netlify/blobs');

const STORE = 'huashan';
const KEY = 'locks.json';
const MAX_TEXT = 10;      // 一把锁最多 10 个字(和游戏里的输入框一致)
const MAX_KEEP = 300;     // 一共留最近 300 把,太老的挤掉
const RETURN = 30;        // 一次最多吐 30 把给前端

function clean(s){
  return String(s == null ? '' : s)
    .replace(/[\u0000-\u001f\u007f\u200b-\u200f\ufeff]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_TEXT);
}

function reply(code, obj){
  return {
    statusCode: code,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'access-control-allow-origin': '*',
      'access-control-allow-headers': 'content-type',
      'access-control-allow-methods': 'GET,POST,OPTIONS'
    },
    body: JSON.stringify(obj)
  };
}

exports.handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') return reply(204, {});

  const store = getStore({ name: STORE, consistency: 'strong' });
  let data = null;
  try { data = await store.get(KEY, { type: 'json' }); } catch (e) { data = null; }
  const list = (data && Array.isArray(data.locks)) ? data.locks : [];

  if (event.httpMethod === 'GET') {
    return reply(200, { locks: list.slice(-RETURN), total: list.length });
  }

  if (event.httpMethod === 'POST') {
    let body = {};
    try { body = JSON.parse(event.body || '{}'); } catch (e) { body = {}; }
    const t = clean(body.t);
    if (!t) return reply(400, { error: 'empty' });

    // 同一句话不许连着刷屏
    const tail = list.slice(-3).map(x => x && x.t);
    if (tail.indexOf(t) !== -1) return reply(200, { ok: true, dup: true, total: list.length });

    list.push({ t: t, d: Date.now() });
    while (list.length > MAX_KEEP) list.shift();
    await store.setJSON(KEY, { locks: list });
    return reply(200, { ok: true, total: list.length });
  }

  return reply(405, { error: 'method' });
};
