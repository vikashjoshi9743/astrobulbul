import mysql, { type Pool, type PoolOptions, type ResultSetHeader, type RowDataPacket } from 'mysql2/promise';

/**
 * Exact verified TiDB Cloud schema types for database `astro_aaradhya`.
 * Do NOT alter column names without confirming live DB migrations.
 */
export interface FestivalOfferRow extends RowDataPacket {
  id: number;
  festival_name_en: string;
  festival_name_hi: string | null;
  title_en: string | null;
  title_hi: string | null;
  subtitle_en: string | null;
  subtitle_hi: string | null;
  image_url: string | null;
  start_date: string | Date;
  end_date: string | Date;
  placements: string | string[] | null;
  priority: number;
  is_published: number;
  created_at: string | Date;
  updated_at: string | Date;
}

export interface AdminUserRow extends RowDataPacket {
  id: number;
  email: string;
  password_hash: string;
  is_active: number;
  created_at: string | Date;
  updated_at: string | Date;
}

export type DbQueryResult = ResultSetHeader;

declare global {
  // Reuse the connection pool across warm Vercel Serverless invocations.
  // eslint-disable-next-line no-var
  var __astroAaradhyaDbPool: Pool | undefined;
}

function parseSslOption(): PoolOptions['ssl'] {
  const raw = (process.env.DB_SSL ?? 'true').trim().toLowerCase();
  if (raw === 'false' || raw === '0' || raw === 'no') {
    return undefined;
  }
  // TiDB Cloud Starter requires TLS 1.2+ with valid certificate verification.
  return {
    minVersion: 'TLSv1.2',
    rejectUnauthorized: true,
  };
}

function getPoolConfig(): PoolOptions {
  const host = process.env.DB_HOST?.trim();
  const user = process.env.DB_USER?.trim();
  const password = process.env.DB_PASSWORD;
  const database = process.env.DB_NAME?.trim() || 'astro_aaradhya';
  const port = Number.parseInt(process.env.DB_PORT?.trim() || '4000', 10);

  if (!host || !user || password === undefined || password === '') {
    throw new Error(
      'Database environment variables are incomplete (required: DB_HOST, DB_USER, DB_PASSWORD, DB_NAME).'
    );
  }

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('DB_PORT must be a valid TCP port number.');
  }

  return {
    host,
    port,
    user,
    password,
    database,
    ssl: parseSslOption(),
    waitForConnections: true,
    connectionLimit: 5,
    maxIdle: 2,
    idleTimeout: 30000,
    queueLimit: 0,
    connectTimeout: 10000,
    enableKeepAlive: true,
    // Return DATE columns as 'YYYY-MM-DD' strings to avoid timezone shift bugs.
    dateStrings: ['DATE'],
    charset: 'utf8mb4',
  };
}

/**
 * Returns a singleton mysql2/promise pool configured for TiDB Cloud Starter.
 */
export function getDbPool(): Pool {
  if (!globalThis.__astroAaradhyaDbPool) {
    globalThis.__astroAaradhyaDbPool = mysql.createPool(getPoolConfig());
  }
  return globalThis.__astroAaradhyaDbPool;
}

export type DbParamValue = string | number | boolean | null | Date | Buffer;

/**
 * Runs a strictly parameterized SELECT/read query.
 */
export async function queryRows<T extends RowDataPacket[]>(
  sql: string,
  params: readonly DbParamValue[] = []
): Promise<T> {
  const pool = getDbPool();
  const [rows] = await pool.execute<T>(sql, params as DbParamValue[]);
  return rows;
}

/**
 * Runs a strictly parameterized INSERT/UPDATE/DELETE query.
 */
export async function executeStatement(
  sql: string,
  params: readonly DbParamValue[] = []
): Promise<ResultSetHeader> {
  const pool = getDbPool();
  const [result] = await pool.execute<ResultSetHeader>(sql, params as DbParamValue[]);
  return result;
}

/**
 * Lightweight connectivity check useful for Phase 2 health endpoints.
 */
export async function pingDatabase(): Promise<boolean> {
  const rows = await queryRows<RowDataPacket[]>('SELECT 1 AS ok');
  return rows.length > 0 && Number(rows[0].ok) === 1;
}
