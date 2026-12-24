# Contributing · 參與貢獻

English first, 中文在後.

## The three most useful contributions

1. **Report a broken or wrong entry.** A dead link, a source that moved, a wrong rating, a `reach` that no longer holds. Open an issue with the entry's id (shown on the catalog page and in search results).
2. **Add your country's core sources.** For many countries the catalog still lacks the national statistical office, the central bank's statistics page and the official legislation database. If you know them, you are the best person to add them.
3. **Test an untested entry.** Entries with `reach: "?"` and an empty `verified` have never been fetched. Fetch one, and send what you found.

## Rules for an entry

- **Open it today.** Never submit a URL from memory. Confirm the page is the institution's own site.
- **Rate honestly.** `S` only for the body legally responsible for the data, or the author of the standard. An international compilation is `A`. A community mirror is `C`. The method is in [RUBRIC.md](RUBRIC.md).
- **`verified` means fetched.** Put today's date only if you actually fetched it. Otherwise leave it empty and set `reach` to `?`.
- **`endpoint`, `sample`, `returns`** only if you saw them work.
- **Describe the source, not a use case.** No example questions, no personal context, no tool names in `note`.
- **Scope** is an ISO 3166-1 alpha-2 code (`TW`, `US`, `GB`), `EU`, `Global`, or a region name.
- Fill both languages if you can. If you can only write English, say so in the pull request and leave the Chinese fields as a copy of the English; a maintainer will translate.

## How to submit

Easiest: open an issue using the "Add a source" form.

By pull request:

```
# one JSON object per line, same keys as existing entries in catalog.json
python3 tools/merge.py new.jsonl     # skips duplicates, re-sorts, refreshes stats
python3 tools/validate.py            # must report 0 errors
node mcp/test.js                     # must print ok
```

Changing one existing entry: edit its line in `catalog.json`, then run `python3 tools/stats.py` and the two checks.

By contributing you agree that your additions to the catalog are released under [CC BY 4.0](../LICENSE-DATA) and code under [MIT](../LICENSE).

---

## 最有用的三種貢獻

1. **回報壞掉或寫錯的條目**：連結失效、來源搬家、評級不對、`reach` 已經變了。開 issue 並附上條目編號（目錄頁與搜尋結果都有）。
2. **補上你所在國家的核心來源**：很多國家還缺國家統計機關、央行統計頁與官方法規庫。
3. **實測一筆未測條目**：`reach` 是 `?` 且 `verified` 空白的條目還沒人抓過。

## 條目規則

- **當天打開確認**，不憑記憶填網址，並確認是機關自己的網站。
- **評級要老實**：`S` 只給依法負責該資料的機關或標準制定者；國際組織彙整是 `A`；社群鏡像是 `C`。方法見 [RUBRIC.md](RUBRIC.md)。
- **`verified` 代表真的抓過**。沒抓過就留空，`reach` 填 `?`。
- **`endpoint`、`sample`、`returns`** 只填實測成功的。
- **說明只描述來源本身**，不寫示例提問、個人情境或工具名稱。
- **scope** 用 ISO 3166-1 兩碼（`TW`、`US`、`GB`）、`EU`、`Global` 或區域名稱。

## 怎麼送

最簡單：用「Add a source」表單開 issue。要送 pull request，照上面英文段的三個指令執行，兩項檢查都要通過。

送出即表示同意你新增的目錄內容以 [CC BY 4.0](../LICENSE-DATA)、程式以 [MIT](../LICENSE) 釋出。
