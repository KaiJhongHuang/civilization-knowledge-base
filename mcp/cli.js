#!/usr/bin/env node
// Command-line search over the catalog, for AI sessions that have a shell (and for people).
// Same ranking as the MCP server; prints a few short lines per source instead of JSON.
//
//   node mcp/cli.js "台積電 月營收"            search (default command)
//   node mcp/cli.js search "CPI" --scope US --tier S,A --reach o,g --limit 5
//   node mcp/cli.js "空氣品質" --cloud           only sources a cloud session can fetch now (reach o or g)
//   node mcp/cli.js get s1abcde               one source in full (id from search, or a name)
//   node mcp/cli.js fields [V]                fields and source counts; with a branch, what each covers
//   node mcp/cli.js guide                     how to read the output and fetch the data
//
// Output language follows the query: English unless the query contains Chinese. Force it with --en or --zh.
//
// Reads catalog.json and taxonomy.json next to this repository; if they are missing,
// downloads them from raw.githubusercontent.com (reachable from cloud AI shells).
import { readFile } from "node:fs/promises";
import { buildIndex, search, getSource, listFields } from "./core.js";

const RAW = "https://raw.githubusercontent.com/KaiJhongHuang/civilization-knowledge-base/main/";
const root = new URL("../", import.meta.url);
async function load(name) {
  try {
    return JSON.parse(await readFile(new URL(name, root), "utf8"));
  } catch {}
  const r = await fetch(RAW + name);
  if (!r.ok) throw new Error("Cannot load " + name + ": HTTP " + r.status);
  return r.json();
}

// How a cloud AI session actually gets the data: its shell reaches GitHub only;
// other open URLs go through the web-fetch tool; k and b need a key or a browser.
export function access(x, lang = "zh") {
  const en = lang === "en";
  const gh = (u) => /^https:\/\/(raw\.githubusercontent\.com|github\.com|codeload\.github\.com|gist\.githubusercontent\.com)\//.test(u || "");
  const target = x.sample || x.endpoint || x.url;
  const alt = !x.alt
    ? ""
    : en
      ? `; alternative (${x.alt_kind === "official" ? "official" : "community mirror, check numbers against the original"}) ${x.alt}`
      : `；替代路（${x.alt_kind === "official" ? "官方" : "社群鏡像，數字要對回原始出處"}）${x.alt}`;
  const t = (zh, e) => (en ? e : zh) + alt;
  if (gh(target) || (x.reach === "g" && gh(x.url))) return t("shell 直接 curl（GitHub）", "curl from a shell (GitHub)");
  switch (x.reach) {
    case "o": return t("WebFetch（雲端 shell 連不到這個網域）", "open, no key: fetch the URL directly (a sandboxed cloud shell may need its web-fetch tool)");
    case "g": return t(x.alt ? "GitHub 替代路可用 shell 抓" : "資料在 GitHub，用 shell 抓", x.alt ? "use the GitHub alternative from a shell" : "data is on GitHub: fetch from a shell");
    case "k": return t("需金鑰（雲端拿不到，請使用者提供或改用替代路）", "needs an API key (ask the user for one, or use an alternative)");
    case "b": return t("需瀏覽器（雲端瀏覽器或使用者自己的瀏覽器）", "needs a real browser (JavaScript app, bot protection or geo-restriction)");
    default: return t("未實測，用之前先抓一次確認", "untested: fetch once to confirm before relying on it");
  }
}

const cut = (s, n) => (s && s.length > n ? s.slice(0, n - 1) + "…" : s || "");

function printResults(res, ix, lang) {
  const en = lang === "en";
  const pk = (x, k) => (en && x[k + "_en"]) || x[k];
  if (!res.results.length) {
    console.log(en ? "No results. Try fewer or broader terms, the other language, or browse with: fields" : "沒有結果。試更少或更廣的詞、換中文／英文、或用 fields 瀏覽領域。");
    return;
  }
  console.log(
    en
      ? `${res.total} found, top ${res.results.length} shown (S statutory primary > A official compilation > B professional > C community; the date after ✓ is when it was last test-fetched)`
      : `共 ${res.total} 筆，列前 ${res.results.length} 筆（S 法定一手 > A 官方彙整 > B 專業 > C 社群；✓ 後是實測日期）`
  );
  res.results.forEach((r, i) => {
    const x = ix.byId.get(r.id);
    const v = x.verified ? "✓" + x.verified : en ? "unverified" : "未驗證";
    console.log(`\n${i + 1}. ${pk(x, "name")}｜${pk(x, "publisher")}`);
    console.log(`   ${x.tier}・reach ${x.reach}・${v}・${x.scope}・${r.field}・id ${r.id}`);
    console.log(`   ${en ? "Access: " : "取用："}${access(x, lang)}`);
    const host = (u) => (String(u).match(/^https?:\/\/([^/]+)/) || [])[1];
    const main = x.sample || x.endpoint;
    if (x.sample) console.log(`   ${en ? "Example: " : "範例："}${x.sample}`);
    else if (x.endpoint) console.log(`   ${en ? "Endpoint: " : "端點："}${x.endpoint}`);
    if (!main || host(main) !== host(x.url)) console.log(`   ${en ? "URL: " : "網址："}${x.url}`);
    if (x.note) console.log(`   ${en ? "Note: " : "說明："}${cut(pk(x, "note"), en ? 240 : 140)}`);
  });
  console.log(en ? "\nFull record (response format, keywords, alternatives): node mcp/cli.js get <id>" : "\n要看完整欄位（回傳格式、關鍵詞、替代路）：node mcp/cli.js get <id>");
}

