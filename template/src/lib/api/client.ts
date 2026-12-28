import { API_BASE_URL } from "./config";

/**
 * The HTTP client every feature's `models/` calls.
 *
 * It knows the envelope, the headers and the query string, and nothing about
 * any domain. An `Authorization` header belongs here too.
 */

/** What every endpoint answers with. */
export interface ApiEnvelope<Data> {
  data?: Data;
  message?: string;
  /** Validation messages keyed by field, sent with a 422. */
  errors?: Record<string, string[]>;
}

/** A page of rows inside `data`, in the shape Laravel's paginator has. */
export interface Paginator<Row> {
  data: Row[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export interface RequestOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  /** Sent as JSON, or as multipart when it is a `FormData`. */
  body?: unknown;
  /** Empty and undefined values are left out. */
  query?: Record<string, string | number | undefined>;
  signal?: AbortSignal;
}

export class ApiError extends Error {
  constructor(
    /** 0 when no answer arrived at all. */
    readonly status: number,
    /** The backend's own words, if it sent any. */
    readonly detail: string | null = null,
    readonly errors?: Record<string, string[]>,
  ) {
    super(detail ?? `Request failed (${status})`);
    this.name = "ApiError";
  }
}

/**
 * --------------------------------------------------
 *  Functions
 * --------------------------------------------------
 */

const buildQuery = (query: RequestOptions["query"] = {}): string => {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== "") params.set(key, String(value));
  }
  const text = params.toString();
  return text && `?${text}`;
};

const readEnvelope = async <Data>(response: Response): Promise<ApiEnvelope<Data>> => {
  const text = await response.text();
  if (!text) return {};
  try {
    return JSON.parse(text) as ApiEnvelope<Data>;
  } catch {
    // An HTML error page from a proxy is a failure, even with status 200.
    throw new ApiError(response.status);
  }
};

/** Calls an endpoint and returns the `data` of its envelope. Throws `ApiError`. */
export async function apiRequest<Data>(path: string, options: RequestOptions = {}): Promise<Data> {
  const { method = "GET", body, query, signal } = options;
  const isForm = body instanceof FormData;

  const headers: Record<string, string> = { Accept: "application/json" };
  if (body !== undefined && !isForm) headers["Content-Type"] = "application/json";
  // Validation messages should come back in the language on screen.
  if (typeof document !== "undefined") headers["Accept-Language"] = document.documentElement.lang;

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}/${path}${buildQuery(query)}`, {
      method,
      headers,
      body: isForm ? body : JSON.stringify(body),
      signal,
    });
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new ApiError(0);
  }

  const envelope = await readEnvelope<Data>(response);
  if (!response.ok) throw new ApiError(response.status, envelope.message ?? null, envelope.errors);
  return envelope.data as Data;
}
