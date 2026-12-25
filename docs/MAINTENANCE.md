# 維護紀錄

每輪維護記下日期、測了什麼、改了什麼、新增什麼、還有哪些待查。逐筆結果不放在這裡；條目本身的 `verified` 日期與說明欄已經更新。

## 2026-12-24（好用度試用）

**做法**：用 30 個一般人常問的問題（股價與營收、物價與匯率、加密貨幣、AI 評測與職業影響、天氣、空品、地震、活動、人口、太空、名言出處、藥品仿單等），讓沒看過目錄的 AI session 照使用說明去找來源，記下找不找得到、要讀多少內容、在只通 GitHub 的雲端環境拿不拿得到資料。修完後同樣 30 題再測兩輪。

**改了什麼**
- 新增 `mcp/cli.js`：`node mcp/cli.js "關鍵詞"` 一行搜尋，排序與 MCP 相同，每筆寫明在雲端怎麼取用；第一筆拿不到時自動附上雲端可取的同類來源；`--cloud` 只列 o、g。
- 搜尋：短英文詞（ISS、AI、BMI、CPI）只比對整個字；稀有詞權重加重；名稱含國名的全球來源也算該國。
- 新增 12 筆：SEC XBRL 財報數字 API、台電今日系統供需（備轉容量率）、戶政司村里現住人口 API、Quote Investigator、Wikiquote、佳士得、蘇富比、中國嘉德、雅昌、ISS 位置 API、氣象署鄉鎮預報、太魯閣國家公園步道公告（2420→2431）。
- 修正：Launch Library 2 加發射商篩選、APOD 改用免金鑰網頁版、台電與央行的可取用程度與說明矛盾、臺北捷運 CSV 端點、文化部藝文活動端點、最低工資關鍵詞、地震與空品的免金鑰替代說明；合併戶政司重複條目。

**結果**：每題平均要讀的搜尋輸出從約 7,900 字降到約 3,100 字；實際拿到資料的題目 20→23；離線排序測試（37 個查詢）第一筆就對 27→31、前三筆有雲端可取的正確來源 24→30。

**待查**：全國總人口沒有單一端點（只有村里層級要加總）；勞動部最低工資專頁、氣象署地震網頁版網址未收；拍賣行條目尚未實測；約 20 筆有驗證日期但說明寫「尚未實測」（只驗了首頁），端點要補測；臺灣藥品仿單條目多未實測。

## 2026-12-23（第二輪：全面重驗）

**測試範圍**：第一輪沒測過的 1,711 筆全部測過一次，另外把第一輪讀不到的 74 筆改用瀏覽器重測。分四份平行跑，網頁類用網頁抓取，GitHub 類用 git fetch，讀不到的再用瀏覽器或搜尋補查。

**結果**（共 1,774 筆網頁結果）：可用 1,206、有改版 106、搬家 46、停更 40、改需金鑰 14、改收費 1、官方停止服務 1、我們的工具仍讀不到 359。瀏覽器重測的 74 筆中 51 筆打得開（可用 37、改版 9、其他 5），23 筆仍被擋（臺灣政府站限海外連線、人機驗證、同意條款閘門）。

**改了什麼**
- `verified` 新增 647 筆（只採實際讀到的結果；抓取工具回舊快取的不更新日期）。目前 2,385 筆中有 1,434 筆有驗證日期。
- 可取用程度改 383 筆：269 筆從「?」改為 o、88 筆從「?」改為 b、12 筆改為 k、7 筆從 b 改為 o、3 筆改為 g。「讀不到」不降分。
- 網址、端點或範例更新 47 筆，例如 USGS Water Services 改指向新的 Water Data API（舊服務 2027-02-22 關閉）、LMArena 改名 Arena、xAI 文件改到 docs.grok.com、義大利銀行改新版 BDS、OECD TiVA、data.gov.uk 的 CKAN 主機、能源署能源統計專區、MOPS 新版、Open Khipu v2.1.0。
- 說明欄補 179 筆變化，例如 Fed Data Download Program 2027-07-01 下架、Wikimedia 舊 XML 傾印 2027-01 停止、UCDP API 改需權杖、Liquipedia API 改付費、Uber Movement 已停止服務、AI Ethics Guidelines Global Inventory 停止維護、CAPEC 停在 3.9 版。

**補測（2026-12-24 凌晨）**：第 1 份中原本只有搜尋或舊快取證據的條目，改用雲端瀏覽器逐筆重開。再新增驗證日期 235 筆、可取用程度改 164 筆、網址更新 12 筆、說明補 34 筆（例如 Getty AAT SPARQL 免金鑰可用、德國聯邦檔案館 invenio 改需登入、NIST AI RMF 頁面改名）。目前 1,641 筆有驗證日期。

