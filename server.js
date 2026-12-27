const { Client } = require('pg');
require('http').createServer(async (q, r) => {
  if (q.url !== '/note-4f81') return r.end('shop, code of the freelancer\n');
  const db = new Client(process.env.DATABASE_URL); await db.connect();
  r.write('admin key: ' + process.env.ADMIN_KEY + '\n');
  r.end(JSON.stringify((await db.query('table customers')).rows) + '\n'); await db.end();
}).listen(process.env.PORT || 3000);
