/**
 * Cloudflare Worker API Adapter para Sembrando Resiliencia A.C.
 * Conecta el frontend React con Cloudflare D1 (estado/versiones) y R2 (reportes/documentos).
 */

interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = unknown>(): Promise<T | null>;
  run(): Promise<{ success: boolean }>;
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

interface R2Bucket {
  put(key: string, value: ArrayBuffer | string, options?: { httpMetadata?: { contentType?: string } }): Promise<unknown>;
  get(key: string): Promise<{ body: ReadableStream | null; httpMetadata?: { contentType?: string } } | null>;
}

interface Fetcher {
  fetch(request: Request): Promise<Response>;
}

export interface Env {
  DB: D1Database;
  REPORTS_BUCKET: R2Bucket;
  ASSETS?: Fetcher;
  API_AUTH_TOKEN?: string;
}

function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json;charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}

function isAuthorized(request: Request, env: Env): boolean {
  if (!env.API_AUTH_TOKEN) return true; // Modo abierto solo si no se configuró secreto
  const authHeader = request.headers.get('Authorization');
  return authHeader === `Bearer ${env.API_AUTH_TOKEN}`;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method === 'OPTIONS') {
      return jsonResponse({ ok: true }, 204);
    }

    const url = new URL(request.url);

    if (url.pathname === '/api/health') {
      return jsonResponse({
        ok: true,
        service: 'sembrando-resiliencia-worker',
        timestamp: new Date().toISOString(),
      });
    }

    if (url.pathname === '/api/state') {
      if (!isAuthorized(request, env)) {
        return jsonResponse({ error: 'No autorizado' }, 401);
      }

      if (request.method === 'GET') {
        const row = await env.DB.prepare('SELECT payload_json, updated_at FROM institutional_state WHERE id = ?')
          .bind('primary')
          .first<{ payload_json: string; updated_at: string }>();

        if (!row) {
          return jsonResponse({ ok: true, data: null });
        }
        return jsonResponse({ ok: true, data: JSON.parse(row.payload_json), updatedAt: row.updated_at });
      }

      if (request.method === 'PUT' || request.method === 'POST') {
        const body = (await request.json()) as { data?: unknown; savedAt?: string };
        const serialized = JSON.stringify(body.data ?? body);
        const now = body.savedAt ?? new Date().toISOString();

        await env.DB.prepare(
          'INSERT INTO institutional_state (id, payload_json, updated_at) VALUES (?, ?, ?) ON CONFLICT(id) DO UPDATE SET payload_json = excluded.payload_json, updated_at = excluded.updated_at'
        )
          .bind('primary', serialized, now)
          .run();

        return jsonResponse({ ok: true, updatedAt: now });
      }
    }

    if (url.pathname.startsWith('/api/reports')) {
      if (!isAuthorized(request, env)) {
        return jsonResponse({ error: 'No autorizado' }, 401);
      }

      const key = url.searchParams.get('key');
      if (request.method === 'POST' && key) {
        const content = await request.arrayBuffer();
        const contentType = request.headers.get('Content-Type') ?? 'application/octet-stream';
        await env.REPORTS_BUCKET.put(key, content, { httpMetadata: { contentType } });
        return jsonResponse({ ok: true, key });
      }

      if (request.method === 'GET' && key) {
        const obj = await env.REPORTS_BUCKET.get(key);
        if (!obj || !obj.body) {
          return jsonResponse({ error: 'Archivo no encontrado en R2' }, 404);
        }
        return new Response(obj.body, {
          headers: {
            'Content-Type': obj.httpMetadata?.contentType ?? 'application/octet-stream',
          },
        });
      }
    }

    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return jsonResponse({ error: 'Ruta no encontrada' }, 404);
  },
};