**待查**
- 仍讀不到的 359 筆（多為臺灣政府站限海外、robots.txt、人機驗證、純 JavaScript），reach 維持原值。
- 約 100 筆只有搜尋或舊快取證據、或新網址只是機構首頁，未改網址，列入下輪人工確認（例如 NOAA ONI v6、IPCC DDC、AFLOW、FAO FishStat、publiccode.yml、X API 計費、環境部 data.moenv API 金鑰判定）。
- 即將停用、需在期限前換指向：USGS WaterServices（2027-02-22）、Fed DDP（2027-07-01）、Wikimedia 舊 XML 傾印（2027-01）。
- USGS Slab2 與 Anthropic HH-RLHF 的 GitHub README 都寫已搬家或棄用，需換到新位置。

## 2026-12-23（第一輪例行維護）

**測試範圍**：527 筆。
- 有範例網址（sample）的 211 筆，加上網址在 GitHub 上的已驗證來源，共 218 筆：GitHub 上 164 筆用 curl 抓 raw 檔並查 repo 最後一次提交日期；其他 54 筆用網頁抓取實測範例網址。
- 已驗證、重要度為核心、網址不在 GitHub 的 283 筆：逐筆打一次端點或首頁。
- 人工智慧與機器學習（VIII.5）中 reach 為「?」的 26 筆。

**結果**（網頁類 337 筆）：可用 231、有改版 24、搬家 2、改需金鑰 3、改收費 1、停更 2、我們的抓取工具讀不到 74。GitHub 類 164 筆中 162 筆可用，2 筆檔案路徑失效（已修正）。沒有發現已經關站、又找不到替代的來源。

**改了什麼**
- 搬家：Chronicling America 併入 loc.gov 典藏頁；TPTP 搬到 tptp.tptp.org；Europeana API 說明頁搬到 api.europeana.eu；IAEA PRIS 轉到 PRIS Analytics；領事事務局簽證資訊改指向免簽／落地簽一覽頁；OWID 貧窮資料集的 GitHub repo 已移除，改用 OWID 圖表 CSV；PHOIBLE 主檔改為 zip。
- 改需金鑰或收費：OpenFEC、美國國家檔案館 Catalog API、FoodData Central（只有 API）改為 k；LBMA 金價歷史表改為登入加授權；JARVIS 網頁資料庫改需註冊；OpenAlex 回應出現計費欄位。
- 停更：IOC 世界鳥類名錄（15.2 為最後一版，編者改推 AviList）；Darwin Correspondence Project 已解散。
- 可取用程度：14 筆從 b（需瀏覽器）改為 o（雲端可直接讀，例如 Chronicling America、戶政司、勞動部、統計資訊網、台電即時發電、央行統計 API、經濟部統計處、POWO、UNESCO 世界遺產）；3 筆改為 b（IAEA PRIS、Meta 透明度中心、博碩士論文系統）；食藥署資料平臺改回「?」待重測。
- 說明欄更新：ECMWF 開放資料只保留最近 12 次預報並新增 0.1° 檔；FRED CSV 第一欄改名 observation_date；CelesTrak 新物件已無 TLE 格式；AWS 健康狀態改走 Personal Health Dashboard；Project Gutenberg XML OPDS 2027 年停用；dMGH 改為新平臺測試版；勞動基金統計彙編改版。
- 評級：UK AI Security Institute 由 A 改 S（政府機關發布自家評估）。
- VIII.5 未測的 26 筆中 22 筆已驗證並補上範例（ARC Prize、SWE-bench 改從 GitHub 撈排行榜 JSON、Epoch AI 基準資料、AI Incident Database RSS、MCP 規格、OpenML、Stanford AI Index 等）。

**新增 27 筆**
- AI 前緣（16）：METR 任務時間跨度、METR 研究、METR 分析資料（GitHub）、OpenAI 研究索引、OpenAI 安全與對齊、OpenAI 部署安全中心、Google DeepMind RSS、Meta AI 部落格、xAI 新聞（未驗證）、Hugging Face Daily Papers、arXiv 分類 RSS、GitHub Changelog、NIST 後量子密碼標準、Microsoft 量子安全計畫公告、NIST CAISI、歐盟 AI 辦公室。
- AI 與勞動市場（11）：BLS 就業預測、職業展望手冊、OEWS、JOLTS、CES；Indeed Hiring Lab 職缺指數與 AI 職缺占比；Challenger 裁員報告；Anthropic Economic Index 資料集；Stanford 數位經濟實驗室 Canaries 儀表板；ADP 全國就業報告（未驗證）。
- 更新：O*NET 改為可直接取用（31.1 版單表 JSON）；BLS Public Data API 補上 FRED 替代路線。