// When the first result needs a key, a browser or is untested, also show the best ones a cloud session can fetch now.
function cloudFallback(res, ix, a) {
  const en = a.lang === "en";
  const ok = (r) => r.reach === "o" || r.reach === "g";
  if (a.reach || !res.results.length || ok(res.results[0])) return;
  const more = search(ix, { ...a, reach: ["o", "g"], limit: 12 });
  // Here term coverage matters more than the country preference: keep the ones matching the most query terms.
  more.results = more.results.map((r, i) => ({ r, i })).sort((p, q) => (q.r.matched_terms || 0) - (p.r.matched_terms || 0) || p.i - q.i).map((o) => o.r);
  const top = res.results[0].matched_terms || 1;
  const need = top >= 2 ? Math.max(2, top - 1) : 1;
  more.results = more.results.filter((r) => (r.matched_terms || 0) >= need).slice(0, 3);
  if (!more.results.length) {
    console.log(en ? "\nThe first result needs a key or a browser, or is untested, and the catalog has no directly fetchable source of the same kind." : "\n第一筆在雲端拿不到（要金鑰、瀏覽器或未實測），目錄裡也沒有雲端直接可取的同類來源。");
    return;
  }
  console.log(en ? "\nThe first result needs a key or a browser, or is untested. Directly fetchable sources of the same kind:" : "\n第一筆在雲端拿不到（要金鑰、瀏覽器或未實測）。雲端直接可取的同類來源：");
  for (const r of more.results) {
    const x = ix.byId.get(r.id);
    console.log(`- ${(en && x.name_en) || x.name}｜${x.tier}・reach ${x.reach}・id ${r.id}｜${x.sample || x.endpoint || x.url}`);
  }
}

function printSource(x, lang) {
  const en = lang === "en";
  const order = ["name", "publisher", "sector", "sub", "scope", "tier", "basis", "importance", "reach", "verified", "url", "endpoint", "sample", "returns", "note", "keys", "alt", "alt_kind", "alt_info", "mcp", "mcp_info", "catalog_link"];
  const IMP = { 核心: "core", 常用: "common", 偏門: "specialised" };
  console.log(`${en ? "Access: " : "取用："}${access(x, lang)}`);
  for (const k of order) {
    let v = (en && x[k + "_en"]) || x[k];
    if (en && k === "sector" && x.field_en) v = x.field_en;
    if (en && k === "importance") v = IMP[v] || v;
    if (v) console.log(`${k}: ${v}`);
  }
}

const GUIDE = `地球文明知識庫：用法

1. 搜尋：node mcp/cli.js "具體的詞"   例："台積電 月營收"、"CPI 美國"、"地震 臺灣"
   - 用具體名詞（指標、資料集、機關、法規），中英文都可；詞少比詞多好。
   - 句子裡寫國名（臺灣、日本、美國）會把該國來源排前面；也可加 --scope TW。
   - 篩選：--cloud（只列雲端直接拿得到的 o、g）  --tier S,A  --reach o,g  --field V.4  --verified  --example  --limit 5  --en
   - 第一筆在雲端拿不到時，結果最後會附上雲端直接可取的同類來源。
2. 看結果：排序已考慮權威度、實測與否、可取用性。優先 S、A，有 ✓ 日期與「範例」的最好用。
   「取用」一行告訴你在雲端 session 怎麼拿：shell（只通 GitHub）、WebFetch、金鑰、瀏覽器。
3. 需要時 get <id> 看完整欄位：returns（回傳格式與欄位）、keys、alt（被擋時的 GitHub 替代路）。
4. 去來源本身抓資料，引用來源而不是這份目錄。即時數字要看資料裡的時間戳：WebFetch 可能回舊快取。
5. 都找不到：換詞、用 fields 看領域、讀 docs/ROUTES.md、docs/BACKLOG.md，再不行才上網搜尋，找到權威來源要補回目錄。

reach：o 直接取用（WebFetch）・g 資料在 GitHub（shell）・k 需金鑰・b 需瀏覽器・? 未測
tier：S 依法負責產生或公告該資料的機關、標準制定者・A 官方或公認權威彙整・B 方法公開的專業機構・C 社群或商業聚合（要追溯一手）`;

