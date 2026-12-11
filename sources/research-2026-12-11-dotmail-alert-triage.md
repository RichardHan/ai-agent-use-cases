# 2026-12-11｜郵件告警分流與流程去重

基準：main 67396fa。掃描公開案例正文的來源、任務與流程關鍵詞，人工核對鄰近案例；不是全庫逐篇重審。未啟用工具、寄信、讀私人郵件或改任何設定。

| 候選 | 原始證據 | 本輪判定 |
| --- | --- | --- |
| Dotmail 轉寄告警 | [GPTers 作者自報＋遮蔽截圖](https://www.gpters.org/news/post/%EC%B1%97gpt-%EB%8B%B7%EC%B8%A0%EA%B0%80-marketingdotmailcom%EC%9D%84-%EC%84%A0%EC%A0%90%ED%96%88%EC%96%B4%EC%9A%94-%EB%8B%B7%EB%A9%94%EC%9D%BCdotmail-%EC%82%AC%EC%9A%A9%EB%B2%95-mxh572mk) | [UC-761](../cases/761-dotmail-separate-test-and-production-alerts.md)：具名、實際單次結果及判斷依據；不是獨立重現。不同於 UC-238 發布暴露範圍、UC-417 通知漏送補名單與 UC-074 事件喚醒。 |
| Muse 指定日查票及比價 | [動區台灣實測](https://www.blocktempo.com/muse-taiwan-test-nine-partners-searchable-only-klook-agoda-integrated/) | 回頭核 10:00 候選，與 UC-481 的可買價驗證、UC-037 的比價重疊；可供同流程補充，未寫入。 |
| OpenClaw 筆記週報 | [Stephan Miller 原文](https://www.stephanmiller.com/my-home-ai-agent-kept-making-shit-up/)；從 [Agent Use Cases](https://agentusecases.ai/use-case/generate-weekly-obsidian-vault-reports-from-clips-and-git-di) 回原作者 | 有定時工作假成功的第一手反例；和既有 UC-484 將確定步驟移出代理的流程鄰近，未計新案。 |
| Muse 台鐵與訂位 | [蘋果仁索引](https://applealmond.com/posts/335307) | 原文未能讀取，未核實測成果。 |

語言：韓文、繁體中文、英文。核讀所選原文，不代表完整平台覆蓋。資格僅本次新案判定，未把歷史 370 加到現行增量帳本。
