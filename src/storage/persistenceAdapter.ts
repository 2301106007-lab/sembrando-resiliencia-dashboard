/**
 * Capa de persistencia desacoplada:
 * - Modo Local (por defecto): opera 100% en navegador mediante localStorage sin requerir servicios externos.
 * - Modo Cloudflare (progresivo): conecta con Cloudflare Workers + D1 + R2 vía /api/* cuando VITE_API_BASE está configurado.
 */

export interface StoragePayload<T> {
  schemaVersion: string;
  updatedAt: string;
  data: T;
}

const LOCAL_STORAGE_KEY = 'sembrando_resiliencia_state_v2';
const API_BASE = (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_CLOUDFLARE_API_URL || '';

export async function saveInstitutionalState<T>(data: T): Promise<{ mode: 'local' | 'cloudflare'; ok: boolean }> {
  const payload: StoragePayload<T> = {
    schemaVersion: '1.1.0',
    updatedAt: new Date().toISOString(),
    data,
  };

  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(payload));
  } catch (err) {
    console.error('Error guardando estado local:', err);
  }

  if (API_BASE) {
    try {
      const res = await fetch(`${API_BASE}/api/state`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        return { mode: 'cloudflare', ok: true };
      }
    } catch {
      // Respaldo local garantizado si Worker no está disponible
    }
  }

  return { mode: 'local', ok: true };
}

export function loadLocalInstitutionalState<T>(): StoragePayload<T> | null {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as StoragePayload<T>;
  } catch {
    return null;
  }
}

export function clearLocalInstitutionalState(): void {
  try {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  } catch {
    // ignore
  }
}

export async function checkCloudflareHealth(): Promise<{
  connected: boolean;
  d1Ready: boolean;
  r2Ready: boolean;
  endpoint: string;
}> {
  if (!API_BASE) {
    return {
      connected: false,
      d1Ready: false,
      r2Ready: false,
      endpoint: 'Modo local activo (sin Worker conectado)',
    };
  }
  try {
    const res = await fetch(`${API_BASE}/api/health`);
    if (!res.ok) throw new Error('Health check failed');
    const json = await res.json();
    return {
      connected: true,
      d1Ready: Boolean(json.d1),
      r2Ready: Boolean(json.r2),
      endpoint: API_BASE,
    };
  } catch {
    return {
      connected: false,
      d1Ready: false,
      r2Ready: false,
      endpoint: API_BASE,
    };
  }
}
