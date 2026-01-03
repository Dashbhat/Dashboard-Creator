import { z } from 'zod';
import { insertReadingSchema, readings } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  readings: {
    latest: {
      method: 'GET' as const,
      path: '/api/readings/latest',
      responses: {
        200: z.custom<typeof readings.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    list: {
      method: 'GET' as const,
      path: '/api/readings',
      responses: {
        200: z.array(z.custom<typeof readings.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/readings',
      input: insertReadingSchema,
      responses: {
        201: z.custom<typeof readings.$inferSelect>(),
        400: errorSchemas.validation,
      },
    }
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type ReadingInput = z.infer<typeof api.readings.create.input>;
export type ReadingResponse = z.infer<typeof api.readings.latest.responses[200]>;
