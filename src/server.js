const http = require('node:http');
const { answer } = require('./answer');

function createServer() {
  return http.createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    res.setHeader('content-type', 'application/json');

    if (url.pathname === '/health') {
      res.end(JSON.stringify({ status: 'ok' }));
      return;
    }
    if (url.pathname === '/answer') {
      const result = answer(url.searchParams.get('q'));
      res.statusCode = result.ok ? 200 : 400;
      res.end(JSON.stringify(result));
      return;
    }
    res.statusCode = 404;
    res.end(JSON.stringify({ error: 'not found' }));
  });
}

if (require.main === module) {
  const port = process.env.PORT || 3000;
  createServer().listen(port, () => console.log(`listening on ${port}`));
}

module.exports = { createServer };
