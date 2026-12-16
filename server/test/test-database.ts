/** The separate test database. No fallback: tests must never reach the development one. */
export function testDatabaseUrl(): string {
  const url = process.env.TEST_DATABASE_URL;
  if (!url) {
    throw new Error('TEST_DATABASE_URL is not set: see .env.example');
  }
  return url;
}
