# 2026-12-03 公共交通營運研究

Mode A，基準為乾淨的 Orca 隔離工作樹 `058a21bb`，與安全 fetch 後的 `origin/main` 一致。本輪核讀六個具名部署，涵蓋客服、現場交接及調度。成果來自部署方或導入方公開報告，本庫未獨立重現。

## 逐案判定

### [UC-744](../cases/744-southeastern-incident-report.md) Southeastern 用代理整理鐵路重大事件報告（合格）

- 已上線的 Major Incident Report Generator 讀取 ServiceNow CSM 案件資料，整理重大事件報告供內部主管閱讀。
- UP3 回報，報告產製時間從 96 小時降至 4 分鐘，首個代理於三週內上線。 [UP3 的 Southeastern 部署回顧](https://up3.co.uk/customer-stories/southeasterns-ai-agent-live-in-3-weeks/)
- 原文未公布量測期間、事件樣本、完整性錯誤率或報告發送的核准設定。另五個構想在報告中列為開發中。
- 與同專題的 UC-749 分開：本案將既有客服紀錄整理成事後報告，UC-749 持續模擬正在運行的班次以提示調度員。

### [UC-745](../cases/745-nj-transit-access-link-cancellations.md) NJ TRANSIT 用語音代理查詢及取消無障礙接送（合格）

- Access Link 將電話代理接入既有系統，自動處理既有接送的車況查詢與取消。較複雜的來電由人員處理。
- Replicant 回報每週自動處理約 12,000 通電話，上線首月內，無須真人處理的自動通話等待時間降至零。 [Replicant 的 NJ TRANSIT 導入報告](https://www.replicant.com/blog/new-jersey-transit-brings-rapid-service-to-paratransit-riders-with-replicant)
- 12,000 通包含代理處理的通話，原文未列各意圖的細項或取消錯誤率。零等待限於無須真人的自動通話。
- UC-738 的語音代理提交車損理賠報案，本案的交易是取消既有接送預約。

### [UC-746](../cases/746-thsrc-lost-property-intake.md) 台灣高鐵用數位客服受理遺失物報失（合格）

- 數位客服理解自然語言並導入個人服務流程。旅客逐步登記及確認資料後取得報失單號，後續可查詢協尋進度。高鐵另端記錄拾獲物、比對並通知領取。
- 台灣高鐵回報，2024 年的物品自助報失與協尋服務量比 2023 年提升 85%。 [台灣高鐵 2024 年永續報告書](https://www.thsrc.com.tw/Corp/47d838f6-dc86-4860-94d8-3e2d663ff82c/assets/cf20a7e3-b0a8-4199-ab98-85028ae05113.pdf#page=42)
- 這是服務量的年增幅，原文未說明找回率、更未單獨估算 AI 貢獻。當年同步透過專線語音與服務小卡推廣，來源未交代物品比對的自動化程度。
- UC-139 在公開清單搜尋失物候選，本案由鐵路業者受理旅客報失並提供可追蹤的案件單號。UC-284 處理航空行李延誤後的費用申請。

### [UC-747](../cases/747-emt-madrid-ticket-classification.md) EMT Madrid 用代理分類旅客工單並建議回覆（合格）

- Virtual Desk 在 watsonx 上建置流程，將旅客的問題自動分類並提出標準回覆，EMT 人員可按個案調整。範圍包含公車及 Bicimad 共享單車服務。
- EMT 技術主管的公開簡報回報，系統讓客服人員的回覆更一致，並改善事件處理時間，簡報未列改善幅度。 [EMT 技術主管的專案簡報](https://capitaldigital.madrid.es/html5Upload/server/php/files/ppt/laiacomoelementotransformadordelamovilidadurbanadeldatoalaexperienciudadana.pdf#page=6)
- 公開資料未列各類案件的處理分母、錯分率、自動寄送比例或逐案覆核規則。營運成效限於具體客服流程。
- UC-748 將營運回報送到 CRM 與現場團隊，本案聚焦客服分類及人員調整回覆。

### [UC-748](../cases/748-transjakarta-field-report-routing.md) TransJakarta 用 TARA 分流公車營運回報（合格）

- 雅加達公車營運方部署 TARA，回答乘客路線、時刻等問題，並分類乘客訊息，把營運回報轉到該公司的 CRM 與現場團隊。
- BytePlus 回報，乘客可在約一分鐘取得有脈絡的回答。上線前人工客服回答路線、時刻及服務更新等問題約需一小時。 [BytePlus 的 TransJakarta 導入報告](https://www.byteplus.com/vi/case-study/transjakarta)
- 一分鐘是回覆時間，原文未公布現場解決時間、測量樣本、計算方式或轉派正確率。兩個時間來自供應商敘述。
- UC-747 調整客服回覆，本案以分類結果驅動內部與現場交接。

### [UC-749](../cases/749-deutsche-bahn-live-dispatch.md) 德國鐵路用 KI-Dispo 模擬班次衝突並提示調度員（合格）

- KI-Dispo 根據正在營運的班次持續模擬，遇到可能衝突時通知調度員，並提供可查看預測影響的處置建議。調度員作最後決定。 [Deutsche Bahn 2025 年年報](https://ibir.deutschebahn.com/2025/de/zusammengefasster-lagebericht/strategie/digitalisierung-und-technik/) · [部署方技術說明](https://www.deutschebahn.com/en/artificial_intelligence-6935068)
- Deutsche Bahn 回報，2022 年在 Stuttgart、Rhein-Main 和 München 的 S-Bahn 使用這項技術，當年避免超過 58,000 分鐘的延誤。 [Deutsche Bahn 2022 年整合報告](https://www1.deutschebahn.com/resource/blob/10431118/7022b1241d1c0b4322ae6c752157c263/Integrierter-Bericht_Download-data.pdf#page=62)
- 報告未公開反事實比較方法、每路網的分母或結果分布。此案例記錄持續感知、模擬和告警的調度輔助，調度決策由人員負責。
- 與同專題的 UC-744 分開：本案在班次仍運行時主動提示潛在衝突，UC-744 整理重大事件紀錄供內部閱讀。

## 去重與排除

- Access Link 的取消會更動既有接送預約，台灣高鐵的數位客服會收集報失資料並取號。兩者有不同的業務狀態及人員接手點。其他有相近取消流程的無障礙運輸部署保留為後續線索。
- EMT Madrid 分類工單並提供由客服人員調整的回覆，TransJakarta 將營運事項送至 CRM 及現場團隊。Southeastern 產製內部重大事件報告，Deutsche Bahn 依即時資料模擬潛在衝突並由調度員裁決。
- 獨立來源審查後，EMT Madrid 保留市府簡報支持的定性結果。Talgo 來源可辨識 SophIA 功能，但目前證據不足以把車隊或維修成效歸因給 SophIA。Southeastern 另外五個仍在開發的構想不列入。
- 使用 `candidate-source-scan.py` 和 `pr-candidate-scan.py --all-open` 核對基準 631 個案例與補充檔，以及 14 個開放 PR 的 41 個案例與補充檔，未發現本輪來源網址或案例 ID 碰撞。

## 驗收

- 六案的 11 個原始與補充連結均以 HTTP GET 取得 200。各案成果與限制皆逐案對照原文。
- 本機實測桌面 1440 px 及 390 px 手機視窗可搜尋六案、套用實作門檻、用鍵盤從空結果回到搜尋、讀取 UC-746 的證據並開啟台灣高鐵原文。瀏覽器返回保留搜尋，案例直鏈重載成功。截圖保存在工作樹外。
- `node --test tests/*.test.cjs` 通過 956 項。以 `scripts/preview.py` 重建 catalog、corpus 及歷史稽核摘要，`scripts/check_corpus_bundle.py` 驗證 638 個案源檔逐位元一致。

## 2,000 筆成長雷達

- **進度**　主要案例頁 628 → 634，增量帳本有效合格判定 28 → 34，本輪合格 +6。全庫合格總數待對帳。2026-10-22 全庫歷史快照為 370／2,000。依每個主要案例頁最多計一案，現行至少尚差 1,366 筆。
- **增速與瓶頸**　連同本輪，最近三次策展內容批次各新增 6 筆合格，期間另交付一輪補審佇列。逐案核對來源、代理權限與指標口徑仍是收錄瓶頸。基準主線 QA 與 Pages 成功。
- **盲區**　基準 628 個主要案例頁的全文詞彙掃描命中「摘要」259 頁、「郵件」137 頁、「程式」213 頁、「公共交通」及「冷鏈」各 0 頁。字面統計可能重疊或漏掉同義詞。
- **下一輪 Mode A**　先攻冷鏈運輸異常。第一步以具名承運方或貨主的原始紀錄，查溫度偏離、可執行的通知與人工接手，核對容易混入的預約成果與溫控成果。第二個待攻領域是都市供水漏損告警與維修派工，先與既有公用事業專題做去重。
