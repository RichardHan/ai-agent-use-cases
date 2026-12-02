# 2026-12-02 保險理賠營運研究

Mode A。基準 `33ed63ee` 是乾淨 Orca 隔離工作樹，與安全 fetch 後的 origin/main 一致。逐案核讀具名部署方或導入方的公開原文，保留指標口徑與人工交接界線。六個部署、五個主要發布者，皆未由本庫獨立重現。

## 逐案判定

### [UC-738](../cases/738-travelers-voice-auto-claim-intake.md) Travelers 用語音代理提交車損報案（合格）

- Travelers 將即時語音模型接上理賠基礎設施、流程編排與內部工具。代理追問事故資料並送出報案，客戶可選擇轉接人工。
- OpenAI 回報，在使用助手的客戶中，85–90% 透過助手完成報案。系統從美國八州擴至全國。 [OpenAI 的 Travelers 導入報告](https://openai.com/index/travelers/)
- 報告未公布統計期間、使用助手的樣本數及誤建案件率。完成報案的比例只涵蓋助手使用者。後續理賠審定與支付另有流程。
- UC-425 由消費者準備旅遊索賠材料，本案由保險公司接聽車損電話並提交首次報案。UC-739 則處理經紀人寄來的專險郵件。

### [UC-739](../cases/739-ascot-specialty-claims-inbox.md) Ascot 從經紀人郵件辨識新報案並建立理賠案件（合格）

- 代理辨識首次損失通知，套用各專險業務線的規則，在 Guidewire 建立理賠案件。規則範圍以外的訊息交給同仁處理。
- Bevaya 回報 85% 可無人介入，Guidewire 開案耗時由兩天縮至二十分鐘，每月約有 925 筆案件自動建檔。 [Bevaya 的 Ascot 導入報告](https://www.bevaya.ai/blog/how-ascot-claims-transformation-started-with-fnol)
- 供應商未交代抽樣期間、各專險險種分母或錯誤分布。時間指 Guidewire 開案，補件索引列在下一階段。
- UC-174 是提交方將批次表單送往外部入口並對帳，Ascot 是承保方辨識共享信箱中的新案並寫入內部理賠系統。

### [UC-740](../cases/740-direct-windshield-claim-document-validation.md) Direct Pojišťovna 用代理核對擋風玻璃理賠文件（合格）

- Azure Document Intelligence 讀取不同格式的文件。代理模組驗證欄位並與案件脈絡核對，為理賠人員整理摘要。實作方後來也把實際賠付納入這套流程。
- Microsoft 回報開始處理真實案件後，作業耗時由十五分鐘縮至約兩分鐘，約 60% 的處理可全自動化。 [Microsoft 的 Direct Pojišťovna 導入報告](https://www.microsoft.com/en/customers/story/26862-direct-pojistovna-azure-document-intelligence-in-foundry-tools)
- 原文未公布母數、量測期間、逐案簽核界線或賠付觸發條件。原文的 OCR 精準度來自早期測試，範圍限於辨識文字。
- UC-738 收集電話報案，本案處理既有車險案件的多格式文件與核對。UC-743 的公開證據聚焦符合條件案件的付款耗時。

### [UC-741](../cases/741-allianz-nemo-food-spoilage-claims.md) Allianz 用 Nemo 整理停電食物損失理賠供人工核付（合格）

- 七個專責代理串起規劃、資料安全、承保範圍、天氣、詐欺訊號、賠付金額估算及稽核摘要。理賠專員審閱摘要並決定是否支付。
- Allianz 回報，澳洲上線後，500 澳元以下的食物損失報案由數天縮至一天，有時只需幾小時。 [Allianz 的 Project Nemo 部署報告](https://www.allianz.com/en/mediacenter/news/articles/251103-when-the-storm-clears-so-should-the-claim-queue.html)
- 文中的五分鐘是虛構情境中送達人工終審的時間，實際上線結果以部署方回報的數天至一天或數小時為準。報告未公布樣本數及誤判率。
- UC-742 是同集團另一單位的健康險試點，依醫療費用與保單規則直通處理，原始部署、資料及人工核准位置皆不同。

### [UC-742](../cases/742-allianz-partners-health-claim-benefit-mapping.md) Allianz Partners 用代理把醫療發票項目對到健康險給付（合格）

- 四個代理依序分類發票、擷取日期與費用欄位、把各項治療對到保單給付、按承保與資格等規則評估案件。專家可追溯各步來源及輸出。
- Taktile 回報，在六個月正式環境試點中，理賠直通處理提升 30%。 [Taktile 的 Allianz Partners 試點報告](https://taktile.com/customer-stories/allianz-partners-and-taktile)
- 報告未公開原始直通率或逐區分母。超過三千萬件是計畫擴展範圍。重做需要整合理賠資料和保單規則，並配置決策權限、稽核和例外審查。醫療給付仍受各地具體保單與審查流程限制。
- UC-741 用外部氣象核對風災停電，並由專員決定每案賠付。本案由 Allianz Partners 部署，用逐項醫療費用映射支援清楚案件直通。

### [UC-743](../cases/743-domcura-kim-qualified-claim-payout.md) DOMCURA 用 KIM 處理符合條件的理賠付款（合格）

- KIM 用對話協助客戶報案，讀取並審查相關理賠文件。符合條件的案件可走到賠付，複雜案件仍由人員協助。
- Microsoft 回報，符合條件的案件約十分鐘即可賠付。 [Microsoft 的 DOMCURA 導入報告](https://www.microsoft.com/en/customers/story/27007-domcura-microsoft-foundry)
- 公開報告未列符合條件的判準、計時樣本、人工交接規則或銀行入帳時間。供應商亦列 50% 營運成本降幅，未公布計算範圍及口徑。
- UC-740 記錄擋風玻璃文件核對及作業耗時，本案記錄另一個產品及部署方的端到端付款，量測邊界為符合條件案件的賠付時間。

## 去重與排除

- 以 625 個現有案例與補充檔，以及 14 個開放 PR 的 41 個候選檔，核對新案 ID 與七個正規化原始網址。未發現碰撞。另讀 PR #479 的相鄰題材，NEXT Insurance 處理法務合約審查，Broughton Partners 為法律案件資格審核。
- UC-174 是提交方批次送件與對帳，UC-425 是消費者申請旅遊理賠。這批紀錄是不同保險營運方的實際報案、審查或付款流程。
- Travelers 與 Ascot 同在首次報案階段。前者進行即時語音問答及轉接，後者從經紀人共享信箱判別新案和補件，再依專險規則寫入 Guidewire。Direct 與 DOMCURA 都將付款納入流程，兩者為獨立公司和系統。Direct 的報告聚焦擋風玻璃案件的作業耗時，DOMCURA 的 KIM 報告聚焦符合條件案件的賠付時間。Allianz 與 Allianz Partners 共用集團品牌，兩案的部署團隊、保單資料、上線範圍與人工決策點各異。
- 獨立審查逐篇對照原文，要求補明 Direct 也有賠付，以及調高 UC-742 的實作門檻。依原文修正後，六案均保留。六案皆需企業資料及測試環境，專題門檻皆列為進階開發。
- Duck Creek 的 Agentic FNOL 公告為 early access，沒有具名使用者的實際成果。Shift Technology 的代位追償報告有實際回收成果，但匿名客戶的報告不足以辨明生成式 AI 在追償流程中的代理決策權。本輪未收錄這兩篇。
- 七個原文連結均可經網頁索引閱讀完整內容。本機直接請求五個回傳 HTTP 200，Allianz 集團報告與 Travelers 補充公告回傳 403。

## 驗收

- `node --test tests/*.test.cjs` 通過 956 項。用 `scripts/preview.py` 重建 catalog 和 corpus，`scripts/check_corpus_bundle.py` 確認 632 個來源檔逐位元一致。
- Chrome 桌面 1440 px 與模擬手機 390 px 實測專題搜尋命中六案、門檻篩選、鍵盤從空結果返回搜尋、UC-738 直鏈重載、來源新分頁及瀏覽器返回保留搜尋。Orca 另核對從案例來源連結開啟 OpenAI 原文。截圖存於工作樹外。
- Find reader sections QA 兩次在安裝依賴時達到 25 分鐘上限。第二次下載 Ubuntu 依賴耗時 23 分 33 秒，開始下載 CJK 字型後被取消。同輪改用對應版本的 Playwright 容器及 Website QA 的繁中字型來源。首次容器執行遇到 Firefox 拒絕以 root 使用其他帳號擁有的家目錄，因此沿用 Corpus bundle QA，以容器的 `pwuser` 執行三引擎原有測試。[兩次取消的紀錄](https://github.com/RichardHan/ai-agent-use-cases/actions/runs/46784640208)・[容器首次執行紀錄](https://github.com/RichardHan/ai-agent-use-cases/actions/runs/46791641260)

## 2,000 筆成長雷達

- **進度**　主要案例頁 622 → 628，增量資格帳本 22 → 28 筆有效合格判定，本輪合格 +6。現行全庫已合格總數仍待對帳。2026-10-22 的全庫歷史快照是 370／2,000。每個主要案例頁最多計一案，現行至少還差 1,372 筆。
- **增速與瓶頸**　前三次策展內容批次分別有 4、6、6 筆合格增量。上一輪 Mode C 交付補審佇列。當前增速受原文核讀、逐案分辨代理權限及指標範圍影響，全庫合格增速待對帳。
- **盲區**　基準 622 個案例頁全文詞彙掃描命中「摘要」 257 頁、「郵件」135 頁、「程式」213 頁、「保險理賠」2 頁、「公共交通」及「冷鏈」各 0 頁。字面命中可能重疊，也可能漏掉同義用詞。
- **下一輪 Mode A**　先查公共交通業者具名的異常事件派工、班次調度與旅客通知部署。挑有實際處理量或例外結果的原始紀錄，再掃描既有案例及開放 PR。第二個待攻領域為冷鏈運輸異常的通知、接手及處置。
