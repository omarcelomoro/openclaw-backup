type QueryValue = string | number | boolean | null | undefined;

export type SupabaseRestResult<T> =
  | { ok: true; data: T; status: number }
  | { ok: false; error: string; status: number; details?: unknown };

type SupabaseConfig = {
  url: string;
  key: string;
};

export type SupabaseConfigStatus = {
  configured: boolean;
  hasUrl: boolean;
  hasServiceRoleKey: boolean;
  hasAnonKey: boolean;
  usingServiceRoleKey: boolean;
};

export function getSupabaseConfigStatus(): SupabaseConfigStatus {
  const hasUrl = Boolean(process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL);
  const hasServiceRoleKey = Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);
  const hasAnonKey = Boolean(process.env.SUPABASE_ANON_KEY);

  return {
    configured: hasUrl && (hasServiceRoleKey || hasAnonKey),
    hasUrl,
    hasServiceRoleKey,
    hasAnonKey,
    usingServiceRoleKey: hasServiceRoleKey,
  };
}

function getSupabaseConfig(): SupabaseConfig | null {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;

  if (!url || !key) return null;
  return { url: url.replace(/\/$/, ""), key };
}

function encodeFilter(value: QueryValue): string {
  if (value === null) return "is.null";
  return `eq.${encodeURIComponent(String(value))}`;
}

function buildQuery(params?: Record<string, QueryValue>): string {
  const search = new URLSearchParams();

  for (const [key, value] of Object.entries(params || {})) {
    if (value === undefined) continue;
    search.set(key, encodeFilter(value));
  }

  return search.toString();
}

async function requestSupabase<T>(
  table: string,
  init: RequestInit & { query?: Record<string, QueryValue> } = {}
): Promise<SupabaseRestResult<T>> {
  const config = getSupabaseConfig();
  if (!config) {
    return {
      ok: false,
      status: 503,
      error: "Supabase is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.",
    };
  }

  const query = buildQuery(init.query);
  const url = `${config.url}/rest/v1/${table}${query ? `?${query}` : ""}`;

  let response: Response;
  let payload: unknown = null;

  try {
    response = await fetch(url, {
      ...init,
      headers: {
        apikey: config.key,
        authorization: `Bearer ${config.key}`,
        "content-type": "application/json",
        prefer: "return=representation",
        ...(init.headers || {}),
      },
    });

    const text = await response.text();
    payload = text ? JSON.parse(text) : null;
  } catch (error) {
    return {
      ok: false,
      status: 503,
      error: error instanceof Error ? error.message : "Supabase request failed",
    };
  }

  if (!response.ok) {
    return {
      ok: false,
      status: response.status,
      error:
        typeof payload === "object" && payload && "message" in payload
          ? String(payload.message)
          : response.statusText,
      details: payload,
    };
  }

  return { ok: true, status: response.status, data: payload as T };
}

export async function listSupabaseRows<T>(
  table: string,
  query?: Record<string, QueryValue>
): Promise<SupabaseRestResult<T[]>> {
  return requestSupabase<T[]>(table, { method: "GET", query });
}

export async function createSupabaseRow<T>(
  table: string,
  body: Record<string, unknown>
): Promise<SupabaseRestResult<T[]>> {
  return requestSupabase<T[]>(table, { method: "POST", body: JSON.stringify(body) });
}

export async function updateSupabaseRow<T>(
  table: string,
  id: string,
  body: Record<string, unknown>
): Promise<SupabaseRestResult<T[]>> {
  return requestSupabase<T[]>(table, {
    method: "PATCH",
    query: { id },
    body: JSON.stringify(body),
  });
}

export async function deleteSupabaseRow<T>(
  table: string,
  id: string
): Promise<SupabaseRestResult<T[]>> {
  return requestSupabase<T[]>(table, { method: "DELETE", query: { id } });
}