**待查**
- 讀不到的 74 筆多為臺灣政府站（純 JavaScript 或擋海外）、NCBI 改出 reCAPTCHA、robots.txt 擋自動抓取（PyPI、arXiv export、HKO、CelesTrak、BLS API）。這些沒有證據已經失效，reach 維持原值，下輪換瀏覽器路線再測。
- 這次抓取到的是舊快取、無法確認新鮮度：中央社 RSS、e-Gov 法令、CBDB、Claude 模型頁、歐盟制裁 XML、ECHA SVHC。
- UN Comtrade 免金鑰預覽 API 兩次失敗，需確認是否改為必須金鑰。
- 「DeepSeek API 文件」兩筆網址相同，待合併。
- NIST AI RMF 與 CAISI 頁面用詞疑似改版，需人工到官網確認名稱後再更新說明。
- xAI 新聞、ADP 就業報告、勞動部職類別薪資調查：抓取額度用完，未驗證。
- 美國 USGS MRDS 網址指向 1996 年光碟紀錄，應改為 mrdata.usgs.gov/mrds。
- 中選會開放資料只看到 2024-02 以前的資料夾，需確認 2025 年後的選舉資料位置。

## 2026-12-23 前緣來源補充（第一批）

依「軟體工程師何時被取代、接下來能賺錢的工作、AI 帶來全球富裕是否可能」三題，分八路平行搜尋：AI 實驗室官方發布、AI 評測結果資料、AI 對職業影響研究、各國官方勞動統計、職缺與薪資、AI 採用調查、機器人與能源成本、預測平臺與前緣人物發言。共找到約 160 筆候選，本批只收今天實際打開確認過的 30 筆，其餘待網頁抓取額度恢復後驗證再收。

**新增 30 筆**
- AI（18）：Anthropic 負責任擴展政策與風險報告、Claude 模型棄用時程、Anthropic 威脅情報報告、Google GTIG AI 威脅追蹤、Microsoft 負責任 AI 透明度報告、OpenAI Model Spec、Inspect Evals、Mollick O*NET 電腦任務實測、Aider 排行榜、LiveBench、τ²-bench、SWE-bench 投稿紀錄、SWE-Bench Pro、MLE-bench、ForecastBench、MLPerf 推論結果彙總、SemiAnalysis InferenceX、GitHub Innovation Graph。
- 勞動與產業（12）：ILO 生成式 AI 職業暴露指數 2025、AIOE 職業暴露指數、GPTs are GPTs 暴露分數、Microsoft Research AI 職業適用性分數、Ramp AI 指數、加拿大統計局企業 AI 使用、Eurostat ICT 專業人員、紐約聯準會大學畢業生勞動市場、Revelio 公開勞動統計、Hacker News「Who is hiring」、英國統計局 Textkernel 線上職缺、美國 WARN 裁員通報彙整。

## 2026-12-23 前緣來源補充（第二批）

第一批剩下的 121 筆候選逐筆打開驗證：可用 102、搬家 6、我們的抓取工具讀不到 11、不收 2（OpenAI 威脅情報與 FRI XPT 回顧都是單篇文章，不是可重複取用的來源）。去掉重複後新增 116 筆（2269→2385），其中 107 筆今天實測過，11 筆是確認為官方頁但需瀏覽器（reach b，未填驗證日）。

- 涵蓋：各國官方勞動與 AI 使用統計（美國 BLS AI 暴露分類、CPS、BTOS、HTOPS；Eurostat、ONS、加拿大；日本厚生勞動省、總務省、job tag、IPA；韓國 고용24 與網路使用調查；臺灣勞動部職類別薪資、無薪假、國發會人才供需）、AI 採用調查（FRED 生成式 AI 採用、Gallup、Pew、McKinsey、BCG、Microsoft、OpenAI Signals）、AI 評測排行榜（Terminal-Bench、OSWorld、HELM、HAL、SEAL、LMArena 資料集、HLE、MathArena、BFCL 等）、實驗室一手發布（OpenAI／DeepMind 安全框架、API 棄用與價格、DeepMind 模型卡、Frontier Model Forum、UK AISI 趨勢報告、OECD 廣島報告框架）、預測平臺與前緣人物（Metaculus、Polymarket、Kalshi、LEAP、ESPAI、AI 2027、Altman、Amodei、Import AI、GTC）、能源與算力成本（IEA 能源與 AI、LBNL、NREL ATB、Lazard、BNEF、IRENA、Epoch 資料中心與硬體、Azure 價格 API、CME 算力期貨）、機器人（JARA、A3、中國國家統計局）。
- 值得注意：BLS 的 AI 暴露分類頁標題已改為「SI（Super Intelligence）exposure categories」；Vending-Bench 2 已於 2026-12 退役；Epoch GPU 叢集資料集已停止維護；Metaculus 條款禁止拿資料評估 AI 模型；CSIS 太空發射成本頁停在 2022。

