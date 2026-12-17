import pg from 'pg';

const CONNECTION_TIMEOUT_MS = 2_000;

export function createPool(connectionString: string): pg.Pool {
  return new pg.Pool({ connectionString, connectionTimeoutMillis: CONNECTION_TIMEOUT_MS });
}
