# 2026-11-30 貨運營運研究

Mode A。以乾淨的 Orca 工作樹 `ee875f36` 為基準。逐案讀取公開部署方或供應商原文，核對方法、結果與限制，並比對既有案例與整合中的候選。共六案、六個機構及五個來源發布者。供應商與部署方的數字均依來源原有範圍，本庫未獨立重現。

## 逐案判定

### [UC-732](../cases/732-unotrans-freight-tariff-workbook.md) Unotrans 用 Claude 更新貨運費率表（合格）

- [Tenfold 的 Unotrans 導入紀錄](https://www.usetenfold.ai/case-studies/unotrans)。Tenfold 回報亞洲／中國航線費率更新從 30–45 分鐘降到不到 5 分鐘。首場現場示範包含讀信與產出費率表。
- 公開報告未列計時樣本、錯誤率或覆核是否計入耗時。定價人員確認後才定稿，將核准結果寫入 Salesforce 為計畫。
- UC-048 比較消費品售價，本案產物是供定價人員核實的航線費率表。UC-733 則處理託運方已發出的承運請求。

### [UC-733](../cases/733-ch-robinson-freight-tender-orders.md) C.H. Robinson 把貨運委託郵件轉成整車訂單（合格）

- [C.H. Robinson 的代理部署報告](https://www.chrobinson.com/en-gb/about-us/newsroom/news/2025/ch-robinson-scales-fleet-of-ai-agents-past-30/)。部署方回報建立一筆約 90 秒，每天處理 5,500 筆整車訂單。
- 報告未公布接單錯誤率、例外比率或量測期間。約 90 秒適用於建立訂單，後續找到運力與安排提貨屬其他作業。
- UC-181 的產物為電商出貨標籤準備。此案聚焦託運方委託轉整車訂單，同份報告的報價、分類、排約與追蹤代理合併保留為背景。

### [UC-734](../cases/734-circle-logistics-carrier-booking.md) Circle Logistics 用語音代理媒合貨車並確認承運（合格）

- [HappyRobot 的 Circle Logistics 導入紀錄](https://www.happyrobot.ai/blog/circle-logistics-x-happyrobot-case-study)。供應商回報，18% 的貨運承運安排全程無人介入。
- 報告未列統計期間、各線路占比、錯訂率或承運查核的漏判率。費率上限、夥伴資格及不可自動排程情形需依各團隊制度設定。
- UC-733 把託運方郵件變成訂單，本案與承運商談妥誰承運，以及承運費率與資格。

### [UC-735](../cases/735-cma-cgm-cargo-release-inquiries.md) CMA CGM 用語音代理回覆海運放貨查詢（合格）

- [HappyRobot 的 CMA CGM 導入紀錄](https://www.happyrobot.ai/fr/customer-story/cma-cgm-and-happyrobot-deploying-ai-agents-across-sales-customer-care-and-finance)。供應商回報美國有逾 46% 的此類放貨查詢案件由 AI 代理全程處理。
- 公開報告未提供統計期間、身分驗證方法、錯寄率或清關時間。代理回覆狀態與觸發通知，清關與實際放行由各自權責系統決定。
- UC-331 是消費者追查網購退款；本案處理航商進口放貨查詢及通知。同頁外撥銷售與催款沒有另行收錄。

### [UC-736](../cases/736-jetson-delivery-sms-work-orders.md) Jetson 用雙向簡訊確認貨運末段交付細節（合格）

- [DispatchTrack 的 Jetson 導入報告](https://www.dispatchtrack.com/case-studies/jetson-tv-appliance.pdf)。Jetson 估計以前由電話處理的例行查詢有 70–80% 改由代理處理。供應商另回報更容易在首次交付前取得地址修正。
- 估算母數與期間未公布，亦未公布首次交付成功率的前後數值。門禁資料需限於相關司機和調度人員的使用範圍。
- UC-684 記錄 DPD 客服代理失控。本案是 Jetson 的交付準備，產出供司機使用的工單或備註。

### [UC-737](../cases/737-uber-freight-proof-of-delivery-audit.md) Uber Freight 用代理驗收簽收憑證並觸發付款資格（合格）

- [Uber Freight 的 DocAI 部署報告](https://www.uberfreight.com/en-US/blog/from-paper-to-payment-how-ai-is-automating-uber-freights-core-payment)。部署方回報 DocAI 導入後整體帳單爭議減少 50%。簽收憑證可即時核對付款資格。
- 原文未拆列單憑簽收憑證核驗所減少的爭議，也未交代量測期間、分母、誤核率或銀行入帳時間。原文將擴大至卸貨費收據與發票列為後續方向。
- UC-024 的貨運版本也比對運單與簽收文件，目標是找出缺件並準備開單。此案核驗簽收文件的內容與客戶要求，決定承運商是否符合付款資格。

## 去重與審查

掃描快照涵蓋 14 個開放 PR。新增案例的 ID、來源網址與相關流程未發現重疊。獨立審查後補明 UC-024 的貨運版本、Circle 來源更新日，以及 Uber Freight 爭議數據適用於整體導入。

## 留待與排除

- [DHL 冷鏈溫度警示](https://www.happyrobot.ai/customer-story/dhl)有代理在溫度越界後通知值班人員與內部獎項紀錄。缺少該流程的實際告警數、接手率或個別處置結果。
- [Polaris 跨境報價](https://www.uipath.com/resources/automation-case-studies/polaris-transforms-cross-border-logistics-with-ai-automation)列為開發中。已有的自動化成果無法歸給仍在開發的代理。
- [Expressway Logistics](https://www.nareshkumarconsulting.com/case-studies/expressway-logistics)有上線架構與介面，未交代實際內部報價使用量與成效。報價接件亦與本輪費率研究相鄰，先保留為候選。

## 2,000 筆成長雷達

- **本輪增量**：主要案例頁 616 → 622。增量資格帳本合格 16 → 22、待定維持 2；全庫合格現值未核。最近一次全庫計數快照為 2026-10-22 20:50 的 370／2,000（當時 420 個主要案例頁），當時差 1,630。近三天舊批次有 6 筆進入資格帳本，11/28–29 的 5 筆新頁未納入該帳本。
- **盲區與瓶頸**：基準 616 個案例全文中，字面出現「摘要」257 頁、「郵件」130 頁、「貨運」3 頁，「清關」、「碼頭」、「冷鏈」各 0 頁。這是全文字面訊號。供應商常把跨流程的成果放在一起，逐案辨明代理責任及指標範圍是本輪收錄瓶頸。
- **已開拓／待進攻**：本輪涵蓋費率、接單、運力、放貨、末段配送及簽收稽核。待攻的兩區為公共交通營運與冷鏈異常處置。
- **下一輪 Mode A**：從交通營運者的事件公告、調度交接與旅客通知案例找具名原始部署紀錄。先找出每案的實際作業量或具體例外結果，再掃描既有案例與開放 PR。
