// Civilization Knowledge Base — MCP server core.
// Dependency-free; runs in Node 18+ and in Cloudflare Workers.
// Transport wrappers: stdio.js (local) and worker.js (remote, Streamable HTTP).

export const SERVER_INFO = { name: "civilization-knowledge-base", version: "1.0.0" };
export const PROTOCOL_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
export const SITE = "https://kaijhonghuang.github.io/civilization-knowledge-base/";

const TIER_W = { S: 12, A: 8, B: 4, C: 0, D: -6 };
const REACH_W = { o: 6, g: 5, k: 1, b: 0, "?": 0 };
const REACH = {
  o: "open: fetchable directly, no key",
  g: "github: data lives in a GitHub repository",
  k: "key: needs an API key or login",
  b: "browser: needs a real browser (JavaScript app or bot protection)",
  "?": "untested: reachability not checked yet",
};
const TIER = {
  S: "statutory primary source, or the body that sets the standard",
  A: "official or recognised authoritative compilation",
  B: "professional body or well-documented research project",
  C: "community compilation or commercial aggregator; trace back to the primary source",
};

// Country words in a query act as a scope preference (most entries do not repeat the country in their text).
const COUNTRY = {
  TW: ["臺灣", "taiwan", "中華民國", "我國", "國內"], US: ["美國", "usa", "united states", "america"], JP: ["日本", "japan"], KR: ["韓國", "南韓", "korea"],
  CN: ["中國", "china", "大陸"], HK: ["香港", "hong kong"], GB: ["英國", "uk", "britain", "united kingdom"], DE: ["德國", "germany"], FR: ["法國", "france"],
  EU: ["歐盟", "歐洲", "eu", "europe"], IN: ["印度", "india"], SG: ["新加坡", "singapore"], AU: ["澳洲", "australia"], CA: ["加拿大", "canada"],
  IT: ["義大利", "italy"], ES: ["西班牙", "spain"], NL: ["荷蘭", "netherlands"], BR: ["巴西", "brazil"], MX: ["墨西哥", "mexico"], RU: ["俄羅斯", "russia"],
  ID: ["印尼", "indonesia"], TH: ["泰國", "thailand"], VN: ["越南", "vietnam"], MY: ["馬來西亞", "malaysia"], PH: ["菲律賓", "philippines"], NZ: ["紐西蘭", "new zealand"],
  CH: ["瑞士", "switzerland"], TR: ["土耳其", "turkey"], IL: ["以色列", "israel"], ZA: ["南非", "south africa"], SA: ["沙烏地", "saudi"],
};
const SCOPE_OF = {};
for (const [cc, ws] of Object.entries(COUNTRY)) for (const w of ws) SCOPE_OF[w] = cc;

const nz = (s) => (s || "").toLowerCase().replace(/台/g, "臺");
const isCJK = (s) => /[㐀-鿿]/.test(s);

// Same id as the catalog page uses for its permalinks (catalog.html#<id>).
export function sourceId(x) {
  let n = 5381;
  const s = x.url + "|" + x.name;
  for (let i = 0; i < s.length; i++) n = ((n << 5) + n + s.charCodeAt(i)) >>> 0;
  return "s" + n.toString(36);
}

export function buildIndex(catalog, taxonomy) {
  const subs = {};
  const branches = [];
  for (const b of taxonomy) {
    branches.push({ id: b.id, zh: b.zh, en: b.en, subs: b.subs.map((s) => s.id) });
    for (const s of b.subs) subs[s.id] = { ...s, branch: b.id, count: 0 };
  }
  const byId = new Map();
  const rows = catalog.map((x) => {
    const id = sourceId(x);
    byId.set(id, x);
    if (subs[x.sub]) subs[x.sub].count++;
    const sub = subs[x.sub] || {};
    return {
      x,
      id,
      f: {
        name: nz(x.name + " " + (x.name_en || "")),
        keys: nz((x.keys || "") + " " + (x.keys_en || "")),
        sector: nz(x.sector + " " + (sub.en || "") + " " + x.sub),
        pub: nz(x.publisher + " " + (x.publisher_en || "")),
        rest: nz([x.note, x.note_en, x.basis, x.basis_en, x.returns, x.returns_en, x.url, x.endpoint, x.alt].join(" ")),
      },
    };
  });
  return { rows, byId, subs, branches };
}

const STOP = new Set("the a an of in on for to by and or how many much what which where is are was were do does with from about data 的 與 和 及 或 有 哪些 多少 什麼 資料 查詢".split(" "));

