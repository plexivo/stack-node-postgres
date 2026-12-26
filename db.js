import pg from 'pg';

// Plexivo gives the connection string and the database's own certificate.
function options() {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not set yet');
  const url = new URL(process.env.DATABASE_URL);
  const ca = process.env.DATABASE_CA_CERT;
  if (ca) for (const key of ['sslmode', 'sslrootcert']) url.searchParams.delete(key);
  return { connectionString: url.toString(), ...(ca ? { ssl: { ca } } : {}), max: 5 };
}

let pool;
let started;
export function ready() {
  started ??= (async () => {
    pool ??= new pg.Pool(options());
    pool.on('error', (error) => console.error('idle connection lost:', error.message));
    await pool.query(`CREATE TABLE IF NOT EXISTS tasks (
      id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY, title text NOT NULL,
      done boolean NOT NULL DEFAULT false, created_at timestamptz NOT NULL DEFAULT now())`);
  })().catch((error) => { started = undefined; throw error; });
  return started;
}

export const list = async () => (await pool.query('SELECT id, title, done FROM tasks ORDER BY done, id DESC LIMIT 100')).rows;
export const add = (title) => pool.query('INSERT INTO tasks (title) VALUES ($1)', [title]);
export const toggle = (id) => pool.query('UPDATE tasks SET done = NOT done WHERE id = $1', [id]);
