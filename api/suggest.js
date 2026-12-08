// Vercel serverless function. Mirrors POST /api/suggest in server.js.
const { suggestReplies } = require('../lib/suggest');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    return res.end(JSON.stringify({ error: 'Use POST.' }));
  }
  try {
    const { chat, tone, language } = req.body || {};
    const result = await suggestReplies({ chat, tone, language });
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify(result));
  } catch (err) {
    res.statusCode = err.status || 500;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: err.message || 'Something went wrong.' }));
  }
};