function terms(q) {
  let s = " " + nz(q) + " ";
  const scopes = new Set();
  const words = [];
  for (const [w, cc] of Object.entries(SCOPE_OF)) {
    const cjk = isCJK(w);
    const re = cjk ? null : new RegExp("[^a-z]" + w.replace(/ /g, "\\s+") + "[^a-z]");
    if (cjk ? s.includes(w) : re.test(s)) {
      scopes.add(cc);
      words.push(w);
      s = cjk ? s.split(w).join(" ") : s.replace(re, " ");
    }
  }
  const ws = s.split(/[\s,，、;；:：()（）「」"'?？!！。.\/]+/).filter((w) => w && !(w.length < 2 && !isCJK(w)) && !STOP.has(w));
  return { ws, scopes, words };
}

// How well one term matches one field: 1 = substring hit; for longer CJK terms, the share of
// character bigrams found (so "臺灣消費者物價指數" still finds "消費者物價指數").
// Short Latin terms (AI, ISS, BMI, CPI ...) must match a whole word, or they hit "imaging", "issues", "submitted".
const reCache = new Map();
function has(field, w) {
  if (isCJK(w) || w.length > 4) return field.includes(w);
  let re = reCache.get(w);
  if (!re) reCache.set(w, (re = new RegExp("(^|[^a-z0-9])" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "([^a-z0-9]|$)")));
  return re.test(field);
}

function hit(field, w) {
  if (has(field, w)) return 1;
  if (isCJK(w) && w.length >= 4) {
    let n = 0;
    for (let i = 0; i < w.length - 1; i++) if (field.includes(w.slice(i, i + 2))) n++;
    const r = n / (w.length - 1);
    return r >= 0.6 ? r * 0.6 : 0;
  }
  return 0;
}

export function search(ix, a = {}) {
  const { ws, scopes, words } = a.query ? terms(a.query) : { ws: [], scopes: new Set(), words: [] };
  // Rare terms count more than common ones.
  const N = ix.rows.length;
  const idf = ws.map((w) => {
    let df = 0;
    for (const r of ix.rows) if (has(r.f.name, w) || has(r.f.keys, w) || has(r.f.sector, w) || has(r.f.pub, w) || has(r.f.rest, w)) df++;
    return Math.log(1 + N / (1 + df));
  });
  const limit = Math.min(Math.max(a.limit || 10, 1), 50);
  const tiers = a.tier ? new Set([].concat(a.tier).map((t) => String(t).toUpperCase())) : null;
  const reach = a.reach ? new Set([].concat(a.reach)) : null;
  const field = a.field ? String(a.field).toUpperCase() : null;
  const scope = a.scope ? String(a.scope).toLowerCase() : null;
  const out = [];
  for (const r of ix.rows) {
    const x = r.x;
    if (tiers && !tiers.has(x.tier)) continue;
    if (reach && !reach.has(x.reach)) continue;
    if (field && !(x.sub === field || x.sub.startsWith(field + "."))) continue;
    if (scope && String(x.scope).toLowerCase() !== scope) continue;
    if (a.verified_only && !x.verified) continue;
    if (a.has_example && !x.sample) continue;
    let s = 0;
    let matched = 0;
    for (let i = 0; i < ws.length; i++) {
      const w = ws[i];
      const t = 100 * hit(r.f.name, w) + 40 * hit(r.f.keys, w) + 20 * hit(r.f.sector, w) + 15 * hit(r.f.pub, w) + 8 * hit(r.f.rest, w);
      if (t > 0) matched++;
      s += t * idf[i] * idf[i]; // squared: a rare, specific term outweighs a generic one like "price" or "index"
    }
    // A global source named after the country (e.g. "USGS 臺灣範圍地震") counts as in scope too.
    const inScope = scopes.has(x.scope) || words.some((w) => r.f.name.includes(w));
    if (scopes.size) {
      if (inScope) {
        matched++;
        s += 120;
      } else if (!ws.length) continue;
    }
    if (ws.length && matched - (inScope ? 1 : 0) === 0) continue;
    const q = (TIER_W[x.tier] || 0) + (x.verified ? 6 : 0) + (REACH_W[x.reach] || 0) + (x.importance === "核心" ? 8 : x.importance === "常用" ? 3 : 0) + (x.sample ? 4 : 0);
    out.push({ r, matched, score: s + q, inScope: inScope || x.scope === "Global" ? (inScope ? 2 : 1) : 0 });
  }
  // A country named in the query puts that country's sources first, then global ones.
  out.sort((p, q) => (scopes.size ? q.inScope - p.inScope : 0) || q.matched - p.matched || q.score - p.score);
  return {
    total: out.length,
    terms: ws.length + (scopes.size ? 1 : 0),
    results: out.slice(0, limit).map((o) => brief(ix, o.r, a.lang, ws.length ? o.matched : undefined)),
  };
}

const pick = (x, k, lang) => (lang === "en" && x[k + "_en"]) || x[k];

function brief(ix, r, lang, matched) {
  const x = r.x;
  const sub = ix.subs[x.sub] || {};
  const o = {
    id: r.id,
    name: pick(x, "name", lang),
    publisher: pick(x, "publisher", lang),
    field: x.sub + " " + (lang === "en" ? sub.en : sub.zh),
    scope: x.scope,
    tier: x.tier,
    reach: x.reach,
    verified: x.verified || null,
    url: x.url,
  };
  if (x.endpoint) o.endpoint = x.endpoint;
  if (x.sample) o.example = x.sample;
  o.note = pick(x, "note", lang);
  if (matched !== undefined) o.matched_terms = matched;
  return o;
}

export function getSource(ix, a = {}) {
  let x = a.id ? ix.byId.get(a.id) : null;
  if (!x && a.name) {
    const n = nz(a.name);
    const c = ix.rows.filter((r) => r.f.name.includes(n));
    c.sort((p, q) => p.x.name.length - q.x.name.length);
    x = c[0] && c[0].x;
  }
  if (!x) return null;
  const sub = ix.subs[x.sub] || {};
  return {
    id: sourceId(x),
    ...x,
    field_en: sub.en,
    tier_meaning: TIER[x.tier],
    reach_meaning: REACH[x.reach],
    catalog_link: SITE + "catalog.html#" + sourceId(x),
  };
}

export function listFields(ix, a = {}) {
  const want = a.branch ? String(a.branch).toUpperCase() : null;
  return ix.branches
    .filter((b) => !want || b.id === want)
    .map((b) => ({
      id: b.id,
      zh: b.zh,
      en: b.en,
      sources: b.subs.reduce((n, id) => n + ix.subs[id].count, 0),
      fields: b.subs.map((id) => {
        const s = ix.subs[id];
        const f = { id, zh: s.zh, en: s.en, sources: s.count };
        if (want) f.covers = a.lang === "en" ? s.covers_en : s.covers;
        return f;
      }),
    }));
}

const GUIDE = `Civilization Knowledge Base: a rated directory of where authoritative public knowledge lives. It tells you WHICH source to use and HOW reachable it is; it does not hold the data itself.

How to use
1. search_sources with a few concrete terms (indicator, dataset, agency, law, standard). Chinese or English both work. Narrow with field (e.g. "V" or "V.9"), scope (ISO 3166-1 alpha-2 such as TW, US, JP; "EU"; "Global"), tier, reach.
2. Prefer tier S, then A. Prefer entries with verified set and an example URL.
3. get_source for the full record: endpoint, example URL and what it returns, access notes, GitHub alternative (alt), official MCP server (mcp) if any.
4. Fetch from the source itself and cite the source, not this catalog. An entry with verified = null has never been test-fetched: its URL may be stale, so check before relying on it.

Tier: S = ${TIER.S}. A = ${TIER.A}. B = ${TIER.B}. C = ${TIER.C}.
Reach: o = ${REACH.o}. g = ${REACH.g}. k = ${REACH.k}. b = ${REACH.b}. ? = ${REACH["?"]}.
Importance (in get_source): 核心 = core source of its field, 常用 = common, 偏門 = specialised.
Browse: ${SITE}catalog.html   Data and licence (CC BY 4.0): https://github.com/KaiJhongHuang/civilization-knowledge-base`;

const RO = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
export const TOOLS = [
  {
    name: "search_sources",
    title: "Search sources",
    description:
      "Find authoritative public data/knowledge sources (government statistics, laws, standards, science, finance, health, arts, history, software, security ...) in the Civilization Knowledge Base. Returns ranked entries with authority tier (S/A/B/C), reachability, URL and API endpoint. Use before searching the web when you need to know where official or primary data on a topic can be fetched. Query in Chinese or English.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "A few concrete terms, e.g. \"消費者物價指數\", \"CVE severity\", \"earthquake catalog Japan\". Omit to list by filters only." },
        field: { type: "string", description: "Branch (I to XII) or field id (e.g. V.9). See list_fields." },
        scope: { type: "string", description: "ISO 3166-1 alpha-2 country code (TW, US, JP ...), EU, or Global." },
        tier: { type: "array", items: { type: "string", enum: ["S", "A", "B", "C"] }, description: "Keep only these authority tiers." },
        reach: { type: "array", items: { type: "string", enum: ["o", "g", "k", "b", "?"] }, description: "o open, g GitHub, k needs key, b needs browser, ? untested." },
        verified_only: { type: "boolean", description: "Only entries that have been test-fetched." },
        has_example: { type: "boolean", description: "Only entries with a tested example URL." },
        lang: { type: "string", enum: ["zh", "en"], description: "Language of names and notes in the result. Default zh." },
        limit: { type: "integer", minimum: 1, maximum: 50, description: "Default 10." },
      },
    },
    annotations: RO,
  },
  {
    name: "get_source",
    title: "Get one source",
    description: "Full record of one source: endpoint, tested example URL and what it returns, access notes, lookup keywords, GitHub alternative, official MCP server. Pass the id from search_sources, or a name.",
    inputSchema: {
      type: "object",
      properties: { id: { type: "string", description: "Id from search_sources, e.g. s1abcde." }, name: { type: "string", description: "Name or part of it, if no id." } },
    },
    annotations: RO,
  },
  {
    name: "list_fields",
    title: "List fields",
    description: "The taxonomy: 12 branches and their fields with source counts. Pass branch (I to XII) to also get what each field covers.",
    inputSchema: {
      type: "object",
      properties: { branch: { type: "string", description: "I to XII." }, lang: { type: "string", enum: ["zh", "en"] } },
    },
    annotations: RO,
  },
  {
    name: "get_guide",
    title: "How to use this catalog",
    description: "Short guide: what the tiers and reach codes mean and the verify-before-use workflow. Read once before first use.",
    inputSchema: { type: "object", properties: {} },
    annotations: RO,
  },
];

