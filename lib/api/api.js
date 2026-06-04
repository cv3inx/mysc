// Tiny API client for the Betabotz endpoint.
//
// Lets plugins call the API without repeating the base URL or the apikey:
//
//   import api from "../../lib/api/api.js";       // or just use the global: `api`
//   const res  = await api.get("/downloader/tiktok", { url });   // -> parsed JSON
//   const buf  = await api.buffer("/tools/ssweb", { url });       // -> Buffer
//   const text = await api.post("/some/endpoint", { a: 1 });      // POST body as JSON
//   const url  = api.url("/downloader/tiktok", { url });          // just build the URL
//
// Base URL and apikey come from config.js (Config.APIs.lann / Config.lann), so
// changing the key in one place updates every call.

import fetch from "node-fetch";

// Resolve config lazily on every call so a key set after import still works.
const baseURL = () => (Config.APIs?.lann || "https://api.betabotz.eu.org").replace(/\/+$/, "");
const apiKey = () => Config.lann || Config.APIKeys?.[Config.APIs?.lann] || "";

/**
 * Build a full API URL from a short path + query params.
 * The apikey is appended automatically unless `params.apikey` is provided
 * (pass `apikey: null` to omit it for endpoints that don't need a key).
 */
function buildUrl(path, params = {}) {
  // allow callers to pass a full URL through untouched
  if (/^https?:\/\//i.test(path)) {
    const u = new URL(path);
    appendParams(u.searchParams, params);
    if (!("apikey" in params) && !u.searchParams.has("apikey") && apiKey())
      u.searchParams.set("apikey", apiKey());
    return u.toString();
  }
  // normalize: "/api/x", "api/x", "x" all resolve under <base>/api
  let p = String(path)
    .replace(/^\/+/, "")
    .replace(/^api\//, "");
  const u = new URL(`${baseURL()}/api/${p}`);
  appendParams(u.searchParams, params);
  if (!("apikey" in params) && apiKey()) u.searchParams.set("apikey", apiKey());
  return u.toString();
}
function appendParams(searchParams, params) {
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined || v === null) continue; // skip nullish (e.g. apikey:null)
    searchParams.set(k, v);
  }
}

// Core request. `parse` is one of "json" | "text" | "buffer" | "raw".
async function request(method, path, params = {}, { parse = "json", body, headers, ...init } = {}) {
  const url = buildUrl(path, params);
  const res = await fetch(url, {
    method,
    headers: {
      ...(body
        ? {
            "Content-Type": "application/json",
          }
        : {}),
      ...headers,
    },
    ...(body
      ? {
          body: typeof body === "string" ? body : JSON.stringify(body),
        }
      : {}),
    ...init,
  });
  switch (parse) {
    case "raw":
      return res;
    case "text":
      return res.text();
    case "buffer":
      return Buffer.from(await res.arrayBuffer());
    case "json":
    default:
      return res.json();
  }
}
export const api = {
  /** GET `<base>/api<path>?<params>&apikey=`, returns parsed JSON. */
  get: (path, params, opts) => request("GET", path, params, opts),
  /**
   * POST to `<base>/api<path>`. By default the params object is sent as the
   * JSON body (and the apikey still goes on the query string). Pass
   * `{ query, body }` in opts to control them separately.
   */
  post: (path, params = {}, opts = {}) =>
    request(
      "POST",
      path,
      opts.query ?? {
        apikey: undefined,
      },
      {
        ...opts,
        body: opts.body ?? params,
      }
    ),
  /** GET, returns a Buffer (for media/binary endpoints). */
  buffer: (path, params, opts) =>
    request("GET", path, params, {
      ...opts,
      parse: "buffer",
    }),
  /** GET, returns raw text. */
  text: (path, params, opts) =>
    request("GET", path, params, {
      ...opts,
      parse: "text",
    }),
  /** GET, returns the raw node-fetch Response (caller decides how to read it). */
  fetch: (path, params, opts) =>
    request("GET", path, params, {
      ...opts,
      parse: "raw",
    }),
  /** Build the full URL (base + /api + path + params + apikey) without sending. */
  url: (path, params) => buildUrl(path, params),
};
export default api;
