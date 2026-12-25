# 待補來源（尚未查證）

查證過官方網址才加入 `catalog.json`。2026-11-28 已把前一版清單的約 300 個候選處理完，剩下這些。

## 查不到確定網址
- 臺灣：教育部常用手語辭典、金漫獎、國家攝影文化中心、博物館名錄、原住民族大辭典、颱風資料庫、環評書件查詢系統、地名資訊服務網、臺灣期刊論文索引、臺灣大百科、交通部公路橋梁設計規範、公共程式碼平臺、國民營養健康調查
- 其他：SEADL、DigiMorph、Tara Oceans 資料入口

## 找不到官方來源
- 奈及利亞、埃及、衣索比亞的官方法規庫（奈及利亞只有民間組織經營的版本）
- 臺灣犯罪統計（發布機關待確認）、政府採購決標的完整資料
- 農民曆宜忌、冰雹等天氣極值的臺灣紀錄
- 中古非洲史的公開資料庫

## 因控制筆數而暫緩
- UCI 自由車、FIS 滑雪、Retrosheet、IFSWF、Temasek、World Digital Library、巴西數位報刊庫
- PRS India、日本法令英譯、MGnify、JAXA、OECD GlobalRecalls、EDH、Syriaca、Imperial War Museums、Computer History Museum

## 網址靠記憶填寫、需優先實測
- 臺灣百年歷史地圖、TAF 全國認證基金會、韓國大法院綜合法律資訊、IntCal
- SDBS、EXFOR、IceCube 資料釋出頁、LiveChart API

## 第四次盲測（2026-11-28）找到的缺口
- 業界標準組織：SAE（含 J3400 充電規格）、ASTM；電動車充電規格 IEC 62196、ISO 15118
- 各國選舉委員會（奈及利亞 INEC 等，非洲尤其缺）、臺灣憲法法庭判決、越南海關統計
- 日本文化財資料庫（文化遺産オンライン、奈良文化財研究所）、Bach digital、西非前殖民史料譯本
- 「現成答案」型來源：各測站氣象極端值（氣象署 CODiS）、Kew WCVP 與植物現況報告、海洋最深點實測紀錄、Drugs@FDA
- 再現性計畫的專屬條目（目前只有 OSF，且歸在心理學）

## 2026-12-23 例行維護找到的候選
- AviList（IOC 世界鳥類名錄的後繼名錄）
- ILO 生成式 AI 職業暴露指數（目前只有論文與互動圖，待釋出分數表）
- 勞動部職類別薪資調查（資料集層級條目）
- LinkedIn Economic Graph、聯準會各分行 AI 調查（尚無固定資料端點）

## 已停止服務、不收
- CIA World Factbook（2026 年 2 月停刊）、Papers with Code 原站（2025 年停站，收的是凍結典藏）

## S 級盤點（2026-11-28）查不到現行官方網址，待補

- 中國第一歷史檔案館
- 孔子博物館（衍聖公府檔案）
- 淡新檔案（臺大圖書館）
- 國立臺灣歷史博物館 典藏網
- 臺灣大百科全書（文化部，原站可能已停止或併入他站）
- 國科會 學術倫理專頁
- 中研院史語所 甲骨文數位典藏
- Grid-India（印度電網調度資料）

## 2026-11-28 實測未成功，待換路再試

- 網站的 robots 規定不允許自動抓取：NCBI E-utilities、GitLab.com API、planet.openstreetmap.org、香港電子版香港法例
- 讀不到該站的 robots 規定（時好時壞或擋海外）：台電機組發電量 JSON、法務部法務統計資訊網、Harvard Dataverse API、WADA 禁用清單、data.gov.tw 部分資料集頁
- 網站回錯誤：國發會人口推估查詢系統、文化部文化統計、農業部農業統計資料查詢、Meteoritical Bulletin、UN Member States 頁
- 轉址到另一網域，需以新網址再測：Cboe VIX 歷史資料（cdn-api.cboe.com）
- 回空白內容：EUR-Lex 的 ELI 網址（歐盟人工智慧法）
- 氣象署開放資料平臺的資料集頁需要 JavaScript，API 需授權碼；顯著有感地震、自動氣象站、雨量站、颱風警報四筆仍經 data.gov.tw，待改指向氣象署 API 並以授權碼實測

## 各國核心來源（2026-12-25 起）

目標：每個國家至少有國家統計機關（VI.12）、央行統計頁（V.2）、官方法規庫或公報（VI.2）三筆。目前約 50 國有條目。

做法：先用搜尋找到機關官網，只開搜尋結果裡出現過的網址（自行組出的網址在雲端會觸發權限詢問）；開頁確認是機關自己的網站才填 `verified`；只有在頁面上看到文件化的 API 才填 `endpoint`。

第一批待補（依人口與資料開放程度挑選）：

- 非洲：CD、TZ、UG、DZ、SD、AO、MZ、CI、CM、MG、SN、ZM、ZW、RW、TN、NE（CI、SN、NE 共用 BCEAO，CM 用 BEAC，區域央行各收一筆）
- 亞洲與中東：MM（統計局已收，缺央行與法規）、IQ、UZ、NP、LK、KZ、KH、JO、AZ、LA、PG、MN、QA、KW、OM、GE
- 歐洲與美洲：SE、NO、DK（統計局已收，缺央行與法規）、FI、RO、BE、PT、GR、CZ、HU、AT、IE、EC、GT、BO、DO

其他已知缺口：貨櫃運價（目錄沒有來源）、美國 CPI 專屬條目（bls.gov 擋自動化連線，目前由 BLS Public Data API 與 FRED 涵蓋）。