function callTool(ix, name, args) {
  switch (name) {
    case "search_sources": {
      const r = search(ix, args);
      if (!r.results.length) r.hint = "No match. Try fewer or broader terms, the other language, or list_fields to browse.";
      return r;
    }
    case "get_source": {
      if (!args.id && !args.name) throw new Error("Pass id or name.");
      const r = getSource(ix, args);
      if (!r) throw new Error("No such source. Use search_sources to find the id.");
      return r;
    }
    case "list_fields":
      return listFields(ix, args);
    case "get_guide":
      return GUIDE;
    default:
      return undefined;
  }
}

const err = (id, code, message) => ({ jsonrpc: "2.0", id: id ?? null, error: { code, message } });

// Handle one JSON-RPC message. Returns the response object, or null for notifications.
export function handle(ix, m) {
  if (!m || m.jsonrpc !== "2.0" || typeof m.method !== "string") {
    return m && m.method === undefined && (m.result !== undefined || m.error !== undefined) ? null : err(m && m.id, -32600, "Invalid Request");
  }
  if (m.id === undefined) return null; // notification
  const ok = (result) => ({ jsonrpc: "2.0", id: m.id, result });
  const p = m.params || {};
  switch (m.method) {
    case "initialize":
      return ok({
        protocolVersion: PROTOCOL_VERSIONS.includes(p.protocolVersion) ? p.protocolVersion : PROTOCOL_VERSIONS[0],
        capabilities: { tools: {} },
        serverInfo: { ...SERVER_INFO, title: "Civilization Knowledge Base" },
        instructions: "Rated directory of authoritative public knowledge sources. Call search_sources to find where data lives, get_source for how to fetch it, then fetch from the source itself. Entries with verified = null are untested.",
      });
    case "ping":
      return ok({});
    case "tools/list":
      return ok({ tools: TOOLS });
    case "tools/call": {
      if (!TOOLS.some((t) => t.name === p.name)) return err(m.id, -32602, "Unknown tool: " + p.name);
      try {
        const r = callTool(ix, p.name, p.arguments || {});
        return ok({ content: [{ type: "text", text: typeof r === "string" ? r : JSON.stringify(r) }] });
      } catch (e) {
        return ok({ content: [{ type: "text", text: String(e.message || e) }], isError: true });
      }
    }
    default:
      return err(m.id, -32601, "Method not found: " + m.method);
  }
}
