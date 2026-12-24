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
export function access(x) {
  const gh = (u) => /^https:\/\/(raw\.githubusercontent\.com|github\.com|codeload\.github\.com|gist\.githubusercontent\.com)\//.test(u || "");
  const target = x.sample || x.endpoint || x.url;
  const alt = x.alt ? `；替代路（${x.alt_kind === "official" ? "官方" : "社群鏡像，數字要對回原始出處"}）${x.alt}` : "";
  if (gh(target) || (x.reach === "g" && gh(x.url))) return "shell 直接 curl（GitHub）" + alt;
  switch (x.reach) {
    case "o": return "WebFetch（雲端 shell 連不到這個網域）" + alt;
    case "g": return (x.alt ? "GitHub 替代路可用 shell 抓" : "資料在 GitHub，用 shell 抓") + alt;
    case "k": return "需金鑰（雲端拿不到，請使用者提供或改用替代路）" + alt;
    case "b": return "需瀏覽器（雲端瀏覽器或使用者自己的瀏覽器）" + alt;
    default: return "未實測，用之前先抓一次確認" + alt;
  }
}

const cut = (s, n) => (s && s.length > n ? s.slice(0, n - 1) + "…" : s || "");

function printResults(res, ix) {
  if (!res.results.length) {
    console.log("沒有結果。試更少或更廣的詞、換中文／英文、或用 fields 瀏覽領域。");
    return;
  }
  console.log(`共 ${res.total} 筆，列前 ${res.results.length} 筆（S 法定一手 > A 官方彙整 > B 專業 > C 社群；✓ 後是實測日期）`);
  res.results.forEach((r, i) => {
    const x = ix.byId.get(r.id);
    const v = x.verified ? "✓" + x.verified : "未驗證";
    console.log(`\n${i + 1}. ${x.name}｜${x.publisher}`);
    console.log(`   ${x.tier}・reach ${x.reach}・${v}・${x.scope}・${r.field}・id ${r.id}`);
    console.log(`   取用：${access(x)}`);
    const host = (u) => (String(u).match(/^https?:\/\/([^/]+)/) || [])[1];
    const main = x.sample || x.endpoint;
    if (x.sample) console.log(`   範例：${x.sample}`);
    else if (x.endpoint) console.log(`   端點：${x.endpoint}`);
    if (!main || host(main) !== host(x.url)) console.log(`   網址：${x.url}`);
    if (x.note) console.log(`   說明：${cut(x.note, 140)}`);
  });
  console.log("\n要看完整欄位（回傳格式、關鍵詞、替代路）：node mcp/cli.js get <id>");
}

// When the first result needs a key, a browser or is untested, also show the best ones a cloud session can fetch now.
function cloudFallback(res, ix, a) {
  const ok = (r) => r.reach === "o" || r.reach === "g";
  if (a.reach || !res.results.length || ok(res.results[0])) return;
  const more = search(ix, { ...a, reach: ["o", "g"], limit: 12 });
  // Here term coverage matters more than the country preference: keep the ones matching the most query terms.
  more.results = more.results.map((r, i) => ({ r, i })).sort((p, q) => (q.r.matched_terms || 0) - (p.r.matched_terms || 0) || p.i - q.i).map((o) => o.r);
  const top = res.results[0].matched_terms || 1;
  const need = top >= 2 ? Math.max(2, top - 1) : 1;
  more.results = more.results.filter((r) => (r.matched_terms || 0) >= need).slice(0, 3);
  if (!more.results.length) {
    console.log("\n第一筆在雲端拿不到（要金鑰、瀏覽器或未實測），目錄裡也沒有雲端直接可取的同類來源。");
    return;
  }
  console.log("\n第一筆在雲端拿不到（要金鑰、瀏覽器或未實測）。雲端直接可取的同類來源：");
  for (const r of more.results) {
    const x = ix.byId.get(r.id);
    console.log(`- ${x.name}｜${x.tier}・reach ${x.reach}・id ${r.id}｜${x.sample || x.endpoint || x.url}`);
  }
}

function printSource(x) {
  const order = ["name", "publisher", "sector", "sub", "scope", "tier", "basis", "importance", "reach", "verified", "url", "endpoint", "sample", "returns", "note", "keys", "alt", "alt_kind", "alt_info", "mcp", "mcp_info", "catalog_link"];
  console.log(`取用：${access(x)}`);
  for (const k of order) if (x[k]) console.log(`${k}: ${x[k]}`);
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

function parse(argv) {
  const a = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const t = argv[i];
    if (!t.startsWith("--")) a._.push(t);
    else if (["verified", "example", "en", "cloud"].includes(t.slice(2))) a[t.slice(2)] = true;
    else a[t.slice(2)] = argv[++i];
  }
  return a;
}

const args = parse(process.argv.slice(2));
let cmd = args._[0];
if (!["search", "get", "fields", "guide"].includes(cmd)) cmd = args._.length ? "search" : "guide";
else args._.shift();

if (cmd === "guide") {
  console.log(GUIDE);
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
      lang: args.en ? "en" : "zh",
      limit: Number(args.limit) || 8,
    };
    if (args.cloud) opts.reach = ["o", "g"];
    const res = search(ix, opts);
    printResults(res, ix);
    cloudFallback(res, ix, opts);
  } else if (cmd === "get") {
    const q = args._.join(" ");
    const x = /^s[0-9a-z]+$/.test(q) ? getSource(ix, { id: q }) : getSource(ix, { name: q });
    if (!x) console.log("找不到這筆。先用 search 取得 id。");
    else printSource(x);
  } else if (cmd === "fields") {
    for (const b of listFields(ix, { branch: args._[0] })) {
      console.log(`${b.id} ${b.zh}（${b.sources}）`);
      for (const f of b.fields) console.log(`  ${f.id} ${f.zh}（${f.sources}）${f.covers ? "：" + cut(f.covers, 120) : ""}`);
    }
  }
}
