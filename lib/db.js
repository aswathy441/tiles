import mysql from 'mysql2/promise';

const str = (n) => `${n} VARCHAR(500) NOT NULL DEFAULT ''`;
const base = 'id VARCHAR(40) PRIMARY KEY, sort BIGINT NOT NULL';
const TABLES = [
  `products (${base}, ${str('name')}, ${str('category')}, ${str('image')}, text TEXT)`,
  `projects (${base}, ${str('title')}, ${str('location')}, ${str('type')}, ${str('image')}, images TEXT, text TEXT, products TEXT)`,
  `gallery (${base}, ${str('src')}, ${str('cat')}, ${str('caption')})`,
  'files (id VARCHAR(40) PRIMARY KEY, type VARCHAR(50) NOT NULL, data MEDIUMBLOB NOT NULL)',
  `blogs (${base}, ${str('title')}, ${str('image')}, text MEDIUMTEXT)`,
  'meta (name VARCHAR(40) PRIMARY KEY)'
];

async function connect() {
  const { MYSQL_HOST, MYSQL_PORT, MYSQL_USER, MYSQL_PASSWORD, MYSQL_DATABASE, MYSQL_SSL } = process.env;
  if (!MYSQL_DATABASE) throw new Error('MYSQL_DATABASE is not set');
  const pool = mysql.createPool({
    host: MYSQL_HOST || 'localhost',
    port: Number(MYSQL_PORT) || 3306,
    user: MYSQL_USER,
    password: MYSQL_PASSWORD,
    database: MYSQL_DATABASE,
    charset: 'utf8mb4',
    connectionLimit: 5,
    ssl: MYSQL_SSL === 'true' ? { minVersion: 'TLSv1.2' } : undefined
  });
  try {
    for (const t of TABLES) await pool.query(`CREATE TABLE IF NOT EXISTS ${t} DEFAULT CHARSET=utf8mb4`);
    for (const c of ['tag', 'intro']) {
      await pool.query(`ALTER TABLE blogs ADD COLUMN ${str(c)}`).catch((e) => {
        if (e.code !== 'ER_DUP_FIELDNAME') throw e;
      });
    }
  } catch (e) {
    await pool.end();
    throw e;
  }
  return pool;
}

export async function query(sql, values) {
  if (!global._mysql) global._mysql = connect().catch((e) => { global._mysql = null; throw e; });
  const [rows] = await (await global._mysql).query(sql, values);
  return rows;
}

export const isAdmin = (r) => {
  const p = process.env.ADMIN_PASSWORD;
  return !!p && p !== 'change-this-password' && r.headers.get('x-admin-password') === p;
};