const GUIDE_EN = `Civilization Knowledge Base: how to use

1. Search: node mcp/cli.js "a few concrete terms"   e.g. "consumer price index United States", "earthquake catalog Japan", "CVE severity"
   - Use concrete nouns (an indicator, a dataset, an agency, a law). English or Chinese. Fewer terms beat more.
   - A country name in the query ranks that country's sources first; or pass --scope US (ISO 3166-1 alpha-2, EU, Global).
   - Filters: --cloud (only reach o or g)  --tier S,A  --reach o,g  --field V.4  --verified  --example  --limit 5  --zh
   - If the first result cannot be fetched directly, directly fetchable sources of the same kind are listed after the results.
2. Read the results: ranking already weighs authority, whether it was tested, and reachability. Prefer S and A, with a ✓ date and an Example.
   The Access line says how to get the data: directly, from a shell (GitHub), with a key, or in a browser.
3. get <id> shows the full record: returns (response format and fields), keys, alt (a GitHub route when the site blocks automated access).
4. Fetch from the source itself and cite the source, not this catalog. For live numbers, check the timestamp in the data: a fetch tool may return a stale cache.
5. Nothing found: change terms, browse with fields, read docs/ROUTES.md and docs/BACKLOG.md, then search the web; if you find an authoritative source, please open an issue or a pull request to add it.

reach: o open, no key ・ g on GitHub ・ k needs a key ・ b needs a browser ・ ? untested (as seen from a cloud AI environment; your network may differ)
tier: S the body legally responsible for producing or publishing the data, or the standard's author ・ A official or recognised compilation ・ B professional body with a public method ・ C community or commercial aggregator (trace back to a primary source)`;

function parse(argv) {
  const a = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const t = argv[i];
    if (!t.startsWith("--")) a._.push(t);
    else if (["verified", "example", "en", "zh", "cloud"].includes(t.slice(2))) a[t.slice(2)] = true;
    else a[t.slice(2)] = argv[++i];
  }
  return a;
}

const args = parse(process.argv.slice(2));
let cmd = args._[0];
if (!["search", "get", "fields", "guide"].includes(cmd)) cmd = args._.length ? "search" : "guide";
else args._.shift();

// Language: --en / --zh / --lang en|zh; otherwise English unless the query (or, with no query, nothing) contains Chinese.
const text = args._.join(" ");
const lang = args.en || args.lang === "en" ? "en" : args.zh || args.lang === "zh" ? "zh" : text && !/[㐀-鿿]/.test(text) && !/^s[0-9a-z]+$/.test(text) && cmd !== "fields" ? "en" : "zh";

if (cmd === "guide") {
  console.log(lang === "en" ? GUIDE_EN : GUIDE);
} else {
  const [catalog, taxonomy] = await Promise.all([load("catalog.json"), load("taxonomy.json")]);
  const ix = buildIndex(catalog, taxonomy);
  const list = (s) => (s ? String(s).split(",").map((t) => t.trim()).filter(Boolean) : undefined);
  if (cmd === "search") {
    const opts = {
      query: args._.join(" "),
      scope: args.scope,
      field: args.field,
      tier: list(args.tier),
      reach: list(args.reach),
      verified_only: args.verified,
      has_example: args.example,
      lang,
      limit: Number(args.limit) || 8,
    };
    if (args.cloud) opts.reach = ["o", "g"];
    const res = search(ix, opts);
    printResults(res, ix, lang);
    cloudFallback(res, ix, opts);
  } else if (cmd === "get") {
    const q = args._.join(" ");
    const x = /^s[0-9a-z]+$/.test(q) ? getSource(ix, { id: q }) : getSource(ix, { name: q });
    if (!x) console.log(lang === "en" ? "Not found. Run a search first to get an id." : "找不到這筆。先用 search 取得 id。");
    else printSource(x, lang);
  } else if (cmd === "fields") {
    const en = lang === "en";
    for (const b of listFields(ix, { branch: args._[0], lang })) {
      console.log(`${b.id} ${en ? b.en : b.zh}（${b.sources}）`);
      for (const f of b.fields) console.log(`  ${f.id} ${en ? f.en : f.zh}（${f.sources}）${f.covers ? (en ? ": " : "：") + cut(f.covers, en ? 200 : 120) : ""}`);
    }
  }
}
