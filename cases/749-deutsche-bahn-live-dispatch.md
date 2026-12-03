# UC-749：德國鐵路用 KI-Dispo 模擬班次衝突並提示調度員

- 情境：工作
- 標籤：公共交通、鐵路調度、班次衝突、人工決策
- 網站標題：德國鐵路用 KI-Dispo 模擬班次衝突並提示調度員
- 一句話用途：持續模擬即時列車運行，主動提示潛在衝突並給出調度建議。
- 核心目標：持續模擬即時列車運行，主動提示潛在衝突並給出調度建議。
- 分類／標籤：公共交通營運
- 目標使用者：鐵路調度與營運系統團隊
- 實作門檻：進階開發
- 首次收錄／最近查證：2026-12-03／2026-12-03
- 證據狀態：`official`（Deutsche Bahn 部署方自報）
- 是否獨立重現：否

## 輸入與預期輸出

使用的工具：Deutsche Bahn KI-Dispo。

持續模擬即時列車運行，主動提示潛在衝突並給出調度建議。

## 來源版本

- 原始網址：[Deutsche Bahn 2022 年整合報告](https://www1.deutschebahn.com/resource/blob/10431118/7022b1241d1c0b4322ae6c752157c263/Integrierter-Bericht_Download-data.pdf#page=62)
- 來源版本：德文，2022 年度報告，第 62 頁（PDF 頁碼）。
- 實際方法：KI-Dispo 根據正在營運的班次持續模擬，遇到可能衝突時通知調度員，並提供可查看預測影響的處置建議。調度員作最後決定。
- 原始來源報告的結果：Deutsche Bahn 回報，2022 年在 Stuttgart、Rhein-Main 和 München 的 S-Bahn 使用這項技術，當年避免超過 58,000 分鐘的延誤。
- 補充來源：[Deutsche Bahn 2025 年年報的數位化與技術章節](https://ibir.deutschebahn.com/2025/de/zusammengefasster-lagebericht/strategie/digitalisierung-und-technik/)。說明如何依即時運行資料持續模擬並提示潛在衝突。
- 補充來源：[Deutsche Bahn 2026 年中期報告](https://zbir.deutschebahn.com/2026/en/interim-group-management-report-unaudited/digitalization-and-technology/technology/)。確認四個 S-Bahn 路網的試點範圍與持續調整。
- 補充來源：[Deutsche Bahn 的 AI 技術說明](https://www.deutschebahn.com/en/artificial_intelligence-6935068)。詳述調度員可預覽建議的影響並自行決定。

## 建議操作流程

本庫依公開部署整理，未實測。用營運資料的離線複本驗證模擬和預警。保留班次衝突、建議處置、人員裁決三段紀錄。

## 可複製提示詞

本庫設計的驗收指令，限測試環境，未實測。

> 採離線運行紀錄檢查預警時間、漏報與建議影響，由合格調度員覆核；測試不得控制真實列車或訊號。

## 所需連接、權限與限制

重做需取得業者測試資料與系統的權限，並與人員確認接手及核准點。報告未公開反事實比較方法、每路網的分母或結果分布。此案例記錄持續感知、模擬和告警的調度輔助，調度決策由人員負責。

## 驗收與可重現性

本庫核讀公開原文。複核需保存測試樣本、人工接手紀錄及計時端點，本庫未取得營運資料與環境。

## 去重與版本紀錄

與同專題的 UC-744 分開：本案在班次仍運行時主動提示潛在衝突，UC-744 整理重大事件紀錄供內部閱讀。 相關案例見[公共交通營運專題](../INDEX.md#public-transit-operations)。
