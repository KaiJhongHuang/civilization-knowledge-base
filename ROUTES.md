# 實測路線與踩坑筆記

各領域實際打過的端點、可撈與被擋的清單。實測日期 2026-11-27，從 Claude 雲端環境測試。逐筆資料以 `catalog.json` 為準，這份是補充說明。

## 二、臺灣（已實測）

雲端 WebFetch **可直接撈、免金鑰**：

| 來源 | 端點 | 備註 |
|---|---|---|
| 證交所 OpenAPI | `https://openapi.twse.com.tw/v1/exchangeReport/STOCK_DAY_ALL`；規格 `https://openapi.twse.com.tw/v1/swagger.json` | 全市場當日行情，數十條路徑 |
| 證交所舊版 JSON | `https://www.twse.com.tw/rwd/zh/afterTrading/STOCK_DAY?date=YYYYMMDD&stockNo=2330&response=json`；指數 `https://www.twse.com.tw/exchangeReport/MI_INDEX?response=json&type=IND` | 個股一次回一個月。參數 date 用西元，回傳日期是民國年 |
| 臺灣銀行匯率 | `https://rate.bot.com.tw/xrt/flcsv/0/day` | CSV（UTF-8 BOM），現金、即期、遠期 |
| 商工登記（GCIS） | `https://data.gcis.nat.gov.tw/od/data/api/5F64D864-61CB-4D0D-8AD9-492047CC1EA6?$format=json&$filter=Business_Accounting_NO eq {統編}&$skip=0&$top=1` | 公司基本資料，OData 篩選 |
| 立法院 API（g0v） | `https://v2.ly.govapi.tw/legislators?limit=1`；文件 `https://v2.ly.govapi.tw/swagger` | 委員、法案、會議。舊的 ly.govapi.tw 已失效 |
| 臺北 YouBike 2.0 即時 | `https://tcgbusfs.blob.core.windows.net/dotapp/youbike/v2/youbike_immediate.json` | 約 880 KB，即時 |
| 臺北市資料大平臺 | `https://data.taipei/api/v1/dataset/{resource_id}?scope=resourceAquire&limit=N` | 要先知道 resource id；清單與搜尋端點不通 |
| 新北市開放資料 | `https://data.ntpc.gov.tw/api/datasets/{UUID}/json?size=N` | 端點格式可用，需找現行 UUID |
| 政府資料開放平臺總目錄 | `https://data.gov.tw/datasets/export/csv` | 全部資料集清單（約 500 KB），**時通時不通**；用它找資料集 ID 與下載網址 |
| 中選會開放資料 | `https://data.cec.gov.tw/` | 目錄列表可讀，子目錄不穩 |

**需免費金鑰**（請 Kai 申請後提供）：
- 中央氣象署：`https://opendata.cwa.gov.tw/api/v1/rest/datastore/{資料代碼}?Authorization={KEY}`（例 `F-C0032-001` 36 小時預報）。另有**完全公開**的 S3：`https://cwaopendata.s3.ap-northeast-1.amazonaws.com/?list-type=2`（海象產品，單次最多 1,000 物件，用 continuation-token 分頁）。
- 環境部：`https://data.moenv.gov.tw/api/v2/{dataset}?api_key={KEY}&format=JSON&limit=&offset=`。`aqx_p_432` 即時 AQI、`aqx_p_488` 逐時歷史（可回溯 2016-11）。日期篩選不可靠，歷史用 offset 分頁；回應最外層是 list。公用備用 key 藏在 data.gov.tw dataset 40448 的 distribution 欄位（可能輪替）。
- TDX 運輸資料（公車、捷運、台鐵、高鐵、停車）：免費會員 + OAuth client credentials，token 一天。

**雲端撈不到，改用瀏覽器或替代來源**：

