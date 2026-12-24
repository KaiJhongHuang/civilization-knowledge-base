# MCP 伺服器 · MCP server

讓 AI 助理直接查「地球文明知識庫」：問它某類資料哪裡有權威來源、能不能直接抓、端點是什麼。伺服器只讀目錄，不需要金鑰，也不會替你去抓來源本身的資料。

An MCP server for the Civilization Knowledge Base. Read-only, no key. It answers "where does authoritative data on X live and how do I fetch it"; it does not fetch the sources for you.

## 工具 Tools

| 工具 | 用途 |
|---|---|
| `search_sources` | 搜尋。可用 `field`（I 至 XII 或 V.9）、`scope`（TW、US、JP、EU、Global）、`tier`、`reach`、`verified_only`、`has_example`、`lang`、`limit` 篩選。查詢裡的國名（臺灣、日本、US…）會自動當成範圍，該國來源排前面 |
| `get_source` | 單筆完整資料：端點、實測範例與回傳內容、取用說明、GitHub 替代路、官方 MCP |
| `list_fields` | 12 大類與 111 個領域，附各自的來源數；給 `branch` 會多回每個領域涵蓋什麼 |
| `get_guide` | 評級與取用代碼的意思、先驗證再使用的流程 |

## 本機使用（stdio）Local

需要 Node 18 以上，沒有其他相依套件。

```
npx -y github:KaiJhongHuang/civilization-knowledge-base
```

Claude Code：

```
claude mcp add civilization-knowledge-base -- npx -y github:KaiJhongHuang/civilization-knowledge-base
```

Claude Desktop 或其他用設定檔的用戶端：

```json
{
  "mcpServers": {
    "civilization-knowledge-base": {
      "command": "npx",
      "args": ["-y", "github:KaiJhongHuang/civilization-knowledge-base"]
    }
  }
}
```

本機版讀的是下載當時的 `catalog.json`。設環境變數 `CKB_REMOTE=1` 會改讀網站上的最新版。

## 命令列（給有 shell 的 AI session 與人）CLI

不需要 MCP 用戶端：clone 之後直接搜尋，輸出是每筆幾行的純文字，含「在雲端 session 怎麼拿到資料」。

```
git clone -q --depth 1 https://github.com/KaiJhongHuang/civilization-knowledge-base /tmp/ckb
node /tmp/ckb/mcp/cli.js "台積電 月營收"
node /tmp/ckb/mcp/cli.js search "CPI" --scope US --tier S,A --limit 5
node /tmp/ckb/mcp/cli.js get <id>
node /tmp/ckb/mcp/cli.js fields V
node /tmp/ckb/mcp/cli.js guide
```

## 遠端使用（Streamable HTTP）Remote

網頁版與手機版的 AI 助理只能接遠端伺服器。`mcp/worker.js` 是給 Cloudflare Workers 的版本，無狀態、不需登入，資料從 GitHub Pages 讀取並快取十分鐘，所以目錄更新後不必重新部署。

```
npx wrangler login
npx wrangler deploy -c mcp/wrangler.toml
```

部署後端點是 `https://civilization-knowledge-base.<你的子網域>.workers.dev/mcp`，把這個網址加為自訂連接器即可。

## 檔案 Files

- `core.js`：搜尋、排序與 JSON-RPC 處理，Node 與 Workers 共用
- `stdio.js`：本機進入點
- `worker.js`：Cloudflare Workers 進入點
- `test.js`：`node mcp/test.js`，檢查協定、搜尋品質與兩種連線方式

協定版本支援 2025-11-25、2025-06-18、2025-03-26、2024-11-05。
