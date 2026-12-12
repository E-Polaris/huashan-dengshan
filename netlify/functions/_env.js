/* 临时诊断函数:看看函数运行时里有没有 Blobs 的上下文变量,只回键名不回值。 */
exports.handler = async () => {
  const keys = Object.keys(process.env)
    .filter(k => /NETLIFY|BLOBS|SITE|AWS_|LAMBDA/i.test(k))
    .sort();
  return {
    statusCode: 200,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
    body: JSON.stringify({ keys, node: process.version }, null, 2)
  };
};
