# 權威機構的官方 MCP 伺服器

調查日期 2026-11-28。只把**機構自己營運或發布**的列為官方（在機構網域、官方 GitHub 組織，或官網公告）。端點依官方資料登錄，**沒有實際連線測試**。這個領域變動很快，「沒找到」不代表機構正式表示沒有。

有託管端點的官方伺服器，若該來源已在 `catalog.json`，端點也寫在該筆的 `mcp` 欄位。

## 官方，有託管端點

| 機構 | 端點 | 狀態 | 內容 |
|---|---|---|---|
| U.S. Government Publishing Office (GPO) — GovInfo | `https://api.govinfo.gov/mcp` | 預覽／測試版・需 API 金鑰 | GovInfo 全部聯邦出版品（國會文件、聯邦公報、CFR、法院意見等）的搜尋與 package/granule 描述、下載連結（需 api.data.gov 金鑰放 x-api-key）。 [證據](https://www.govinfo.gov/features/mcp-public-preview) |
| Federal Reserve Bank of St. Louis — FRED | `https://mcp.stlouisfed.org` | 已上線・需帳號登入 | 官方 FRED MCP Connector：搜尋 80 萬+ 總經序列、取 metadata 與觀測值、產生下載連結與圖表（需免費 FRED MCP 帳號經 Okta 登入授權）。 [證據](https://fred.stlouisfed.org/help/data/connecting-fred-to-ai-services/FRED-MCP-Connector) |
| World Bank — Data360 | `https://maimcpext.worldbank.org/ext/data360/mcp` | 已上線・驗證方式未確認 | 世界銀行 Data360 平臺指標與資料集搜尋、時間序列、代碼表、國家比較與 Vega-Lite 圖表（涵蓋 WDI 等）。 [證據](https://worldbank.github.io/data360-mcp) |
| India Ministry of Statistics and Programme Implementation (MoSPI / NSO) — eSankhyiki | `https://mcp.mospi.gov.in` | 預覽／測試版・驗證方式未確認 | 印度國家統計局 eSankhyiki 官方統計（PLFS 勞動力、CPI、WPI、IIP、國民所得、ASI 等，已擴至 21 項產品）的資料集、指標、metadata 查詢。 [證據](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2224472&amp=&lang=1&amp=&reg=3) |
| Central Statistical Bureau of Latvia (CSP) — PX-Web 總體統計 | `https://mcp-px.stat.gov.lv/mcp` | 已上線・免金鑰 | 拉脫維亞中央統計局 1,000+ 張統計表（人口、經濟、勞動、教育、環境，1920 年至今），CC BY 4.0、免金鑰。 [證據](https://mcp.stat.gov.lv/) |
| Central Statistical Bureau of Latvia (CSP) — 對外貿易 | `https://mcp-ft.stat.gov.lv/mcp` | 已上線・免金鑰 | 拉脫維亞進出口統計（依夥伴國、HS/CN 商品碼、年/月），金額歐元、重量公斤。 [證據](https://mcp.stat.gov.lv/) |
| Central Statistical Bureau of Latvia (CSP) — 人力資本分析 | `https://mcp-hc.stat.gov.lv/mcp` | 已上線・免金鑰 | 拉脫維亞 4 個求職網職缺資料，含雇主、ISCO/ESCO 職業技能分類、薪資與地理分布分析。 [證據](https://mcp.stat.gov.lv/) |
| INSEE (InseeFrLab) — mcp_diffusion | `https://mcpdiffusion.lab.sspcloud.fr/mcp` | 預覽／測試版・驗證方式未確認 | INSEE 創新實驗室發布的 12 個工具（RMES SPARQL、MELODI、insee.fr），但自稱 beta、非正式支援產品、資料為靜態快照。 [證據](https://github.com/InseeFrLab/mcp_diffusion) |
| Google Data Commons | `https://api.datacommons.org/mcp` | 已上線・需 API 金鑰 | Data Commons 全球公開統計（人口、經濟、健康、氣候等）的查詢與時間序列。 [證據](https://developers.googleblog.com/en/access-public-data-insights-faster-data-commons-mcp-is-now-hosted-on-google-cloud/) |
| Allen Institute for AI (Semantic Scholar / Asta) | `https://asta-tools.allen.ai/mcp/v1` | 已上線・需 API 金鑰 | Ai2 Asta Scientific Corpus Tool，搜尋與擷取 Semantic Scholar 學術論文、作者與引用。 [證據](https://allenai.org/asta/resources/mcp) |
| Sefaria | `https://developers.sefaria.org/mcp` | 已上線・免金鑰 | Sefaria 開發者文件 MCP；另有 Texts MCP（http://chat.sefaria.org/mcp/）可查猶太典籍全文。 [證據](https://developers.sefaria.org/docs/the-sefaria-mcp) |
| Hugging Face | `https://huggingface.co/mcp` | 已上線・需帳號登入 | Hugging Face Hub 模型、資料集、Spaces、論文與文件搜尋。 [證據](https://huggingface.co/docs/hub/agents-mcp) |
| Microsoft Learn | `https://learn.microsoft.com/api/mcp` | 已上線・免金鑰 | Microsoft Learn 官方文件搜尋、全文擷取與程式碼範例搜尋。 [證據](https://learn.microsoft.com/en-us/training/support/mcp-developer-reference) |
| Anthropic | `https://platform.claude.com/docs/mcp` | 已上線・免金鑰 | Claude API／SDK／Managed Agents 文件搜尋、導覽、全文與 API 端點說明。 [證據](https://www.developersdigest.tech/mcp-servers/anthropic-claude-platform-docs) |
| OpenAI | `https://developers.openai.com/mcp` | 已上線・免金鑰 | OpenAI 開發者文件（API、Codex、Apps SDK 等）搜尋與讀取。 [證據](https://developers.openai.com/learn/docs-mcp) |
| Google (Developer Knowledge) | `https://developerknowledge.googleapis.com/mcp` | 已上線・需 API 金鑰 | Google 公開開發者文件（Firebase、Google Cloud、Android、Maps 等）搜尋、取文件與問答。 [證據](https://developers.google.com/knowledge/mcp) |
| Amazon Web Services (AWS Knowledge) | `https://knowledge-mcp.global.api.aws` | 已上線・免金鑰 | AWS 官方文件、部落格、What's New、區域可用性等知識搜尋與讀取，免 AWS 帳號。 [證據](https://awslabs.github.io/mcp/servers/aws-knowledge-mcp-server) |
| Cloudflare (Documentation) | `https://docs.mcp.cloudflare.com/mcp` | 已上線・驗證方式未確認 | Cloudflare 開發者文件搜尋。 [證據](https://developers.cloudflare.com/agents/model-context-protocol/cloudflare/servers-for-cloudflare/) |
| GitHub | `https://api.githubcopilot.com/mcp/` | 已上線・需帳號登入 | GitHub repo、issue、PR、程式碼搜尋、Actions 與安全公告等。 [證據](https://docs.github.com/en/copilot/how-tos/provide-context/use-mcp-in-your-ide/set-up-the-github-mcp-server) |
| Mozilla MDN | `https://mcp.mdn.mozilla.net/` | 預覽／測試版・免金鑰 | MDN 網頁技術文件搜尋、全文與瀏覽器相容性資料（實驗性，可能撤回）。 [證據](https://developer.mozilla.org/en-US/mcp) |
| Google Maps Platform (Grounding Lite) | `https://mapstools.googleapis.com/mcp` | 已上線・需 API 金鑰 | Google 地點搜尋、沿路搜尋、天氣／空品、路線計算與地名解析。 [證據](https://developers.google.com/maps/ai/grounding-lite/reference/mcp) |
| NVIDIA (CUDA docs / Nsight AI) | `https://api.copilot.nsight.ngc.nvidia.com/mcp/cuda-docs` | 已上線・需帳號登入 | CUDA 官方文件與範例程式的語意搜尋。 [證據](https://developer.nvidia.com/nsight-ai) |
| data.gouv.fr（法國政府） | `https://mcp.data.gouv.fr/mcp` | 已上線・免金鑰 | 搜尋與分析法國國家開放資料平臺的資料集 |

## 官方，但只能自架或端點未確認

| 機構 | 位置 | 狀態 | 內容 |
|---|---|---|---|
| U.S. Census Bureau | [repo](https://github.com/uscensusbureau/us-census-bureau-data-api-mcp) | 僅能自架・需 API 金鑰 | 人口普查局官方 Data API MCP（beta），以 Docker 本機執行查詢 ACS 等 Census API 資料，需 CENSUS_API_KEY。 [證據](https://fedscoop.com/federal-goverment-mcp-improve-ai-access-public-data/) |
| Statistics Korea / 국가데이터처 — KOSIS | 未確認 | 預覽／測試版・驗證方式未確認 | KOSIS MCP 試辦服務：以自然語言從約 1,360 項國家核定統計、26 萬張表產生客製統計表（2027 年正式上線，端點見官方設定指南）。 [證據](https://kosis.kr/serviceInfo/noticeDetail.do;jsessionid=Ji0TUY4uUB1SwI3f8hsobmSxPLvZ_Kd-CbjVZuRu.esvwas1_S11?boardIdx=2553) |
| U.S. GSA Technology Transformation Services — USASpending demo | [repo](https://github.com/GSA-TTS/usa-spending-mcp-server-DEMO) | 僅能自架・需帳號登入 | GSA TTS 的 USAspending 聯邦支出資料 MCP 概念驗證（stdio/HTTP，login.gov OIDC），僅示範用途。 [證據](https://chatforest.com/reviews/government-public-sector-mcp-servers/) |
| Japan Digital Agency (デジタル庁) — 法令MCP | 未確認 | 狀態不明・驗證方式未確認 | デジタル庁在法令 API 黑客松（2025/12–2026/3）中試驗性提供的法令 MCP，僅限參賽者、未公開端點。 [證據](https://www.digital.go.jp/news/bb600dd7-d3a6-44a1-8138-b7bba052ac9c) |
| Cloudflare (Radar) | 未確認 | 狀態不明・需帳號登入 | Cloudflare Radar 網際網路流量、攻擊、BGP 與網域排名等趨勢資料（官方 repo 有 apps/radar；目前官方伺服器清單頁未列，端點未確認）。 [證據](https://glama.ai/mcp/servers/@cloudflare/mcp-server-cloudflare/blob/f9f0bb656f9e5e4614f92289d1bafd4dcb711ba3/apps/radar/README.md) |
| Wolfram Research | 未確認 | 已上線・驗證方式未確認 | Wolfram Language 計算與 Wolfram|Alpha 策展知識庫（Wolfram MCP Cloud，個人少量免費）；端點未取得。 [證據](https://www.wolfram.com/artificial-intelligence/mcp-service/) |
| Wikimedia Deutschland (Wikidata) | 未確認 | 狀態不明・驗證方式未確認 | Wikidata 實體搜尋（向量資料庫）、API 與 SPARQL 查詢工具；Wikidata:MCP 頁說明，公開端點未取得。 [證據](https://www.wikidata.org/wiki/Wikidata:MCP) |
| Docker | [repo](https://github.com/docker/hub-mcp) | 僅能自架・需 API 金鑰 | Docker Hub 映像、repo 與標籤搜尋與查詢（公開 repo 可免憑證）。 [證據](https://docs.docker.com/docker-hub/mcp-server.md) |

## 查過、沒找到官方 MCP 的機構

**政府與國際組織：** 英國 ONS、巴西 IBGE、以色列、印尼 BPS、Eurostat、ECB、IMF、OECD、聯合國各機構、Congress.gov、SEC、NASA、NOAA、USGS、FDA、data.gov、加拿大 StatCan、澳洲 ABS、日本 e-Stat、新加坡、香港、臺灣、德國 Destatis、荷蘭 CBS、北歐各國統計局。

**科學、文化與標準：** Crossref、OpenAlex、arXiv、PubMed/NCBI、Europe PMC、EMBL-EBI（官方表示評估中）、NASA Earthdata、Copernicus、GBIF、Zenodo、DataCite、ORCID、ClinicalTrials.gov、GLEIF、IETF、OSV、Smithsonian、Rijksmuseum、Internet Archive、Britannica。

## 第三方包裝（非官方）

社群或公司替權威機構的資料做的 MCP 伺服器。權威度比照 C 級：好用，但不是機構本身提供，使用前自行評估。

| 對應機構 | 位置 | 說明 |
|---|---|---|
| USAFacts (non-profit, not government) | `https://data.mcp.usafacts.org/mcp` | 非營利 USAFacts 彙整 20+ 美國政府來源（BLS、Census、CDC、FEC、Treasury、USASpending）的經濟資料，beta、免金鑰。 |
| U.S. GPO GovInfo (third-party wrapper) | [repo](https://github.com/Travis-Prall/govinfo-mcp) | 社群版 GovInfo API 包裝。 |
| U.S. federal open data (40+ APIs aggregator) | [repo](https://github.com/lzinga/us-gov-open-data-mcp) | 社群彙整 40+ 美國政府 API（多數免金鑰），含 USGS、FDA、BLS、Treasury 等。 |
| Library of Congress — Congress.gov (third-party) | `https://congressmcp.lawgiver.ai` | 社群版 Congress.gov 法案、議員、投票資料 MCP，另有託管版。 |
| European Parliament (third-party) | [repo](https://github.com/Hack23/European-Parliament-MCP-Server) | Hack23 開發的歐洲議會開放資料（議員、投票、文件）MCP。 |
| U.S. Census Bureau (third-party) | [repo](https://github.com/brockwebb/open-census-mcp-server) | 社群版 Census 資料查詢 MCP。 |
| U.S. FEC (third-party) | [repo](https://github.com/sh-patterson/fec-mcp-server) | 社群版 FEC 競選財務資料 MCP。 |
| U.S. Federal Register (third-party) | [repo](https://github.com/aml25/federal-register-mcp) | 社群版聯邦公報文件搜尋 MCP（stdio/HTTP，免金鑰）。 |
| U.S. data.gov (third-party) | [repo](https://github.com/melaodoidao/datagov-mcp-server) | 社群版 data.gov CKAN 資料集搜尋 MCP。 |
| Japan e-Stat (third-party) | [repo](https://github.com/cygkichi/estat-mcp-server) | 社群版 e-Stat 政府統計查詢 MCP（需 e-Stat appId）。 |
| World Bank (third-party) | [repo](https://github.com/llnormll/world-bank-data-mcp) | 社群版 World Bank Data360 API 包裝。 |
| IMF (third-party) | [repo](https://github.com/c-cf/imf-data-mcp) | 社群版 IMF 資料（IFS 等）MCP。 |
| UNICEF (third-party, experimental) | [repo](https://github.com/jpazvd/unicefstats-mcp) | 個人維護、明言非 UNICEF 官方的 UNICEF SDMX 兒童指標 MCP（stdio/SSE）。 |
| European Central Bank (third-party) | [repo](https://github.com/scka-de/ecb-mcp) | 社群版 ECB Data Portal 匯率、利率、通膨序列 MCP。 |
| U.S. FDA openFDA (third-party) | [repo](https://github.com/cyanheads/openfda-mcp-server) | 社群版 openFDA 藥品、器材、食品不良事件與召回 MCP。 |
| Government of Canada open data (third-party) | [repo](https://github.com/krunal16-c/gov-ca-mcp) | 社群版加拿大政府開放資料 MCP。 |
| National Statistical Office of Thailand (third-party) | [repo](https://github.com/aard-ai/tnso-mcp-server) | aard-ai 研究用泰國 NSO SDMX 包裝（自稱研究成品、勿作資料存取用）。 |
| Istat Italy (third-party, onData) |  | 義大利公民組織 onData 開發的 Istat SDMX 統計 MCP。 |
| UK ONS (third-party) |  | 社群版 ONS 資料集與時間序列 MCP（dwain-barnes）。 |
| Brazil IBGE (third-party) |  | 社群版 IBGE 統計與地理 API MCP（SidneyBissoli）。 |
| Israel data.gov.il (third-party) |  | 社群版以色列政府開放資料 CKAN MCP（DavidOsher）。 |
| BPS Statistics Indonesia (third-party) |  | 社群版印尼中央統計局 BPS WebAPI MCP（setiapam）。 |
| Eurostat (third-party) |  | 社群版 Eurostat 統計 MCP（cyanheads，已列於官方 MCP Registry）。 |
| GOV.UK (third-party) | [repo](https://github.com/Stealth-Labs-LTD/GovUK-MCP) | 社群版 GOV.UK 內容搜尋、機關與郵遞區號查詢 MCP。 |
| Taiwan data.gov.tw (third-party) |  | 社群版以 Cloudflare Workers AutoRAG 搜尋臺灣政府開放資料的遠端 MCP（funtuan）。 |
| Crossref |  | 第三方：Crossref DOI 與學術文獻 metadata 搜尋。 |
| OpenAlex |  | 第三方：OpenAlex 論文、作者、機構與引用查詢。 |
| NCBI / NLM (PubMed) |  | 第三方：透過 E-utilities 搜尋 PubMed 文獻與摘要。 |
| arXiv (Cornell) |  | 第三方：搜尋、下載與閱讀 arXiv 論文。 |
| ClinicalTrials.gov (NLM) |  | 第三方：ClinicalTrials.gov 臨床試驗搜尋與研究詳情。 |
| GBIF |  | 第三方：GBIF 物種與出現紀錄查詢。 |
| NASA Earthdata |  | 第三方（Datalayer）：搜尋 NASA Earthdata 資料集與檔案。 |
| Copernicus |  | 第三方：Copernicus 地球觀測資料搜尋與下載。 |
| Smithsonian Institution |  | 第三方：Smithsonian Open Access 館藏搜尋。 |
| Rijksmuseum |  | 第三方：Rijksmuseum 館藏作品搜尋與圖像。 |
| Internet Archive |  | 第三方：Internet Archive 館藏與 Wayback 查詢。 |
| Wikipedia (Wikimedia) | [repo](https://github.com/Rudra-ravi/wikipedia-mcp) | 第三方：Wikipedia 條目搜尋、摘要與全文。 |
| U.S. SEC (EDGAR) |  | 第三方：EDGAR 公司申報與 XBRL 財務資料查詢。 |
| GLEIF |  | 第三方：GLEIF 公開 API 查 LEI 法人資料。 |
| OSV.dev (Google/OpenSSF) | [repo](https://github.com/StacklokLabs/osv-mcp) | 第三方（Stacklok）：依套件或 commit 查 OSV 漏洞。 |
| IETF |  | 第三方：RFC 文件搜尋與讀取。 |
| Zenodo (CERN) |  | 第三方：Zenodo 紀錄搜尋與 metadata。 |
| Kaggle | [repo](https://github.com/Galaxy-Dawn/kaggle-mcp) | 第三方：Kaggle 資料集、競賽與筆記本搜尋（另有目錄標示官方 Kaggle MCP，未能驗證）。 |