| 來源 | 狀況 | 替代 |
|---|---|---|
| data.gov.tw API v2（`/api/v2/rest/dataset/{id}`） | 雲端 robots 連不上 | 總目錄 CSV；或瀏覽器 |
| 櫃買中心 OpenAPI `https://www.tpex.org.tw/openapi/` | 雲端被拒 | 瀏覽器 |
| 全國法規資料庫 `https://law.moj.gov.tw` | robots 禁止 | 瀏覽器；批次檔在 data.gov.tw dataset 18289 |
| 台電開放資料 `https://service.taipower.com.tw/data/opendata/apply/file/d0060NN/001.{csv,json}` | 雲端連不上 | 瀏覽器。舊的 genary.json 已失效。`d006001` 即時各機組、`d006005` 每日供需、`d006004` 備轉率 |
| 公開資訊觀測站 MOPS | 擋自動化 | 歷史月營收用 `https://mopsov.twse.com.tw/nas/t21/sii/t21sc03_{民國年}_{月}.html`（Big5）；財報用證交所 OpenAPI |
| 疾管署、水利署、司法院、健保署、實價登錄、主計總處資料庫、央行、電子發票平臺 | 海外封鎖、JS 頁或表單下載 | 瀏覽器；或在 data.gov.tw 總目錄找同名資料集 |
| 農業部開放資料 | — | 用 `https://data.moa.gov.tw/Service/OpenData/DataFileService.aspx?UnitId={id}&FOTT=Json&IsTransData=1`，別打 `/api/...` |
| 水庫即時水情 | — | `https://opendata.wra.gov.tw/api/v2/2be9044c-6e44-4856-aad5-dd108c2e6679?format=JSON`（社群實測可用，雲端未必通） |

臺灣以外但涵蓋臺灣、免金鑰的好替代：
- 地震長歷史：USGS `https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&minlatitude=21&maxlatitude=26&minlongitude=119&maxlongitude=123&minmagnitude=4&starttime=&endtime=`
- 逐日氣象與日照：NASA POWER（WebFetch 被 robots 擋，需瀏覽器或允許網域）；預報可用 MET Norway（見國際）
- CWA 陸上測站歷史逐時：GitHub `Raingel/historical_weather`（shell 可直接下載 CSV）

## 三、AI 公司（已實測）

**Anthropic**
- 文件索引：`https://platform.claude.com/llms.txt`（約 965 頁的目錄，逐頁再 WebFetch）；沒有 llms-full.txt
- 模型與價格：`https://platform.claude.com/docs/en/about-claude/models/overview`
- 新聞 `https://www.anthropic.com/news`、研究 `/research`、工程部落格 `/engineering`、透明度與系統卡 `/transparency`（都可 WebFetch；**沒有官方 RSS**）
- 狀態：`https://status.claude.com/history.rss`（JSON 版被 robots 擋）
- 說明中心：`https://support.claude.com`
- 資料集：`https://huggingface.co/api/datasets?author=Anthropic`（含 EconomicIndex、hh-rlhf 等）
- GitHub：`https://api.github.com/orgs/anthropics/repos`（未登入每小時 60 次）

**OpenAI**
- 文件索引：`https://developers.openai.com/llms.txt`、API 文件 `https://developers.openai.com/api/docs/llms.txt`、全文 `https://developers.openai.com/api/docs/llms-full.txt`（約 3.7 MB，WebFetch 用 offset 分段）；每頁加 `.md` 可取 Markdown
- 模型：`https://developers.openai.com/api/docs/models`；價格看 docs 的 pricing 頁（openai.com/api/pricing 回的是 ChatGPT 方案）
- 狀態：`https://status.openai.com/api/v2/summary.json`
- 新聞 RSS：`https://openai.com/news/rss.xml`（約 870 KB）
- OpenAPI 規格：`https://raw.githubusercontent.com/openai/openai-openapi/master/openapi.yaml`（shell 可直接下載）
- 資料集：`https://huggingface.co/api/datasets?author=openai`（gsm8k、MMMLU、healthbench、BrowseComp…）
- 說明中心：`https://help.openai.com`

## 四、NASA（已實測）

