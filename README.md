# 地球文明知識庫 Civilization Knowledge Base

繁體中文 · [English](docs/README.en.md) · [參與貢獻 Contributing](docs/CONTRIBUTING.md)

人類文明各領域最具權威的公開知識來源目錄。每筆都評了權威度，並標明 AI 能不能直接取用。

- 網站：https://kaijhonghuang.github.io/civilization-knowledge-base/ （`index.html` 首頁、`catalog.html` 目錄；兩者共用 `taxonomy.js` 的 12 大類與 111 個領域的對應）
- 目錄資料：[`catalog.json`](catalog.json)，一行一筆，依領域排序
- 分類表：[`taxonomy.json`](taxonomy.json)（12 大類、111 個領域，含中英文名與編號）
- 首頁數字：改過 `catalog.json` 後執行 `python3 tools/stats.py`，重新產生首頁讀取的 `stats.json`
- 評級方法與補驗證流程：[`docs/RUBRIC.md`](docs/RUBRIC.md)
- 實測路線與踩坑筆記：[`docs/ROUTES.md`](docs/ROUTES.md)
- 社群大清單（未評級）：`bulk.json`，來自 public-apis 與 awesome-public-datasets
- MCP 伺服器：[`mcp/`](mcp/)，讓 AI 助理直接查這份目錄，用法見 [mcp/README.md](mcp/README.md)

## 給 AI 用：MCP 伺服器

```
npx -y github:KaiJhongHuang/civilization-knowledge-base
```

搜尋結果的語言跟著查詢走：查詢含中文回中文，否則回英文；要指定可傳 `lang`（MCP）或 `--en`、`--zh`（命令列）。

有 shell 的 AI session 不必接 MCP：`git clone --depth 1` 後執行 `node mcp/cli.js "關鍵詞"`，就能用同一套排序搜尋，輸出會寫明在雲端怎麼拿到資料（見 [mcp/README.md](mcp/README.md)）。

提供四個唯讀工具：`search_sources`（搜尋）、`get_source`（單筆完整資料）、`list_fields`（分類表）、`get_guide`（用法說明）。本機用 stdio，遠端可部署到 Cloudflare Workers。詳見 [mcp/README.md](mcp/README.md)。

## catalog.json 欄位

| 欄位 | 說明 |
|---|---|
| sector | 領域（111 個子分類之一，另有 `sub` 欄記編號如 IV.3；12 大類的對應寫在 `taxonomy.js`） |
| name / publisher / scope | 名稱、發布者、涵蓋範圍。單一國家用 ISO 3166-1 兩碼（TW、US、JP、GB…），歐盟用 EU，跨國用 Global 或區域名稱 |
| url / endpoint | 給人看的網址、機器端點（可空） |
| tier / basis | 權威度 S、A、B、C 與一句依據 |
| importance | 核心、常用、偏門（網頁上顯示為「專門」） |
| reach | o 直接取用、g GitHub、k 需金鑰、b 需瀏覽器、? 未測（從雲端 AI 環境看） |
| verified | 實測日期，空白代表尚未驗證 |
| note | 一句用途或踩坑 |
| keys / keys_en | 可查項目關鍵詞，供搜尋用 |
| sample、returns | 選填。實測過的範例網址，以及它回傳什麼 |
| alt、alt_kind、alt_info | 選填。同一份資料在 GitHub 上的替代路 |
| mcp、mcp_info | 選填。該來源官方提供的 MCP 伺服器端點與狀態；完整清單見 [docs/OFFICIAL-MCP-SERVERS.md](docs/OFFICIAL-MCP-SERVERS.md) |
| *_en | name、publisher、basis、note 等欄位的英文 |

每筆的固定編號由 `url` 與 `name` 算出（如 `s1abcde`），目錄頁的固定連結 `catalog.html#編號` 與 MCP 的 `id` 用的是同一個。

## 更新方式

- 改一筆：直接改 `catalog.json` 對應的那一行，然後執行 `python3 tools/stats.py`。
- 新增多筆：寫成一行一筆的 JSON 檔，執行 `python3 tools/merge.py 新檔.jsonl`。它會略過重複、重新排序、更新首頁數字並做檢查。
- 檢查：`python3 tools/validate.py`（欄位、分類、重複、排序）與 `node mcp/test.js`（MCP 與搜尋）。每次 push，GitHub Actions 會自動跑這兩項。
- 新增來源的 `sector` 要用既有領域名稱，`sub` 要對得上 `taxonomy.json`。

## 檔案結構

| 路徑 | 內容 |
|---|---|
| `catalog.json`、`taxonomy.json` | 資料本體，其他檔案都由它們產生或讀取 |
| `index.html`、`catalog.html`、`taxonomy.js`、`stats.json` | 靜態網站（GitHub Pages），不需建置 |
| `mcp/` | MCP 伺服器與命令列：`core.js` 共用邏輯、`countries.js` 國名表、`cli.js` 命令列搜尋、`stdio.js` 本機、`worker.js` 遠端、`test.js` 自我測試 |
| `tools/` | `merge.py` 合併、`validate.py` 檢查、`stats.py` 統計 |
| `docs/` | `RUBRIC.md` 評級方法、`ROUTES.md` 實測筆記、`OFFICIAL-MCP-SERVERS.md` 各機構官方 MCP 清單、`BACKLOG.md` 待辦、`MAINTENANCE.md` 維護紀錄、`README.en.md` 英文說明、`CONTRIBUTING.md` 貢獻指南、`THIRD-PARTY-NOTICES.md` 第三方聲明 |

## 授權 License

- 程式（`index.html`、`catalog.html`、`taxonomy.js`、`mcp/`、`tools/`）：[MIT](LICENSE)
- 目錄資料與文件（`catalog.json`、`taxonomy.json`、`docs/`、`README.md`）：[CC BY 4.0](LICENSE-DATA)。使用時請標示來源：Civilization Knowledge Base (github.com/KaiJhongHuang/civilization-knowledge-base), CC BY 4.0
- `bulk.json` 取自 public-apis 與 awesome-public-datasets（皆為 MIT），見 [docs/THIRD-PARTY-NOTICES.md](docs/THIRD-PARTY-NOTICES.md)

授權範圍只涵蓋目錄本身（選錄、評級、說明與實測結果）。目錄所指向的各來源，其資料與內容仍適用各來源自己的條款。

The catalog is CC BY 4.0 and the code is MIT. The license covers the catalog itself, not the data published by the sources it points to; each source remains under its own terms.
