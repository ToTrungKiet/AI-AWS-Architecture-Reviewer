// Simple mock API server for local development — no external deps
const http = require('http');
const url = require('url');

const port = process.env.PORT || 3000;

const sampleReviews = [
  { id: 1, title: 'Review A', status: 'COMPLETE', summary: 'Found infra drift in S3 bucket policy.' },
  { id: 2, title: 'Review B', status: 'IN_PROGRESS', summary: 'VPC flow logs missing.' },
  { id: 3, title: 'Review C', status: 'COMPLETE', summary: 'IAM roles over-permissive.' },
];

const sendJSON = (res, status = 200, data = {}) => {
  const payload = JSON.stringify({ success: true, data });
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  });
  res.end(payload);
};

const server = http.createServer((req, res) => {
  const parsed = url.parse(req.url, true);
  const path = parsed.pathname || '/';

  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    });
    return res.end();
  }

  if (path === '/api/reviews' && req.method === 'GET') {
    return sendJSON(res, 200, sampleReviews);
  }

  // Generic mock responder for other API endpoints
  if (path.startsWith('/api/')) {
    // return a simple paginated response placeholder
    return sendJSON(res, 200, { message: 'Mock API response', path, query: parsed.query });
  }

  // Non-API: simple 404
  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not found');
});

server.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Mock API server listening on http://localhost:${port}`);
});