免金鑰：
- 自然事件 EONET：`https://eonet.gsfc.nasa.gov/api/v3/events?limit=N`
- 影像與影片庫：`https://images-api.nasa.gov/search?q={關鍵字}`
- 地球全景 EPIC：`https://epic.gsfc.nasa.gov/api/natural`
- 系外行星（ADQL）：`https://exoplanetarchive.ipac.caltech.edu/TAP/sync?query=select+top+10+pl_name+from+ps&format=json`
- 小天體 SBDB：`https://ssd-api.jpl.nasa.gov/sbdb.api?sstr=Eros`；近地接近 `https://ssd-api.jpl.nasa.gov/cad.api`
- 技術報告 NTRS：`https://ntrs.nasa.gov/api/citations/search?q={關鍵字}`
- Earthdata CMR 目錄搜尋：`https://cmr.earthdata.nasa.gov/search/collections.json?keyword={關鍵字}`（只到詮釋資料；下載實際檔案需 Earthdata 帳號）

`DEMO_KEY`（每小時次數有限，大量時請 Kai 到 api.nasa.gov 免費申請）：
- 每日天文圖：`https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY&date=YYYY-MM-DD`（**要帶 date**）
- 近地小行星：`https://api.nasa.gov/neo/rest/v1/feed?start_date=&end_date=&api_key=DEMO_KEY`（要帶日期）
- 太空天氣 DONKI：`https://api.nasa.gov/DONKI/FLR?startDate=&endDate=&api_key=DEMO_KEY`

撈不到：api.nasa.gov 首頁目錄（純 JS）、data.nasa.gov 的 CKAN API 與 NASA POWER（robots 擋）、火星車照片 API（實測失敗）。FIRMS 火點要免費 MAP_KEY；NASA ADS 要 token。

## 五、國際（已實測）

WebFetch **可直接撈、免金鑰**：

| 主題 | 端點 | 注意 |
|---|---|---|
| 各國發展指標 | World Bank `https://api.worldbank.org/v2/country/{ISO3}/indicator/{指標}?format=json` | 臺灣不在 World Bank 國家清單 |
| 總經預測 | IMF `https://www.imf.org/external/datamapper/api/v1/{指標}`（例 NGDP_RPCH） | 路徑上的國家篩選無效，回全部國家，自己挑 TWN |
| OECD | `https://sdmx.oecd.org/public/rest/dataflow/{agency}/{flow}/latest` | 回 XML；`format=sdmx-json` 會失敗 |
| 跨國長期圖表 | Our World in Data `https://ourworldindata.org/grapher/{圖表}.csv?csvType=filtered&country=~TWN` | 一定要 `csvType=filtered` 和 `~` 前綴 |
| 美國總經時間序列 | FRED `https://fred.stlouisfed.org/graph/fredgraph.csv?id={序列}` | 免金鑰的圖表 CSV |
| 美國上市公司 | SEC `https://data.sec.gov/submissions/CIK{10位}.json` | 建議帶 User-Agent |
| 歐盟統計 | Eurostat `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/{dataset}?geo=DE&lastTimePeriod=1` | JSON-stat |
| 聯合國 SDG | `https://unstats.un.org/sdgapi/v1/sdg/Goal/List` | |
| 國際貿易 | UN Comtrade `https://comtradeapi.un.org/public/v1/preview/C/A/HS?reporterCode=&period=&flowCode=X&cmdCode=TOTAL` | 臺灣代碼 158 無資料（多半記在 490「其他亞洲」，未驗證） |
| 衛生 | WHO GHO `https://ghoapi.azureedge.net/api/{指標}?$top=N` | OData |
| 美國政府資料目錄 | `https://catalog.data.gov/search?q=` | 舊 CKAN `/api/3/action/package_search` 已失效 |
| 學術文獻 | OpenAlex `https://api.openalex.org/works?search=`；Crossref `https://api.crossref.org/works?query=` | arXiv、PubMed、Semantic Scholar 被擋或限流，用這兩個 |
| 地震 | USGS `https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_day.geojson` | 歷史查詢見臺灣一節 |
| 天氣預報 | MET Norway `https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=25.03&lon=121.56` | Open-Meteo 被 robots 擋 |
| 匯率 | `https://open.er-api.com/v6/latest/USD`（含 TWD）；Frankfurter `https://api.frankfurter.dev/v1/latest`（歐央行，**沒有 TWD**） | 台幣官方用臺灣銀行 CSV |
| 生物多樣性 | GBIF `https://api.gbif.org/v1/occurrence/search?q=&limit=` | |
| 美國藥品 | openFDA `https://api.fda.gov/drug/label.json?limit=1` | |
| 美國聯邦公報 | `https://www.federalregister.gov/api/v1/documents.json` | |
| 生物資料 | EBI Search `https://www.ebi.ac.uk/ebisearch/ws/rest/uniprot?query=&format=json` | 不要平行打 |
| 衛星影像目錄 | Copernicus `https://catalogue.dataspace.copernicus.eu/stac/collections` | 搜尋免登入，下載要免費帳號 |
| AI 資料集 | Hugging Face `https://huggingface.co/api/datasets?search=` | |
| 網頁存檔 | Wayback `https://archive.org/wayback/available?url=` | |
| 科技新聞 | Hacker News `https://hacker-news.firebaseio.com/v0/topstories.json` | |
| GitHub | `https://api.github.com/search/repositories?q=` | shell 也能打；未登入每小時 60 次 |

