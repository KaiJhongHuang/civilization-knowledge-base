# Civilization Knowledge Base

[繁體中文](../README.md) · English

A rated catalog of the most authoritative public sources of knowledge and data, across every field, that says for each source **how authoritative it is** and **whether an AI agent can actually fetch it**.

It answers one question well: *"Where does the authoritative data on X live, and how do I get it?"* It does not host or mirror the data itself.

- Browse: https://kaijhonghuang.github.io/civilization-knowledge-base/ (Chinese and English)
- Data: [`catalog.json`](../catalog.json), one source per line, about 2,500 sources in 12 branches and 111 fields ([`taxonomy.json`](../taxonomy.json))
- Every entry has English fields (`name_en`, `publisher_en`, `basis_en`, `note_en`, `keys_en`)

## Why it exists

Search engines rank by popularity. An AI agent that needs a number needs something else: the body legally responsible for that number, the machine endpoint, and an honest note on whether the endpoint works from a cloud sandbox. Each entry here records that, with the date it was last tested.

## Use it from an AI assistant (MCP)

Local, no key, Node 18 or later, no dependencies:

```
npx -y github:KaiJhongHuang/civilization-knowledge-base
```

Claude Code:

```
claude mcp add civilization-knowledge-base -- npx -y github:KaiJhongHuang/civilization-knowledge-base
```

Other clients (config file):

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

Four read-only tools:

| Tool | Purpose |
|---|---|
| `search_sources` | Search, with filters for field, country, tier, reach, verified only, has example. Pass `lang: "en"` for English output. A country name in the query ranks that country's sources first. |
| `get_source` | Full record for one source: endpoint, tested example and what it returns, GitHub alternative, official MCP server if the source has one |
| `list_fields` | The 12 branches and 111 fields with source counts |
| `get_guide` | What the ratings and reach codes mean, and the verify-before-use flow |

A remote (Streamable HTTP) version for Cloudflare Workers is in [`mcp/worker.js`](../mcp/worker.js); see [`mcp/README.md`](../mcp/README.md).

## Use it from a shell

```
git clone -q --depth 1 https://github.com/KaiJhongHuang/civilization-knowledge-base /tmp/ckb
node /tmp/ckb/mcp/cli.js search "consumer price index" --scope US --tier S,A --limit 5 --lang en
node /tmp/ckb/mcp/cli.js get <id>
```

Or read the raw file: `https://raw.githubusercontent.com/KaiJhongHuang/civilization-knowledge-base/main/catalog.json`

## How to read an entry

**Authority (`tier`)**

| Tier | Meaning |
|---|---|
| S | The body legally responsible for producing or publishing the data, or the standard's own author. A company is S for its own filings and product documentation. |
| A | Official aggregation: international organizations, shared government platforms, recognized infrastructure |
| B | Professional bodies and research projects with a public method |
| C | Community mirrors and aggregators. Trace numbers back to a primary source. |

**Reach (`reach`)**, as seen from a cloud AI environment

| Code | Meaning |
|---|---|
| o | Fetchable directly |
| g | On GitHub |
| k | Needs an API key |
| b | Needs a real browser (JavaScript, geo-restriction, click-through) |
| ? | Not tested yet |

`verified` is the date someone last hit the address. Blank means untested: test it before relying on it. `sample` and `returns`, where present, give a tested example URL and the shape of the response. `alt` gives a GitHub route to the same data when the primary site blocks automated access. The full method is in [RUBRIC.md](RUBRIC.md) (Chinese).

## Known limits

- Ratings are editorial judgments made with a published rubric, not a certification.
- Reach was tested from one kind of cloud environment. Your network may differ; many government sites block foreign or automated traffic.
- Coverage is uneven. Global sources and Taiwan, the United States, Japan and the EU are deepest. Per-country coverage of statistical offices, central banks and legislation databases is being extended; gaps are listed in [BACKLOG.md](BACKLOG.md).
- Sources move and close. If you find a dead or wrong entry, please open an issue.

## Contribute

One good entry is a useful contribution. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

- Code (`index.html`, `catalog.html`, `taxonomy.js`, `mcp/`, `tools/`): [MIT](../LICENSE)
- Catalog data and documentation (`catalog.json`, `taxonomy.json`, `docs/`, `README.md`): [CC BY 4.0](../LICENSE-DATA). Attribution: Civilization Knowledge Base (github.com/KaiJhongHuang/civilization-knowledge-base), CC BY 4.0
- `bulk.json` comes from public-apis and awesome-public-datasets (both MIT); see [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)

The license covers the catalog itself (selection, ratings, notes and test results). It does not cover the data published by the sources the catalog points to; each source remains under its own terms.
