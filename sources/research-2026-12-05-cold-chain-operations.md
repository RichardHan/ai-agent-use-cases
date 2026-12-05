# 2026-12-05 冷鏈營運研究

以 `f7dba321` 為基準，核讀公開導入方或供應商報告。下列結果為報告者主張，本庫未獨立重現；每個部署工作流只計一案，不把單一部署的環節拆案。

## 逐案判定

### [UC-750](../cases/750-hernan-durian-cold-chain-handoffs.md) Hernan 冷鏈收貨與交接（合格）

- [Agmo 導入報告](https://www.agmostudio.com/claude-customer-story-hernan-corporation-puts-a-claude-agent-in-every-stage-of-its-durian-cold-chain/)：照片及訂單擷取、寫入 Lark 並通知下游；回報訂單建檔時間減半及收貨記錄少於兩分鐘。
- 未列統計樣本、期間、辨識正確率或溫度合規結果；不可把追溯與溫度安全等同。所有環節合計一案。

### [UC-751](../cases/751-kuehne-nagel-cold-chain-status.md) Kuehne+Nagel 醫療貨運狀態追蹤（合格）

- [HappyRobot 導入報告](https://www.happyrobot.ai/customer-story/kuehne-nagel)：哥斯大黎加控制塔以代理追蹤承運商並升級例外，供應商回報超過 10,000 次狀態查核及已接通電話 78% 全程處理。
- 期間、指標是否僅限哥斯大黎加試點、容量增幅算法、溫度異常處置量與漏報率未公布；與 UC-734 的承運媒合不同。

### [UC-752](../cases/752-us-cold-storage-appointments.md) US Cold Storage 交貨預約（合格）

- [FourKites 試點報告](https://www.fourkites.ai/press/us-cold-storage-ai-agent-alan-scheduling-success)：八週、四家零售商、逾 600 批貨；供應商回報預約成功 87%，達成要求交貨日期準確率 96%。
- 兩項比例各自分母、錯誤與實際溫控結果未披露；本案是預約，不是溫控。

## 未納入

- [Eassons 冷藏貨單建檔](https://www.pallet.com/customers/eassons)：讀取貨運委託並建立 TMS 貨單，與 UC-733 的郵件委託建單高度相似。不同業者及溫度規則不足以獨立計一案；獨立審查退回。

- [Work Agentic 匿名冷凍食品客戶](https://workagentic.ai/case-studies/cold-chain-monitors)：聲稱 AI 監控，但客戶匿名、來源將避免損失按估計事件數計算，缺少可核實事故與代理決策細節，不計合格。
- [Lineage](https://www.pallet.com/customers/lineage-logistics)：供應商描述跨三項訂單處理；與既有貨運接單接近，待核對作業邊界及獨立性，暫不增加案例。
- [DHL 溫控警示](https://www.happyrobot.ai/customer-story/dhl)：既有貨運研究記錄缺少實際告警數或個別處置結果，仍不列合格。