撈不到或要金鑰：
- **維基百科／Wikidata 的 API 都不通**（url_not_found）；只能 WebFetch 一般條目頁 `https://zh.wikipedia.org/wiki/{條目}`。
- **地理編碼**（Nominatim、Photon、Overpass）被擋；需要地址轉座標時用瀏覽器，或臺灣地址請 Kai 用 TGOS。
- 被 robots 擋：Open-Meteo、CoinGecko、Open Library、arXiv、PubMed、clinicaltrials.gov、wttr.in。GDELT 常 server error。
- 要金鑰：日本 e-Stat（免費 appId）、REST Countries（v5 起要註冊）、Semantic Scholar（建議申請）。

## 五之二、第二輪實測的重點端點（2026-11-27）

臺灣財經（免金鑰、可直撈）：
- 財政資訊中心營業登記：`https://eip.fia.gov.tw/OAI/api/businessRegistration/{統編}`
- 集保股權分散表（每週，約 2.4 MB CSV）：`https://opendata.tdcc.com.tw/getOD.ashx?id=1-5`
- 證交所上市公司基本資料：`https://openapi.twse.com.tw/v1/opendata/t187ap03_L`（MOPS 被擋時的替代）
- 期交所 OpenAPI：swagger.json 可撈；大型報表回二進位，挑小端點
- 中油牌價 XML、NCDR 示警 CAP feed、NLSC WMTS、中央社／公視／報導者 RSS 可直撈；食藥署開放資料回 zip 要解壓
- g0v 採購 API 已搬到 `https://pcc-api.openfun.app/`
- 仍被擋：央行 cpx API、內政部不動產平臺、關務署、國貿署、勞動部、經濟部統計處、農業部、高公局、NCC、能源署、CNS

資安與工程：
- CISA 網站被擋，改用官方 GitHub：`cisagov/kev-data`（已遭利用漏洞清單）、`cisagov/CSAF`（工控公告）
- NVIDIA 資安公告自 2026-10 起只發在 GitHub `nvidia/product-security`
- OSV 漏洞 API、Chrome VersionHistory API、PyPI／npm 可直撈；crates.io 要帶 User-Agent
- IEEE OUI CSV、APNIC delegated 檔 WebFetch 讀成二進位；LMArena 回舊快取，數字不可信