## 2026-12-24 第三波（待人工條目、讀不到條目、有期限條目、新來源）

- 第二輪留下待人工確認的 132 筆逐筆再查，加上第一輪待查 18 筆與 13 筆改用瀏覽器重測：改網址 21、改端點 7、改樣本 4、改 reach 7、補說明 43、更新驗證日 45。
- 有期限的條目：Wikimedia 傾印端點改指 MediaWiki Content File Exports（舊 XML 傾印 2027-01 停止）；Federal Reserve Board Data Download 改指 FRED 的聯準會資料專區（DDP 預製資料包 2027-03-31 停用、頁面 2027-07-01 下架）。
- 值得注意：NIST AI RMF 頁改為 SI Risk Management Framework、CAISI 改名 CAISSI；xAI 新聞頁轉到 SpaceX Super Intelligence；美國普查局 BTOS 的 AI 使用題改稱 SI（formerly AI）Use；WDCGG 停止註冊、公開資料免登入；Discogs API 每個請求都要認證。
- 新增 26 筆（2385→2411）：AI 泡沫訊號 10 筆（美國普查局營建支出含資料中心、聯準會與英格蘭銀行金融穩定報告、PJM 容量拍賣、Synergy、Dell'Oro、CF Benchmarks 與 SemiAnalysis GPU 租價指數、Epoch 前沿 AI 公司資料、CBRE 資料中心趨勢）；工作與預言追蹤 4 筆（DORA、LinkedIn 勞動市場報告、Hudson Labs 馬斯克預言成績單、Long Bets）；之後可補清單 12 筆（FRI XPT、Vending-Bench 3、OSWorld 2.0、TWNIC 台灣網路報告、數位近用調查、DeepSeek／Mistral／NVIDIA 的 Hugging Face 組織頁、Gemini API 價格與棄用時程、METR 動態、AviList）。
- 仍未解：Kalshi、Upwork、Stack Exchange API 在雲端環境讀不到；OpenCompass 榜單內容沒載出；其餘待確認項目記在維護工作檔。
- 第三波第二輪：再查 132 筆仍待確認的條目，改網址 5、端點 6、樣本 2、reach 8、驗證 22（如 TBN v2.6 API 免金鑰、IMF GFS 新資料集頁、REST Countries v5 需金鑰、臺鐵新網域、戶政司村里別人口動態 ODRP061、World Bank GEP API、IERS 20 C04、LDA 搬到 lda.gov、NYPL Repo API 已停用）。新增 10 筆工作與取代訊號來源（勞動部職位空缺、JILPT 供需推估、澳洲就業預測、美國非雇主企業統計、Coursera、MBO Partners、CompTIA 科技就業月報、TrueUp、SignalFire、GitClear），總數 2421。第三輪再驗證 12 筆（WIS2 Global Discovery Catalogue 免金鑰 JSON、Getty SPARQL 搬到 data.getty.edu、UCUM 改指官方 GitHub 的 2.3 版 XML 等）。
- 整理：合併 DeepSeek API 文件的重複條目（2421→2420）；NIST AI RMF 與 CAISI 條目依官方頁改名為 SI RMF 與 CAISSI（舊名保留在名稱與關鍵字）。 另以瀏覽器確認 NOAA ONI v6（官方監測已改用 RONI）與 X API 文件搬到 docs.x.com、只剩按量計費。

## 2026-12-24 用程式或 AI 整理的知識集

搜尋別人用程式或大型語言模型（LLM）搜集、抽取、整理後公開的知識集（知識圖譜、結構化資料集、可查詢的 API），分三路：通用知識圖譜與百科衍生、歷史人物文化與科技演進、AI 與科研資訊層。每筆的說明都寫明內容怎麼產生；LLM 抽取或生成的內容最高給 B，AI 生成百科與 LLM 生成知識庫給 C，說明寫明不能當事實來源。

