# UC-787：Muse 每天把廣告資料寫入 Sheets，供 Looker Studio 讀取

- 情境：工作
- 標籤：廣告報表、資料對帳、排程
- 網站標題：廣告資料每日入表，先驗資料再看儀表板
- 一句話用途：每天從 Meta Ads 讀取廣告資料，寫入 Google Sheets 供 Looker Studio 更新。
- 核心目標：縮小每日匯出工作量，分開驗收讀取、落表和儀表板回讀。
- 工具：Meta Muse／Google Sheets／Looker Studio
- 首次收錄／最近查證：2026-12-16（台灣時間）
- 證據狀態：author-demo（操作者自述試跑，未獨立重現）。
- 是否獨立重現：否

## 來源與結果

[Thiago Perrenoud 公開 LinkedIn 原帖，巴西葡語](https://pt.linkedin.com/posts/thiago-perrenoud_bora-falar-sobre-automa%C3%A7%C3%A3o-usando-o-meta-activity-7536464057323692032-iFSU)。作者稱 12/4 起測試，每天 05:00 由 Muse 讀 Meta Ads，將活動資料寫入既有的 Google Sheets，早上可看到 Looker Studio 報表更新。所在地時區、實際連線方法、欄位、金額準確率、連續成功天數及成本未核；不能推定取代現有連接器，也不是替代方案 Claude 加 Apps Script 的測試結果。

## 可貼指令與驗收（本庫設計，未實測）

> 只讀我提供的合成匯出檔，不連真實廣告帳號或正式表。用日期、帳戶、活動組成穩定去重鍵，對照時區、幣別、總額與資料截止時間；重跑不重複加總。先回預覽表和異常，不變更廣告、預算或部署。連續用三個樣本和一個遲到修正樣本驗收。

不同於 [UC-183](183-ad-campaign-configuration-review.md) 核對廣告配置，以及 [UC-268](268-agency-campaign-bundle-approval.md) 對行銷套件的核准；本案是持續匯出既有廣告結果。

## 所需權限與限制

測試無需廣告帳戶及正式儀表板權限。不把案例當成品牌或預算變更的許可。