國際：
- 可直撈：US Treasury FiscalData、BIS SDMX、Bank of England IADB、ONS、日本銀行時系列、気象庁 JSON、韓國 ECOS（sample key 限 10 筆）、HKMA、香港天文台、data.gov.hk、data.gov.sg、ILOSTAT、UniProt、Europe PMC、Ensembl、UN WPP、UNESCO UIS、Coinbase、Kraken
- 被擋：BLS、weather.gov、ClinicalTrials、PubChem、RCSB、Zenodo、Stooq、Binance、中國國家統計局、SingStat、FAOSTAT、CelesTrak、OpenSky；Census 與 EIA 要金鑰
- 臺灣是否收錄：IMF、BIS、WTO（Chinese Taipei）、OWID、V-Dem 有；World Bank、WHO、UN SDG、ILO、Comtrade 沒有；FAO、UNCTAD、UN 人口推估列在「Taiwan Province of China」

科技巨頭：
- 美股上市公司財報一律走 SEC：`https://data.sec.gov/submissions/CIK{10位}.json`。SpaceX 已上市（Nasdaq: SPCX，CIK 0001181412）
- SpaceX 官方沒有免金鑰機器端點；發射排程用 Launch Library 2（第三方，C 級）；社群 r/SpaceX API 已封存
- Google：`https://status.cloud.google.com/incidents.json`、Chrome VersionHistory、`https://trends.google.com/trending/rss?geo=TW`、OSV；Data Commons 要金鑰
- 狀態頁：AWS `https://status.aws.amazon.com/rss/all.rss`、Azure 狀態 RSS、Cloudflare `https://www.cloudflarestatus.com/api/v2/summary.json`；AWS IP 範圍 `https://ip-ranges.amazonaws.com/ip-ranges.json`
- App Store 排行 RSS：`https://rss.marketingtools.apple.com/api/v2/tw/apps/top-free/10/apps.json`
- 被擋或失敗：Microsoft MSRC API、GitHub 狀態頁、Netflix Top 10、Wikimedia 瀏覽量、iTunes 搜尋、Steam、AlphaFold

## 五之三、人文與基礎科學（2026-11-27 實測）

- 可直撈：Particle Data Group API、INSPIRE-HEP、NASA Exoplanet TAP、JPL SBDB、WoRMS、The Met、Cleveland Museum、V&A、Rijksmuseum 新版 `data.rijksmuseum.nl`（免金鑰）、CBETA API、Sefaria、SuttaCentral、quran.com、zbMATH Open、Glottolog、HathiTrust、Pleiades；教育部國語辭典與 TaiEOL 的 HTML 頁
- 被擋但 GitHub 有整包（shell 可下載）：OEIS `oeis/oeisdata`、CBETA `cbeta-org/xml-p5`、Sefaria、Perseus `PerseusDL`、Pleiades、Unicode CLDR、萌典 `moedict-data`
- 被擋：NCBI Datasets、ChecklistBank、iNaturalist、MusicBrainz、LMFDB、MAST、SDSS、CERN Open Data、ctext、SIMBAD、VizieR、Minor Planet Center、Art Institute of Chicago、UK National Archives、loc.gov、web.archive.org（整站）、Open Context、全國宗教資訊網、國史館

## 五之四、缺口補強（2026-11-27，五種方法交叉找出）

- 基準資料可直撈：IANA 時區資料庫（也在 GitHub `eggert/tz`）、GLEIF LEI API、ISO 4217 貨幣代碼（SIX XML）、ROR、DataCite、W3C API、Common Crawl、中華郵政郵遞區號下載
- 臺灣行事曆：人事總處辦公日曆表與停班停課頁雲端被擋；改用 GitHub `TaiwanCalendar`（C 級，源自人事總處）或瀏覽器。全球假日用 GitHub `python-holidays`
- 醫藥營養：RxNorm／RxNav、MeSH、ChEMBL 可直撈；ICD-11 API 要免費金鑰；USDA FoodData Central 連線錯誤
- 出口管制與制裁：美國 Consolidated Screening List（含 BIS Entity List）、歐盟制裁名單可直撈；OFAC、eCFR 回 client_error；聯合國安理會名單轉址過長抓不到
- 工程會用：歐盟漏洞資料庫 EUVD、OpenSSL 公告、IEEE 802.1、ECHA 高關注物質清單、pci.ids、TOP500、MDN browser-compat-data（GitHub）可取；Linux 核心漏洞庫被擋
- 其他可直撈：IAEA PRIS 核電、Smithsonian 全球火山、SILSO 太陽黑子、FIDE、美國公債殖利率曲線、領事局簽證頁、data.gouv.fr
- 被擋：Nobel Prize API、HDX、data.gov.uk、SIPRI、UCDP、UN Treaty Collection、WOAH、Open Library、NOAA Mauna Loa CO₂、NASA GISTEMP、FEC、ITIS、TWNIC

