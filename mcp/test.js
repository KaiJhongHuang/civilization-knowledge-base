// Self-test without dependencies:  node mcp/test.js
import { readFileSync } from "node:fs";
import { spawn } from "node:child_process";
import assert from "node:assert/strict";
import { buildIndex, handle, search, sourceId } from "./core.js";
import worker from "./worker.js";

const rd = (n) => JSON.parse(readFileSync(new URL("../" + n, import.meta.url), "utf8"));
const catalog = rd("catalog.json");
const ix = buildIndex(catalog, rd("taxonomy.json"));
const call = (name, args) => JSON.parse(handle(ix, { jsonrpc: "2.0", id: 1, method: "tools/call", params: { name, arguments: args } }).result.content[0].text);
const top = (query, o = {}) => search(ix, { query, ...o }).results.map((r) => r.name);

// ids are unique and stable
assert.equal(new Set(catalog.map(sourceId)).size, catalog.length, "duplicate ids");

// protocol
const init = handle(ix, { jsonrpc: "2.0", id: 0, method: "initialize", params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "t", version: "0" } } });
assert.equal(init.result.protocolVersion, "2025-06-18");
assert.equal(handle(ix, { jsonrpc: "2.0", id: 0, method: "initialize", params: { protocolVersion: "1999-01-01" } }).result.protocolVersion, "2025-11-25");
assert.equal(handle(ix, { jsonrpc: "2.0", method: "notifications/initialized" }), null);
assert.equal(handle(ix, { jsonrpc: "2.0", id: 2, method: "nope" }).error.code, -32601);
assert.equal(handle(ix, { jsonrpc: "2.0", id: 2, method: "tools/call", params: { name: "nope" } }).error.code, -32602);
assert.equal(handle(ix, { jsonrpc: "2.0", id: 3, method: "tools/list" }).result.tools.length, 4);
assert.equal(handle(ix, { jsonrpc: "2.0", id: 4, method: "tools/call", params: { name: "get_source", arguments: {} } }).result.isError, true);

// search quality: the expected source is in the first results
const expect = [
  ["消費者物價指數", /主計總處/],
  ["台灣 CPI", /主計總處/],
  ["CVE", /NVD|CVE/],
  ["地震", /地震/],
  ["exchange rate Taiwan", /臺灣銀行|中央銀行|Central Bank/i],
  ["臺灣消費者物價指數年增率", /主計總處|物價/],
  ["RFC", /RFC|IETF/],
  ["實價登錄", /實價登錄/],
  ["備轉容量率", /今日系統供需/],
  ["ISS 國際太空站 位置", /國際太空站|ISS/],
  ["SpaceX 下一次發射", /Launch Library|SpaceX/],
  ["臺灣 地震 規模", /USGS 臺灣範圍地震|地震測報/],
  ["比特幣 價格", /Coinbase|Kraken|CoinGecko|Binance/],
];
// English queries: same check, on English names and publishers
const expectEn = [
  ["US unemployment rate", /Bureau of Labor Statistics|FRED/],
  ["earthquake catalog", /USGS|ISC|EMSC/],
  ["euro exchange rates", /European Central Bank|ECB/],
  ["clinical trials", /ClinicalTrials/],
  ["UK legislation", /legislation\.gov\.uk/],
  ["Kenya census", /Kenya National Bureau of Statistics/],
  ["Brazil central bank interest rate", /Banco Central do Brasil/],
  ["South Korea statistics", /KOSIS|Statistics Korea/],
];
const topEn = (query) => search(ix, { query }).results.map((r) => r.name + " " + r.publisher + " " + r.url);
for (const [q, re] of expectEn) assert.ok(topEn(q).slice(0, 3).some((n) => re.test(n)), "search (en): " + q + " -> " + topEn(q).slice(0, 3).join(" | "));
// result language follows the query unless lang is given; "latin america" is a region, not the United States
assert.equal(search(ix, { query: "earthquake" }).lang, "en");
assert.equal(search(ix, { query: "地震" }).lang, "zh");
assert.equal(search(ix, { query: "earthquake", lang: "zh" }).lang, "zh");
assert.ok(!search(ix, { query: "latin america inflation" }).results.slice(0, 3).every((r) => r.scope === "US"));
// short Latin terms match whole words only ("ISS" must not hit "issues", "AI" must not hit "email")
assert.ok(search(ix, { query: "ISS" }).total < 40, "ISS too broad");
for (const [q, re] of expect) assert.ok(top(q).slice(0, 5).some((n) => re.test(n)), "search: " + q + " -> " + top(q).slice(0, 5).join(" | "));
assert.ok(call("search_sources", { query: "law", scope: "JP", tier: ["S"] }).results.every((r) => r.scope === "JP" && r.tier === "S"));
assert.ok(call("search_sources", { field: "IX.8", limit: 50 }).results.every((r) => r.field.startsWith("IX.8 ")));
assert.equal(call("search_sources", { query: "zzzzqqqq" }).total, 0);
assert.match(call("search_sources", { query: "earthquake", lang: "en" }).results[0].name, /[A-Za-z]/);

const first = call("search_sources", { query: "SEC EDGAR" }).results[0];
const full = call("get_source", { id: first.id });
assert.equal(full.name, first.name);
assert.ok(full.catalog_link.endsWith("#" + first.id) && full.tier_meaning && full.keys);
assert.equal(call("list_fields", {}).length, 12);
assert.ok(call("list_fields", { branch: "v" })[0].fields[0].covers);

// stdio transport end to end
const child = spawn(process.execPath, [new URL("./stdio.js", import.meta.url).pathname], { stdio: ["pipe", "pipe", "inherit"] });
const lines = [];
let buf = "";
child.stdout.on("data", (d) => {
  buf += d;
  let i;
  while ((i = buf.indexOf("\n")) >= 0) {
    lines.push(JSON.parse(buf.slice(0, i)));
    buf = buf.slice(i + 1);
  }
});
child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-11-25", capabilities: {}, clientInfo: { name: "t", version: "0" } } }) + "\n");
child.stdin.write(JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }) + "\n");
child.stdin.write("not json\n");
child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/call", params: { name: "search_sources", arguments: { query: "潮汐", limit: 3 } } }) + "\n");
await new Promise((r) => setTimeout(r, 1500));
child.kill();
assert.equal(lines.length, 3);
assert.equal(lines[0].result.serverInfo.name, "civilization-knowledge-base");
assert.equal(lines[1].error.code, -32700);
assert.ok(JSON.parse(lines[2].result.content[0].text).results.length > 0);

// worker transport, with the network stubbed to local files
const real = globalThis.fetch;
globalThis.fetch = async (u) => new Response(readFileSync(new URL("../" + String(u).split("/").pop(), import.meta.url)));
const post = (body) => worker.fetch(new Request("https://x.test/mcp", { method: "POST", headers: { "Content-Type": "application/json" }, body: typeof body === "string" ? body : JSON.stringify(body) }));
assert.equal((await (await post({ jsonrpc: "2.0", id: 1, method: "tools/list" })).json()).result.tools.length, 4);
assert.equal((await post({ jsonrpc: "2.0", method: "notifications/initialized" })).status, 202);
assert.equal((await post("{")).status, 400);
assert.equal((await worker.fetch(new Request("https://x.test/mcp"))).status, 405);
assert.equal((await worker.fetch(new Request("https://x.test/mcp", { method: "OPTIONS" }))).status, 204);
assert.equal((await worker.fetch(new Request("https://x.test/nope"))).status, 404);
globalThis.fetch = real;

console.log("ok: " + catalog.length + " sources, protocol, search, stdio and worker transports");
