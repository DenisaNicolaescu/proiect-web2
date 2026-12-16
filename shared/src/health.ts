export type HealthUp = { status: 'ok'; db: 'ok' };
export type HealthDown = { status: 'error'; db: 'down' };

/** Response schemas of GET /health (C-001), by status code. */
export const healthResponseSchema = {
  200: {
    type: 'object',
    required: ['status', 'db'],
    additionalProperties: false,
    properties: { status: { const: 'ok' }, db: { const: 'ok' } },
  },
  503: {
    type: 'object',
    required: ['status', 'db'],
    additionalProperties: false,
    properties: { status: { const: 'error' }, db: { const: 'down' } },
  },
} as const;