## 六、找不到時：大型清單

這些都在 GitHub，**shell 可直接 curl 下來 grep**：

- public-apis（約 2,500 個 API，標註是否要金鑰）：`https://raw.githubusercontent.com/public-apis/public-apis/master/README.md`
  篩免金鑰：表格第三欄 Auth 為 `No` 的列。
- awesome-public-datasets（約 1,100 個資料集，依領域）：`https://raw.githubusercontent.com/awesomedata/awesome-public-datasets/master/README.rst`
- 臺灣環境資料（每個來源附實測撈法與踩坑）：`https://raw.githubusercontent.com/thc1006/awesome-taiwan-environmental-data/main/RECIPES.md`
- 臺灣公司・標案・訴訟：`https://raw.githubusercontent.com/lun916/awesome-taiwan-business-data/main/README.md`
- 臺灣生物多樣性 API（TaiCOL、TaiBIF、TBN）：`https://raw.githubusercontent.com/TaiBIF/awesome-taiwan-biodiversity-web-api/master/README.md`
- 臺灣政府開放資料平臺總表（較舊）：`https://raw.githubusercontent.com/onlinemad/awesome-opendata-taiwan-gov/master/README.md`
- GitHub 搜尋：`https://api.github.com/search/repositories?q={關鍵字}&sort=stars`

## Google Books API（2026-11-28 實測，需金鑰）

- 端點：`https://www.googleapis.com/books/v1/volumes?q={query}&country=TW`；單本用 `/volumes/{volumeId}`。
- 金鑰放在 `X-Goog-Api-Key` 標頭。在 Claude 雲端環境用「網路密鑰」掛在 `www.googleapis.com`，session 內看不到金鑰，也不用另外開網域。只有掛了密鑰的那個環境能用。
- 不帶金鑰回 429（匿名額度是 0，不是真的用完）。
- 從雲端呼叫一定要帶 `country`，否則回 403（判斷不出地區）。
- 查詢語法：`intitle:`、`inauthor:`、`inpublisher:`、`subject:`、`isbn:`。
- `maxResults` 實際上限 20（文件寫 40）；41 以上回 400。
- `totalItems` 是估計值，翻頁時會變；要翻到 `items` 為空為止，`startIndex` 到 500 多就沒有結果。
- `langRestrict` 幾乎無效，繁體書的 `language` 常標成 `zh-CN`，要自己看內容篩。
- 查不存在的 volume id 回 503，不是 404。
- 沒有全文：`filter=full` 只回可完整閱讀的書，但給的是 `books.google.com.tw` 與 `play.google.com` 的連結，要另外開這兩個網域才抓得到。
- 個人書架與畫線（`mylibrary`）要 OAuth，金鑰不行。
- **書內句子搜尋可用（實測）**：`q="整句話"`，一定要加引號。英文與中文各兩句都找到原書，`searchInfo.textSnippet` 是內文片段（前後約一百字，搜尋詞以 `<b>` 標出），不是簡介。繁體查得到簡體版。中文不加引號會被拆成詞比對，結果變差。
- 原書不一定排第一，引用那句話的書常排在前面，要自己再篩。片段沒有頁碼或章節。
- 連續 20 次請求全部成功，每次約 0.4 到 0.8 秒；額度以專案計，同專案的金鑰共用。每日上限的實際數字未核對，以主控台配額頁為準。
- 公版書全文不適合從這裡自動取得：下載連結會轉址到其他網域，且多數書沒有 PDF／EPUB 連結（此項為判斷，未實測）。要全文改用 Project Gutenberg 或 Internet Archive。