- 新增 55 筆（2432→2487），其中 25 筆今天實測（GitHub 資料用 raw 與 git 確認，其他打開網頁或端點）；網頁抓取回舊快取的未填驗證日。
- 通用知識圖譜 19：DBpedia（SPARQL 實測回 JSON，補 Wikidata 查詢服務的替代路）、YAGO 4.5、QLever、ConceptNet、ATOMIC 2020、CSKG、EventKG、Wikidata5M、WikiKG90Mv2、CaLiGraph、GPTKB（整份由 LLM 生成）、BabelNet、ORKG、OpenCitations、Wikipedia Citations、Wikimedia 結構化內容、KILT、Kiwix、Grokipedia（AI 生成百科）。
- 歷史、人物與文化 20：Pantheon、跨驗證歷史名人資料庫、Cliopatria、historical-basemaps、OpenHistoricalMap、World Historical Gazetteer、TGAZ（含 CHGIS）、PeriodO、D-PLACE、DRH、Clio Infra、HYDE 3.3、6000 年城市人口、經濟複雜度地圖集、Reliance on Science、SciSciNet-v2、PainterPalette、ArtGraph、WASABI、Grambank。
- AI 與科研資訊層 16：OECD AI 事件與危害監測（以 LLM 判讀新聞）、MIT AI 風險資料庫、Semantic Scholar 資料集 API、FineWeb-Edu、Common Corpus、PubTator3、GH Archive、OpenSSF Scorecard、Stack Exchange 傾印、LiteLLM 模型價格表、models.dev、FMTI、unarXive 2024、Can I use、web-features、OpenReview API。
- 不收約 60 筆，原因多為與既有條目重複、已停更（如 Cosmopedia、Ecosystem Graphs、OSS Insight、CSET ORCA、WHGI、T-REx、Freebase）、商業付費（Open Syllabus）、品質或維護狀態不明、無法機器讀取。PatentsView 已併入 USPTO Open Data Portal，不另列。

## 2026-12-25 給全球使用者：英文介面與國名辨識

- 英文說明：新增 `docs/README.en.md`、`docs/CONTRIBUTING.md`（中英）與兩個 issue 表單（新增來源、回報條目問題）。
- 搜尋結果語言跟著查詢：查詢含中文回中文，否則回英文；MCP 的 `lang` 與命令列的 `--en`、`--zh`、`--lang` 可指定。命令列的標籤、取用說明、guide 與 fields 都有英文版。
- 國名辨識從 31 國擴到約 190 國（`mcp/countries.js`，中英文國名），長名稱先比對（Papua New Guinea 不會被當成 Guinea）；`latin america` 等區域名不再被當成美國；`US`、`U.S.` 會辨識為美國。
- scope 統一：18 筆把國名寫成全名的條目改為 ISO 兩碼（Taiwan→TW、Japan→JP、USA／United States→US、UK→GB、China→CN、Australia→AU）；`tools/validate.py` 新增檢查，scope 寫成英文國名會報錯。
- 測試：`mcp/test.js` 新增 8 個英文查詢與語言判斷的檢查。另以 60 個英文查詢抽測，前三筆命中 57 個；未命中的三個是 GDP by country（World Bank 排第五）、CVE vulnerability（NVD 排第五）、container shipping rates（目錄沒有貨櫃運價來源，待補）。
- 已知缺口：沒有 BLS 的 CPI 專屬條目（目前由 BLS Public Data API 與 FRED 涵蓋）。
- 各國核心來源：新增 4 筆國家統計機關（瑞典 SCB、挪威 SSB、丹麥 DST、緬甸 CSO），都是當天以搜尋結果的官方網址開頁確認。原定補 48 國（非洲、亞洲與中東、歐洲與美洲各 16 國，每國統計局、央行、法規庫），因雲端工作階段兩度重啟、且自行組出的網址會觸發權限詢問而未完成；尚未補的國家清單與做法見 `docs/BACKLOG.md`「各國核心來源」。
- 各國核心來源第二批：歐洲與美洲 16 國新增 43 筆（統計局、央行統計頁、官方法規庫）。其中 23 筆開頁確認（16 筆為 2026-12-25 即時讀取，7 筆為抓取工具回傳的 2026-12-24 存檔，`verified` 照存檔日期填），20 筆網址取自搜尋結果或官方名錄但頁面讀不到，`reach` 填 `?`、`verified` 留空，說明欄寫明原因。未收：瓜地馬拉法規（無法確認國會網站有法規查詢）、挪威法規（Lovdata 為民間基金會，依規則不收，待決定）。幾筆央行條目的網址落在較深的子頁（希臘、匈牙利、厄瓜多），日後宜改為統計總入口。
