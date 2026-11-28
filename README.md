# 地球文明知識庫 Civilization Knowledge Base

人類文明各領域最具權威的公開知識來源目錄。每筆都評了權威度，並標明 AI 能不能直接取用。

- 網站：https://kaijhonghuang.github.io/civilization-knowledge-base/ （`index.html` 首頁、`catalog.html` 目錄；兩者共用 `taxonomy.js` 的 12 大類與 111 個領域的對應）
- 目錄資料：[`catalog.json`](catalog.json)，一行一筆，依領域排序
- 分類表：[`taxonomy.json`](taxonomy.json)（12 大類、111 個領域，含中英文名與編號）
- 首頁數字：改過 `catalog.json` 後執行 `python3 stats.py`，重新產生首頁讀取的 `stats.json`
- 評級方法與補驗證流程：[`RUBRIC.md`](RUBRIC.md)
- 實測路線與踩坑筆記：[`ROUTES.md`](ROUTES.md)
- 社群大清單（未評級）：`bulk.json`，來自 public-apis 與 awesome-public-datasets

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
| mcp、mcp_info | 選填。該來源官方提供的 MCP 伺服器端點與狀態；完整清單見 [MCP.md](MCP.md) |
| *_en | 選填。name、publisher、basis、note 的英文 |

## 更新方式

驗證或新增一筆時，直接改 `catalog.json` 對應的那一行並 commit。新增來源的 `sector` 要用既有領域名稱。

## 授權 License

- 網站程式（`index.html`、`catalog.html`、`taxonomy.js`）：[MIT](LICENSE)
- 目錄資料與文件（`catalog.json`、`ROUTES.md`、`RUBRIC.md`、`README.md`）：[CC BY 4.0](LICENSE-DATA)。使用時請標示來源：Civilization Knowledge Base (github.com/KaiJhongHuang/civilization-knowledge-base), CC BY 4.0
- `bulk.json` 取自 public-apis 與 awesome-public-datasets（皆為 MIT），見 [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)

授權範圍只涵蓋目錄本身（選錄、評級、說明與實測結果）。目錄所指向的各來源，其資料與內容仍適用各來源自己的條款。

The catalog is CC BY 4.0 and the code is MIT. The license covers the catalog itself, not the data published by the sources it points to; each source remains under its own terms.
