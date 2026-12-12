# 2026-12-12：語音可用性、事實壓力測試及 Discord 橋接

日文 iPhone Mania、note；英文 Reddit、GitHub Issues、Agent Use Cases。由公開作者原文核對，不操作裝置、帳戶、代理或外部服務。先掃描固定主線的案例全文與來源，再細讀相鄰案例；19 個開放 PR 共查 122 個變更檔名作衝突檢查，並非逐檔驗證其內容。

| 候選 | 處置 | 依據 |
| --- | --- | --- |
| [iPhone Mania 的 Muse 實車測試](https://iphone-mania.jp/ios-609863/amp/) | [UC-767](../cases/767-muse-carplay-voice-capability-check.md)，合格 | 同一設備有圖示、能開啟、有手機聽寫、無即時通話；停車實測，有版本與畫面；不等同 UC-411 的位置捷徑。 |
| [6ami 的 40 項測試](https://note.com/rapid_gecko843/n/n804157f1ac96) | [UC-768](../cases/768-muse-chatgpt-fact-pressure-evaluation.md)，合格 | 預設評分、四類輸入、同條件問答，還有正確拒絕前提但引入新錯誤的反例；與 UC-765 的品牌來源比較不同。 |
| [すたぁ的 Discord 橋接](https://note.com/starmirage/n/nf4047265e7a2) | [UC-730](../cases/730-muse-hosted-agent-bridge-survives-vm-replacement-watchdog-recovery.md)，補充不另計 | 補橋接有文字與圖片回覆及作者觀察延遲；未證復原或跨服務互通。 |
| [あみ的 Muse 連用日記](https://note.com/milo88/n/n9a310696a180) | 不增 | 一般日記用途；沒有可核的多期同條件輸出。 |
| [Grok Bot 用量耗盡](https://www.reddit.com/r/GrokBot/comments/1ygk81h/my_grokbot_usage_is_consuming_way_too_fast/) | 待補 | 個別耗盡自述，未見可比較的工作量、視窗與可驗證修正。 |
| [多代理仍需人工接手](https://www.reddit.com/r/GrokBot/comments/1yh90sf/ive_followed_lauren_tan_matt_palmer_matt_pocock/) | 待補 | 有重複交代與接力挫折，未交代足以分辨成因的輸入、輸出及交付。 |
| [Agent Use Cases 的手機下單改程式](https://agentusecases.ai/use-case/turn-repo-change-requests-into-branches-and-pull-requests) | 不重計 | 二手線索，和既有委派流程重疊，未找到新的可核成功交付。 |
| [Codex #49883 工作接力阻塞](https://github.com/openai/codex/issues/49883) | 不重計 | 與既有夜間續跑及許可驗收問題同類；未當成已修復。 |

兩個新案均為作者實測報告，並未獨立重現；未採 Apple 或 Meta 宣傳證明任一特定帳戶支援。網站頁數與已核實真實案例累計分開。
