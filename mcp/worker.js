// Remote MCP server (Streamable HTTP, stateless) for Cloudflare Workers.
// Endpoint: POST /mcp. No login, read-only. Data is loaded from GitHub Pages and cached.
import { buildIndex, handle, SITE, SERVER_INFO } from "./core.js";

const TTL = 10 * 60 * 1000;
let cache = { at: 0, ix: null };
async function index() {
  if (cache.ix && Date.now() - cache.at < TTL) return cache.ix;
  try {
    const [c, t] = await Promise.all(
      ["catalog.json", "taxonomy.json"].map(async (n) => {
        const r = await fetch(SITE + n);
        if (!r.ok) throw new Error(n + " HTTP " + r.status);
        return r.json();
      }),
    );
    cache = { at: Date.now(), ix: buildIndex(c, t) };
  } catch (e) {
    if (!cache.ix) throw e; // otherwise keep serving the previous copy
  }
  return cache.ix;
}

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version, Authorization",
};
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "Content-Type": "application/json", ...CORS } });

export default {
  async fetch(req) {
    const url = new URL(req.url);
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
    if (url.pathname === "/" && req.method === "GET") {
      return json({ ...SERVER_INFO, mcp_endpoint: url.origin + "/mcp", transport: "streamable-http", site: SITE });
    }
    if (url.pathname !== "/mcp") return json({ error: "Not found" }, 404);
    // Stateless server: no server-to-client stream, no sessions.
    if (req.method !== "POST") return new Response(null, { status: 405, headers: { Allow: "POST, OPTIONS", ...CORS } });
    let m;
    try {
      m = await req.json();
    } catch {
      return json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, 400);
    }
    let ix;
    try {
      ix = await index();
    } catch (e) {
      return json({ jsonrpc: "2.0", id: (m && m.id) ?? null, error: { code: -32603, message: "Catalog unavailable: " + e.message } }, 503);
    }
    if (Array.isArray(m)) {
      const rs = m.map((one) => handle(ix, one)).filter(Boolean);
      return rs.length ? json(rs) : new Response(null, { status: 202, headers: CORS });
    }
    const r = handle(ix, m);
    return r ? json(r) : new Response(null, { status: 202, headers: CORS });
  },
};
