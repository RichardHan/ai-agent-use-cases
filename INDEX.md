# 完整案例索引

載入較慢時，可先瀏覽本頁索引；索引不提供全文搜尋或篩選。案例與來源的限制仍請逐筆核對。

- [直接看案例列表](#case-list)
- [工廠營運專題](#factory-operations)
- [實體零售補貨專題](#store-replenishment-operations)
- [公用事業營運專題](#utility-operations)
- [貨運營運專題](#freight-operations)
- [保險理賠營運專題](#insurance-claims-operations)
- [公共交通營運專題](#public-transit-operations)
- [冷鏈營運專題](#cold-chain-operations)
- [怎麼讀這頁](#how-to-read)
- [查看驗證與模板補充](#supplement-list)
- [查看待查來源](#pending-sources)
- [查看歷次研究批次紀錄](#research-log)
- [回到案例探索首頁](index.html)

本頁列出 675 筆案例；頁首核對日期最新為 2026-12-22；本頁於 2026-12-22 校對。核對日期是各案例讀取來源的日期，不是發布日期，也不代表已獨立重現。

所有內容均為公開來源研究，本庫尚未親自重現任何案例。官方自報、作者觀察與自行設計提示詞分開標示。

以 1,000 個不同實作工作流程為目標：目前嚴格合格數、尚差數與計數核對批次，請以[逐案計數報告的當前批次](sources/qualification-audit-2026-10-16.md)為準。該報告最新的計數核對批次是 2026-10-22 20:50、當時 420 個主要案例頁；該報告對之後新增的頁尚未重新計數。個別批次核對另見研究紀錄；全庫現值仍待稽核。下列批次數字保留為歷史紀錄，不是目前總數。網站條目與合格工作流程分開計算；含作者自述及失敗案例，未獨立重現，計數核對不代表重新驗證全部舊案。

<a id="how-to-read"></a>

## 怎麼讀這頁

- 「工作」是這篇案例處理的任務；「工具」只列案例文本提到的產品，順序不是排名，提到也不代表每一項都經過實測。
- 「證據與詳細內容」連到案例頁，方括號文字是該頁的成果主張與限制摘要，不是本庫的獨立驗證。
- 案例頁是原始研究檔，保留完整來源與限制；需要搜尋、篩選與整理後的詳情，請回[案例探索首頁](index.html)。

案例頁首可能出現下列機器代碼；同一篇可並列多個。代碼說的是「誰提出主張」，不是「誰驗證」：

| 代碼 | 網站上的類別 | 意思是 |
| --- | --- | --- |
| `author-demo` | 作者報告／示範 | 社群作者公開的操作紀錄或示範；本庫未獨立重現。 |
| `official` | 官方自報 | 官方或原廠團隊（含員工）第一手發布的自述、示範或能力說明；未經第三方驗證。 |
| `designed` | 設計／未實跑 | 作者或本庫設計的提示詞與流程，沒有執行結果可核。 |
| `unverified` | 尚待查證 | 證據仍不足的線索；不要直接照做。 |
| `author-self-report` | 作者報告／示範 | 與 `author-demo` 同一類：作者自述或自行回報；本庫未獨立重現。 |
| `pending-verification` | 尚待查證 | 與 `unverified` 同一類：證據仍不足，不要直接照做。 |

<a id="factory-operations"></a>

## 工廠營運專題

| 案例 | 現場任務 | 實作門檻 | 成果證據 |
| --- | --- | --- | --- |
| [UC-700](cases/700-daikin-hitachi-equipment-knowledge-graph.md) | 大金堺工廠用設備圖譜推查故障 | 進階開發 | 聯合實證；25 個情境；未重現 |
| [UC-758](cases/758-pella-maintenance-doctor.md) | Pella 多廠監測診斷與推薦零件 | 進階開發 | 企業自報可用時間改善，未公布幅度；未重現 |
| [UC-759](cases/759-bosch-jaipur-pump-rework.md) | Bosch Jaipur 泵組返修建議 | 進階開發 | 導入方自報首次修復改善，年節省為估計；未重現 |
| [UC-760](cases/760-kodiak-field-material-replenishment.md) | Kodiak 現場材料查找與領訂 | 進階開發 | 供應商早期估計查找時間；未重現 |
| [UC-701](cases/701-thai-aircon-line-n8n-maintenance.md) | 泰國空調工廠用 LINE 查單機維修紀錄 | 工具串接 | 原始研究；單廠前後比較；未重現 |
| [UC-702](cases/702-hitachi-omika-rail-quality-assurance.md) | 日立大甕用歷史故障案例整理鐵道設備客訴初報 | 工具串接 | 原廠實證；限鐵道品保；未重現 |
| [UC-703](cases/703-mitsubishi-electric-geniac-maintenance.md) | 三菱電機用設備數據和保全文件分流停機分析 | 進階開發 | 參與團隊實證；件數未公布；未重現 |
| [UC-704](cases/704-schaeffler-fabric-downtime-agent.md) | 舍弗勒把產線停機通知接到工廠資料問答 | 進階開發 | 參與團隊試點；未公開量化結果；未重現 |
| [UC-705](cases/705-nvidia-ai-planner-supply-scenarios.md) | NVIDIA 排程團隊用代理試算缺料與工廠停工情境 | 進階開發 | 原廠自報；整體系統時間；未重現 |
| [UC-560](cases/560-apollo-tyres-curing-root-cause.md)～[UC-565](cases/565-krones-filler-simulation-agents.md) | 延伸閱讀：硫化機根因、裝配視覺、維修知識、電子產線品質、排程、數位分身 | 依各案例 | 依各案例 |

可從[案例探索的工廠營運搜尋](index.html?q=工廠營運)繼續篩選。

<a id="store-replenishment-operations"></a>

## 實體零售補貨專題

| 案例 | 現場任務 | 實作門檻 | 成果證據 |
| --- | --- | --- | --- |
| [UC-713](cases/713-target-inventory-ledger-replenishment.md) | Target 自動修正幽靈庫存並觸發補貨 | 進階開發 | 機器學習推斷後寫回庫存帳本，再觸發既有補貨；銷量改善未公布幅度。 |
| [UC-714](cases/714-shizutetsu-order-exception-review.md) | 靜鐵超市只把低信心的訂貨量交給店員複核 | 工具串接 | 按品項提出訂貨量，低信心則派回人工；廠方回報查核及訂貨工時約減 60%。 |
| [UC-715](cases/715-takahashi-omron-shelf-fill-pilot.md) | タカハシ與歐姆龍用巡架機器人排補架順序 | 進階開發 | 按總部陳列基準排列欠量貨架；單一比較圖中的生活雜貨類高 53%，非整店成效。 |
| [UC-716](cases/716-balls-foods-tally-supplier-shelf-tasks.md) | Balls Foods 用巡架影像交接補貨和供應商缺架 | 進階開發 | 自主巡架後向門市提供補貨優先級和直送查核證據；供應商回報 24 小時內補架品項增加 30%。 |
| [UC-717](cases/717-valor-deli-order-markdown-explainer.md) | Valor 熟食門市用代理解釋訂貨與折價建議 | 進階開發 | 生成式代理解釋熟食訂貨與折價；20 店數字為整體效果，合格判定待定。 |

可從[案例探索的實體零售搜尋](index.html?q=實體零售)繼續篩選。

<a id="utility-operations"></a>

## 公用事業營運專題

| 案例 | 現場任務 | 實作門檻 | 成果證據 |
| --- | --- | --- | --- |
| [UC-720](cases/720-corsan-flood-water-bill-retrieval.md) | Corsan 洪災後用 WhatsApp 讓居民補取水費帳單 | 工具串接 | 供應商報告取回逾 13 萬份帳單；補助核准件數未知。 |
| [UC-721](cases/721-eon-egs-whatsapp-meter-reading.md) | E.ON Grid Solutions 用 WhatsApp 驗證並提交電表讀數 | 工具串接 | 代理收集、核驗並送交後端；供應商報告前九週逾 9 萬人啟動。 |
| [UC-722](cases/722-helen-energy-contract-relocation.md) | Helen 用搬家代理轉移電力合約 | 工具串接 | 供應商公布搬家 CES 4.7／5，樣本與期間未公布。 |
| [UC-723](cases/723-pge-peggy-outage-call-routing.md) | PG&E 用語音代理回覆停電進度並分流來電 | 進階開發 | 供應商回報停電來電 CSAT 提升 22%，未公開樣本及期間。 |
| [UC-724](cases/724-ignitis-regulatory-document-routing.md) | Ignitis 用代理分類法規文件，再由機器人分送 | 工具串接 | 供應商報告每月分類 1,500 份公開文件，準確率約 93%。 |
| [UC-725](cases/725-avangrid-wind-turbine-diagnostics.md) | Avangrid 風場技師用行動代理縮小故障範圍 | 進階開發 | 部署方確認兩座風場及具名主管定性回饋，停機變化未量化。 |
| [UC-726](cases/726-welsh-water-orai-alarm-triage.md) | Welsh Water 試點用 ORAI 彙整供水警報 | 進階開發 | 完成概念驗證；事件耗時與合規數字為預測，待補試點量測。 |

可從[案例探索的公用事業搜尋](index.html?q=公用事業#explore)繼續篩選。

<a id="freight-operations"></a>

## 貨運營運專題

| 案例 | 現場任務 | 實作門檻 | 成果證據 |
| --- | --- | --- | --- |
| [UC-732](cases/732-unotrans-freight-tariff-workbook.md) | Unotrans 用 Claude 更新貨運費率表 | 工具串接 | Tenfold 回報亞洲／中國航線費率更新從 30–45 分鐘降到不到 5 分鐘。首場現場示範包含讀信與產出費率表。 |
| [UC-733](cases/733-ch-robinson-freight-tender-orders.md) | C.H. Robinson 把貨運委託郵件轉成整車訂單 | 進階開發 | 部署方回報建立一筆約 90 秒，每天處理 5,500 筆整車訂單。 |
| [UC-734](cases/734-circle-logistics-carrier-booking.md) | Circle Logistics 用語音代理媒合貨車並確認承運 | 進階開發 | 供應商回報，18% 的貨運承運安排全程無人介入。 |
| [UC-735](cases/735-cma-cgm-cargo-release-inquiries.md) | CMA CGM 用語音代理回覆海運放貨查詢 | 進階開發 | 供應商回報美國有逾 46% 的此類放貨查詢案件由 AI 代理全程處理。 |
| [UC-736](cases/736-jetson-delivery-sms-work-orders.md) | Jetson 用雙向簡訊確認貨運末段交付細節 | 工具串接 | Jetson 估計以前由電話處理的例行查詢有 70–80% 改由代理處理。供應商另回報更容易在首次交付前取得地址修正。 |
| [UC-737](cases/737-uber-freight-proof-of-delivery-audit.md) | Uber Freight 用代理驗收簽收憑證並觸發付款資格 | 進階開發 | 部署方回報 DocAI 導入後整體帳單爭議減少 50%。簽收憑證可即時核對付款資格。 |

可從[案例探索的貨運搜尋](index.html?q=貨運#explore)繼續篩選。

<a id="insurance-claims-operations"></a>

## 保險理賠營運專題

| 案例 | 現場任務 | 實作門檻 | 成果證據 |
| --- | --- | --- | --- |
| [UC-738](cases/738-travelers-voice-auto-claim-intake.md) | 電話報案與人工轉接 | 進階開發 | 供應商回報使用者報案完成率 85–90%。 |
| [UC-739](cases/739-ascot-specialty-claims-inbox.md) | 郵件辨識與 Guidewire 建檔 | 進階開發 | 供應商回報開案時間由兩天縮至二十分鐘。 |
| [UC-740](cases/740-direct-windshield-claim-document-validation.md) | 多格式文件擷取及案件核對 | 進階開發 | 供應商回報真實案件的作業耗時由十五分鐘縮至約兩分鐘。 |
| [UC-741](cases/741-allianz-nemo-food-spoilage-claims.md) | 氣象查核與人工核付 | 進階開發 | 部署方回報 500 澳元以下案件由數天縮至一天，有時僅數小時。 |
| [UC-742](cases/742-allianz-partners-health-claim-benefit-mapping.md) | 逐項給付映射與專家例外審查 | 進階開發 | 供應商回報六個月正式環境試點的直通處理提升 30%。 |
| [UC-743](cases/743-domcura-kim-qualified-claim-payout.md) | 符合條件案件的端到端付款 | 進階開發 | 供應商回報符合條件案件約十分鐘可賠付。 |

可從[案例探索的保險理賠搜尋](index.html?q=保險理賠#explore)繼續篩選。

<a id="public-transit-operations"></a>

## 公共交通營運專題

| 案例 | 現場任務 | 實作門檻 | 成果證據 |
| --- | --- | --- | --- |
| [UC-744](cases/744-southeastern-incident-report.md) | 重大事件事後報告 | 進階開發 | 供應商回報報告產製時間由 96 小時降至 4 分鐘。 |
| [UC-745](cases/745-nj-transit-access-link-cancellations.md) | 無障礙接送查詢與取消 | 進階開發 | 供應商回報每週自動處理約 12,000 通電話。 |
| [UC-746](cases/746-thsrc-lost-property-intake.md) | 遺失物自助報失與取號 | 進階開發 | 部署方回報自助報失與協尋服務量年增 85%。 |
| [UC-747](cases/747-emt-madrid-ticket-classification.md) | 旅客工單分類及回覆建議 | 進階開發 | EMT 技術主管回報客服回覆變得更一致。 |
| [UC-748](cases/748-transjakarta-field-report-routing.md) | 公車異常回報分流 | 進階開發 | 供應商回報乘客約一分鐘可取得回答。 |
| [UC-749](cases/749-deutsche-bahn-live-dispatch.md) | 即時班次衝突提示 | 進階開發 | 部署方回報 2022 年避免逾 58,000 分鐘延誤。 |

可從[案例探索的公共交通搜尋](index.html?q=公共交通#explore)繼續篩選。

<a id="cold-chain-operations"></a>

## 冷鏈營運專題

| 案例 | 現場任務 | 實作門檻 | 成果證據 |
| --- | --- | --- | --- |
| [UC-750](cases/750-hernan-durian-cold-chain-handoffs.md) | 食品收貨建檔與跨團隊交接 | 進階開發 | 導入方回報訂單建檔時間減半；樣本未公布。 |
| [UC-751](cases/751-kuehne-nagel-cold-chain-status.md) | 醫療貨運狀態追蹤與例外升級 | 進階開發 | 供應商回報已接通電話 78% 全程處理；指標範圍及溫控結果未明。 |
| [UC-752](cases/752-us-cold-storage-appointments.md) | 零售交貨預約 | 進階開發 | 供應商回報八週試點預約成功率 87%；非溫控指標。 |

可從[案例探索的冷鏈搜尋](index.html?q=冷鏈#explore)繼續篩選。

<a id="case-list"></a>

## 案例（675）

| 編號 | 工作 | 工具 | 證據與詳細內容 | 情境／標籤 |
| --- | --- | --- | --- | --- |
| UC-001 | 旅行比較與付款前交接；Muse比兩小時車程內多個機場的機票＋Uber總成本並配合送狗時間 | Grok Bot／Muse／dots | [作者測試＋Muse結帳及重試失敗自述＋多機場總成本三方案、本人點購買自述；未核交易](cases/001-travel-checkout.md) | 生活｜旅遊、比價、付款前確認 |
| UC-002 | 影片研究與製作企劃；依產品倉庫做宣傳片並存成Skill | Grok Bot／Muse／dots | [作者測試](cases/002-video-production.md) | 創作｜影片、選題研究 |
| UC-003 | 模擬商店營運 | Grok Bot／Muse／dots | [作者測試，虛構商店](cases/003-store-operations.md) | 工作｜商店營運、客服、例外處理 |
| UC-004 | 公開社群資料整理人脈 CRM | Grok Bot／X／Notion | [官方署名教學中的作者使用陳述](cases/004-social-crm.md) | 工作｜人脈、CRM、社群 |
| UC-005 | 需求、雲端實作、PR 獨立審查；Sentry錯誤經webhook routine交維運Bot、再由開發Bot產出修正PR | Grok Bot／Cursor Cloud Agent／GitHub | [作者測試，資料寫入及監看有限制](cases/005-cloud-pr-review.md) | 開發｜PR審查、多代理、雲端開發 |
| UC-006 | 社群成效到受監督發布 | Meta Muse／Facebook；Grok Bot／X 每日復盤短片 | [作者測試，自管公開社團＋Grok Bot 作者自述第 2 天；未重現](cases/006-facebook-publication.md) | 創作｜社群、發文、排程 |
| UC-007 | SaaS 席次稽核與續約準備 | Grok Bot／Haggle Bot | [官方內部案例自報，非獨立審計](cases/007-saas-renewal-audit.md) | 省錢｜訂閱、續約、帳單 |
| UC-010 | 實體 OLED 控制與結果驗收 | Grok Bot／Mac gateway／ESP32 | [開源作者自驗，未獨立重現](cases/010-physical-oled-verification.md) | 開發｜實體裝置、驗收 |
| UC-011 | 商機與回饋交叉分析、批准後修訂材料 | ChatGPT dots／Drive／Sheets | [作者樣本測試，無營收成效驗證](cases/011-sales-feedback-approved-revision.md) | 工作｜業務、簡報、客戶回饋 |
| UC-012 | 科研評估來源稽核、領域批判與圖稿整合 | Grok Bot／Jupyter／LaTeX | [作者回溯性科研案例，原始紀錄不完整](cases/012-research-evaluation-provenance.md) | 學習｜科研、資料稽核、多代理 |
| UC-014 | 客服收件匣巡檢與人核准退款 | Grok Bot／Intercom／Stripe；dots 垃圾箱分診＋影片待看 | [作者自述＋dots 垃圾箱年付求助分診截圖；影片僅讀描述](cases/014-support-inbox-approval-refund.md) | 工作｜客服、收件匣、核准 |
| UC-015 | 公開頁面變更監看與有限次排程驗收 | ChatGPT dots／Grok Bot routine（含 KEV、公告覆蓋驗收） | [dots 結構化測試＋Grok Bot 官方文件＋KEV 監看自述＋每日看更新紀錄轉個人建議自述；未重現](cases/015-public-page-change-watch.md) | 工作｜每日、監看、排程、驗收 |
| UC-016 | 二手刊登與買家對話代管 | Meta Muse／Facebook Marketplace；dots 多平台 | [Muse 地址外洩事件（媒體轉述，尚待查證）＋官方權限文件＋作者自述；未重現](cases/016-marketplace-selling-buyer-messages.md) | 生活｜二手、買家訊息、隱私 |
| UC-017 | 先研究潛在客戶，再準備有根據的聯絡草稿；繁中作者把n8n客戶開發搬到多Bot分工並實際寄信；另一版寄信前先寫3種開場、預測對方回覆並備好回應，勝出開場存成技能 | Grok Bot／公開公司來源／草稿；Apify Google Maps Scraper／Gmail／Routines | [官方展示／署名作者自報＋繁中作者實測自述（寄出14封、回覆未公開）＋英文作者X自述回覆率（未查證，2026-11-19補）；未獨立重現](cases/017-prospect-research-drafts.md) | 工作｜業務開發、草稿、技能 |
| UC-018 | 正式展示前，先檢查示範環境能不能跑 | Grok Bot／授權測試環境 | [官方展示／署名作者自報；未獨立重現](cases/018-demo-readiness.md) | 工作｜展示、驗收 |
| UC-019 | 把剛談到的客戶需求，變成下一版簡報 | Grok Bot／Granola／Figma | [官方展示／署名作者自報；未獨立重現](cases/019-call-to-customer-deck.md) | 工作｜簡報、會議 |
| UC-020 | 用一張設計範本，做出整批一致的卡片 | Grok Bot／Figma MCP | [官方展示／署名作者自報；未獨立重現](cases/020-figma-batch-cards.md) | 創作｜設計、Figma、批次製作 |
| UC-021 | 法務問題散在聊天裡？整理成能接手的待辦 | Grok Bot／Slack／合約與追蹤系統 | [官方展示／署名作者自報；未獨立重現](cases/021-legal-request-handoff.md) | 工作｜法務、待辦 |
| UC-022 | 廣告花費或轉換異常時，先找出問題在哪 | Grok Bot／廣告平台匯出／Sheets | [官方展示／署名作者自報；未獨立重現](cases/022-ad-spend-conversion-check.md) | 工作｜廣告、數據異常 |
| UC-023 | 產品改了，讓 dots 找出需要更新的上市文案與簡報 | ChatGPT dots | [官方發布情境／教學示例；未獨立實測](cases/023-launch-material-revision.md) | 工作｜行銷素材、改版 |
| UC-024 | 檢查已交付工作，找出可能漏開的帳單 | ChatGPT dots／Grok Bot | [官方轉述＋貨運作者自報與錯誤；未獨立實測](cases/024-missing-invoice-check.md) | 工作｜帳單、對帳 |
| UC-025 | 用 dots 追蹤團隊活動的期限、預算問題與待回覆事項 | ChatGPT dots | [官方示例＋作者測試及真實活動提醒；未重現](cases/025-team-event-follow-through.md) | 工作｜團隊活動、追蹤 |
| UC-026 | 讓 Muse 整理開學通知與截止日；孩子比賽報名日未定時每天早上檢查、一開放就寄連結 | Meta Muse | [官方自述／用途宣稱；原創流程未實測；英文家長自述補充](cases/026-school-deadline-list.md) | 生活｜學校、期限、每日 |
| UC-027 | 把收藏食譜整理成一桌菜 | Meta Muse；Grok Bot 網購下單失敗回報 | [Muse 官方自述＋Grok Bot 作者失敗自述；原創流程未實測](cases/027-recipe-shopping-plan.md) | 生活｜食譜、採買、網購 |
| UC-028 | 先做帳單降費比較，再決定怎麼談；Muse 代查帳戶與客服議價；Grok Bot 訂閱線上議價與漲價抵免；Grok Bot 讀 PDF 帳單、本人登入後代談並先確認新總額 | Meta Muse／Grok Bot | [原作者帳單檢查與本人通話準備自述＋P-002 三則原帖（一則附業者確認簡訊）＋Grok Bot 兩則自述（一則附Bot回報截圖）＋Grok Bot 同業者現價比對與優惠到期提醒自述；節省未核](cases/028-bill-comparison-preparation.md) | 省錢｜帳單、降費、協商、訂閱 |
| UC-029 | 刪掉12堂新排課，別動原本的2堂 | Meta Muse／Peloton | [作者實測報告；未獨立重現](cases/029-exercise-time-replan.md) | 生活｜運動、行程 |
| UC-030 | 把筆記做成互動複習工具 | Meta Muse；ChatGPT dots／Sites；Grok Bot（題庫與共享作答紀錄） | [官方自述＋作者自建字卡 App 自述；原創流程未實測](cases/030-interactive-study-guide.md) | 學習｜自學、互動工具、語言學習 |
| UC-031 | 用匿名消費明細建立支出看板 | Meta Muse | [官方自述／用途宣稱；原創流程未實測](cases/031-spending-dashboard.md) | 省錢｜記帳、看板 |
| UC-032 | 把虛構睡眠紀錄整理成趨勢圖 | Meta Muse | [官方自述／用途宣稱；原創流程未實測](cases/032-sleep-record-chart.md) | 生活｜睡眠、健康 |
| UC-033 | 從年度營運數據排出下一季實驗 | Meta Muse | [官方自述／用途宣稱；原創流程未實測](cases/033-business-experiment-plan.md) | 工作｜營運、實驗規劃 |
| UC-034 | 把可疑費用整理成覆核清單；每天比對信用卡明細與前一天 | Meta Muse／Grok Bot（雲端瀏覽器＋Routine） | [Muse建議＋Grok Bot作者疑似重複扣款自述＋日文作者每日明細比對自述（無截圖）；未核退款](cases/034-expense-anomaly-review.md) | 省錢｜費用、異常 |
| UC-035 | 找合適職缺，把履歷改成有根據的申請草稿；Grok Bot每4小時打分、只投高分並以回執為準的變體；Grok Bot強配對等本人核准、其餘自動投並記Notion的分級變體 | dots／Work歸屬待核；Grok Bot反例兩則＋自動打分投遞變體＋分級投遞變體 | [作者自報＋未核准及重複投遞反例＋代理內部筆記險些送出反例＋英文作者打分權重與投遞帳本自述（無回執）＋Grok Bot分級投遞32份自述；未重現](cases/035-job-search-application-drafts.md) | 工作｜求職、履歷 |
| UC-036 | 每天的收銀資料，整理成可核對的入帳檔 | Grok Bot／POS／QuickBooks Online | [論壇作者自報；無實際入帳或核帳證據](cases/036-pos-accounting-csv.md) | 工作｜每日、收銀、記帳 |
| UC-037 | 跨商店比同款商品，先看清總價與賣家；海外特價算入運費與進口稅 | Meta Muse；Grok Bot（Amazon 擋代理後改找他店）；dots 本機替代路徑；Muse 跨境含稅比價 | [媒體作者單次測試＋Grok Bot／dots 失敗與本機路徑自述＋robots.txt 已讀＋Muse跨境購買單則自述（無購買證據）；未獨立重現](cases/037-product-listing-comparison.md) | 省錢｜購物、比價、網購 |
| UC-038 | 從找布料到做樣品，先整理供應商與打樣規格 | Grok Bot／公開供應商資料 | [HN 作者自報；樣品完成與品質未核](cases/038-fabric-sourcing-sample-handoff.md) | 工作｜採購、打樣 |
| UC-039 | 關閉App後，競品研究簡報仍完成了 | Meta Muse／Grok Bot模板 | [作者完成自述；持續監測仍未測](cases/039-competitor-positioning-review.md) | 工作｜競品 |
| UC-040 | 行程方案後延遲複查天氣交通，並處理改條件 | ChatGPT dots | [作者文章示範；模擬未訂票](cases/040-trip-deferred-recheck.md) | 生活｜旅遊、排程 |
| UC-041 | 多 Routine 健康檢查與晚間例外通報 | Grok Bot（＋作者另用 Claude 晨報）；Grok Bot 專職巡檢與技能整理 Bot | [作者自述簡化指示＋抓到六天假成功同步自述；未重現](cases/041-routine-health-exception-ops.md) | 開發｜每日、排程、巡檢、多代理 |
| UC-042 | Dots 憑證／單 Agent 限制後改回多 Bot 內容流水線 | ChatGPT dots／Grok Bot | [作者一週遷移長文；未重現](cases/042-dots-credential-multibot-return.md) | 開發｜憑證、多代理、工具限制 |
| UC-043 | 從公開活動資料找出附近活動，整理成獨立日曆候選 | Meta Muse | [作者自報首次匯入；後續同步未核](cases/043-public-events-calendar.md) | 生活｜活動、日曆 |
| UC-044 | 家務、採買、行程散在各處？做一頁家人看得懂的今日看板 | Meta Muse | [媒體作者自報；存取與同步未独立驗證](cases/044-household-shared-dashboard.md) | 生活｜每日、家庭、看板 |
| UC-045 | 把公開網頁查證交給Grok Bot，再把證據交回Codex | Codex／Grok Bot／第三方任務橋 | [作者手動觸發自報；Routine未驗證](cases/045-cross-agent-research-handoff.md) | 開發｜跨代理、研究交接 |
| UC-046 | 每天把關注帳號的貼文整理成去重精選；每小時讀X列表出一頁新聞；書籤每日整理成可搜尋網站 | Grok Bot／X（列表、書籤）；Notion、Obsidian、Google 文件、GitHub Pages；dots 版本待核 | [作者自述日常使用＋官方 X 讀取文件＋公開新聞文件頁＋公開書籤網站模板與演示站；未重現](cases/046-followed-accounts-daily-digest.md) | 工作｜每日、X、排程、去重、簡報 |
| UC-047 | 把作品與製作紀錄整理成可搜尋的作品集 | ChatGPT dots／網站 | [作者自報＋公開介面；作品資料未獨立驗收](cases/047-portfolio-provenance-catalog.md) | 創作｜作品集、來源查證、搜尋、驗收 |
| UC-048 | 每天查商品排名或價格，有變動才通知；每週找優惠清單看到收據就移出已買品項 | Grok Bot（含限額代理卡下單、結帳失敗回報） | [作者自述＋公開範本頁說明＋Robinhood 代理卡說明已讀＋收據自動移出品項自述；下單無訂單證據、未重現](cases/048-daily-price-rank-tracking.md) | 省錢｜每日、比價、電商、排程 |
| UC-049 | 每日收件匣報告，從只讀逐步放權 | Grok Bot（含＋別名觸發 routine）；dots／Muse 檢查頻率比較；dots 權限設定未生效反例 | [影片二手轉述＋作者自述＋跨產品觀察＋官方人員別名公告＋dots「每次詢問」仍讀信截圖反例＋日文作者只讀晨報連跑一週自述（漏送0、誤判驗證信、報過的期限消失）＋HN使用者Muse把金鑰外洩通知埋在50封例行信底下反例；說明頁未同步、未重現](cases/049-daily-inbox-report-graduated-trust.md) | 工作｜每日、收件匣、核准、排程 |
| UC-050 | 每天依筆記與天氣生成圖，推到墨水屏；ESP32螢幕板由Muse推天氣圖並可定時更新 | Meta Muse／樹莓派／BOOX／ESP32螢幕板 | [作者自述＋Meta 員工 SDK 公告＋ESP32實機照片自述；未重現](cases/050-daily-eink-mood-illustration.md) | 創作｜每日、實體裝置、生成圖像、筆記 |
| UC-051 | 把多年報稅資料交給 Bot，複核會計師的申報 | Grok Bot | [兩位作者自測自述；錯誤與金額未核實](cases/051-tax-return-cpa-double-check.md) | 省錢｜報稅、核對、文件整理、核准 |
| UC-052 | 雲端用量暴衝多扣錢，申請退款並修根因 | Grok Bot／Railway／Vercel／Neon | [作者自測自述；退款與 PR 未核](cases/052-cloud-overcharge-refund-root-cause.md) | 省錢｜帳單、退款、雲端費用、多代理 |
| UC-053 | 補貨前先查退貨吃掉多少利潤 | Grok Bot／Amazon 賣家資料／Sellerboard | [作者自述實測；表格與補貨結果未核](cases/053-ecommerce-replenishment-refund-profit.md) | 工作｜電商、補貨、退貨、核對 |
| UC-054 | 一句話或一首歌，串起作曲、生圖、動畫與剪輯做出 MV；中文饒舌講解影片；單一角色參考圖15景、Blender算圖MV | Grok Bot／ElevenLabs Music／Canva／Grok Imagine；Claudia 模板（Suno／Midjourney／Opus）；MV Forge 模板（Three.js／Canvas2D／ffmpeg）；Grok Bot＋Suno 講解影片 | [三位作者自述＋模板公開頁已讀＋中文講解影片五步提示與VPN連線排障自述（影片未看）；未安裝未重現](cases/054-music-video-multi-tool-pipeline.md) | 創作｜影片、音樂、生成圖像、模板 |
| UC-055 | 看到好項目丟給 Bot：建檔查重、調研、持續追蹤消息 | Grok Bot（四個 Bot 交接＋共用檔案） | [作者自述＋截圖＋官方多 Bot 文件；調研內容未核](cases/055-tweet-project-intake-research-monitor.md) | 學習｜多代理、資料查證、監看、書籤 |
| UC-056 | 讓 Bot 找題目、建站、維護、收贊助，經營小網站；Bot依四條規則獨自營運並自修上線初期錯誤 | Grok Bot／Cursor 代理／Stripe 外掛；Grok Bot／Next.js／Vercel | [作者自述＋第三方影片拆解＋網站公開頁已讀＋日文Zenn營運紀錄（計測重複、遷移500、雲端登入被擋）；收入流量未核](cases/056-agent-built-microbusiness-site.md) | 工作｜網站、營運、電子報、多代理 |
| UC-057 | 在自己筆電架 GitHub 自架 runner，先講好安全邊界 | Grok Bot／GitHub Actions／Windows 筆電 | [作者自述＋截圖＋GitHub 官方安全文件；未重現](cases/057-self-hosted-ci-runner-on-laptop.md) | 開發｜CI、本機執行、權限、核准 | 
| UC-058 | 把整場網球錄影剪成每一分，減少等待 | Meta Muse | [作者自述仍在改善；未看成片、未重現](cases/058-tennis-match-dead-time-editing.md) | 創作｜影片、運動、剪輯、驗收 |
| UC-059 | 找居家清運商、核准詢價，再確認預約；dots 多日聯絡搬家業者 | Meta Muse；ChatGPT dots／Gmail／Shiply | [媒體作者使用報告＋OpenAI 員工 dots 搬家長文自述；未確認完工、節省金額未核、未重現](cases/059-home-service-quote-handoff.md) | 生活｜家務、詢價、預約、核准 |
| UC-060 | 有人在 X 標記就依附出處的資料庫自動回答，敏感題留給人 | Grok Bot／X／公開 GitHub 資料庫 | [作者自述＋公開帳號與資料庫已讀＋官方 X 讀取文件；答案未逐筆核、未重現](cases/060-x-mention-sourced-answer-bot.md) | 工作｜每日、X、自動回覆、知識庫 |
| UC-061 | 窗口 Bot 派工給專責 Bot，固定指令格式、證據驗收與工作台帳 | Grok Bot／Cursor Cloud Agent／AI-PLC；Grok Bot 指揮本機 Codex 命令列；ChatGPT dots 經 Slack 受理 | [作者自述＋截圖＋公開提示詞＋官方多 Bot 文件＋本機 Codex 字幕 App 截圖自述＋dots 固定 commit 指示書與受理確認文章；未重現](cases/061-dispatcher-bot-typed-commands-ledger.md) | 開發｜多代理、核准、驗收、派工 |
| UC-062 | 逐頁對照 Figma 與 Android 程式，找出實作差異 | Grok Bot／Figma／Android／JSON | [作者留言自述；未取得報告與程式、未重現](cases/062-figma-android-implementation-audit.md) | 開發｜設計、Figma、驗收、程式 |
| UC-063 | 盤點並整理 Plex 媒體庫命名、海報與備份 | Grok Bot／Plex | [論壇作者自述＋Plex 官方操作限制；未重現](cases/063-plex-media-library-housekeeping.md) | 生活｜影片、檔案整理、備份、驗收 |
| UC-064 | 核對數學命題、反例搜尋與 Lean 證明檢查 | ChatGPT dots／Lean | [作者自述＋公開程式、CI及登記；未獨立重跑](cases/064-math-proof-review-formalization.md) | 學習｜科研、多代理、形式驗證、驗收 |
| UC-065 | 寄件驗證全過卻可疑的信：拆解隱藏連結、起草回報，再設只標記的釣魚巡檢；Muse依「顯示名稱與寄件網域不一致」等法則清理四千多封舊信，刪除前逐批核准，伺服器日期搜尋會少算改抓全部標頭本機篩 | Grok Bot；Meta Muse（IMAP信箱） | [作者自述＋截圖；Bot 報告與 routine 指令未取得、未重現＋11-15併入日文Qiita大批釣魚信清理自述（數字未核）](cases/065-suspicious-email-security-review.md) | 生活｜收件匣、資安、釣魚、排程 |
| UC-066 | 請 Agent 稽核自己一週的用量，找出空跑排程與未標用途子代理；每週五覆寫交接筆記並刷新單一用量報告頁（只建議不實作）；多Bot團隊每月盤點、精簡與通知減量；匯出用量CSV請主Bot分析；每週檢視只改一兩處；先查每條routine有無停止條件與上限；郵件Bot寫一次分類腳本、之後只讀摘要；Muse盤點每輪必讀常駐檔並壓縮（安全規則不動）；百分比只到1%時讓Muse唯讀加總內部逐則紀錄、用跳格點校正換算比；Bot團隊15條精簡規則（只報卡關、沒變化不說話、API呼叫當預算、共用規則手冊）；重的routine先查本週用量、超過80%就跳過，每天問各Bot在等什麼並對照實際對話只給一張待辦清單 | Meta Muse；Grok Bot（13 Bot團隊＋公開盤點外掛；用量CSV分析；10角色Bot營運規則） | [作者自述＋公開稽核頁已讀＋日文集中窗口兩天破綻與每月盤點自述＋盤點外掛README（未執行）＋用量表與Bot分析截圖＋日文10 Bot精簡規則自述＋每週檢視後自動化占5%自述＋中文教學站routine指令自檢腳本自述＋郵件Bot改寫分類腳本只讀摘要自述與模板頁＋日文Muse常駐檔壓縮自述＋日文Muse內部紀錄逐則加總與跳格校正自述＋英文工具選擇稽核自設提示＋英文每週五交接筆記與用量儀表板自述；數據未核、未重現＋11-10併入每週一由一個Bot唯讀檢查其他Bot的規則衝突與多餘routine＋11-12併入稽核Bot把只在檢查的routine改成cron腳本、有發現才喚醒（英文自述）＋11-14併入「用量管家」Bot每週依用量排名Bot與routine、判斷值不值得、依可省量排序建議（英文自述，數字未核）＋11-15併入英文Bot團隊15條精簡規則自述（無前後數字）](cases/066-agent-token-usage-self-audit.md) | 開發｜排程、用量稽核、多代理、巡檢 |
| UC-067 | 替代理建立的雲端工具維護重建手冊與狀態盤點；Grok Bot 雲端電腦分類／每日備份到 GitHub；隊長Bot彙整全隊職責與例行任務成復原手冊、每月1日更新；dots 自己定期把 Automation／規則匯出到私有倉庫、對話變亂時開新 dot 讀回；每晚把多Bot共用電腦加密備份到自家Mac mini SSD並抽回逐檔比對；開源腳本從本機唯讀匯出Bot、routine與自建技能成Git純文字（不含記憶，非官方API） | Meta Muse／Git；Grok Bot／GitHub；ChatGPT dots／GitHub | [Muse 重建手冊＋多則 Grok Bot 備份自述（含 fine-grained／gh 裝置碼、重置後 Tailscale 身分恢復、每週三處備份變體）＋官方文件＋快照回滾且備份同時失效的二手轉述（待驗證）＋日文作者復原手冊自述＋日文作者 dots 設定匯出與重建自述＋英文作者每晚加密備份到本機SSD、抽回1,696／1,696檔相符自述；無還原結果、未重現](cases/067-agent-app-rebuild-manual.md) | 開發｜備份、驗收、排程、文件 |
| UC-068 | 排程要用自己的 Mac 卻常未連線：先查原因、只改必要設定再實測 | Grok Bot 桌面版（macOS） | [作者提示詞＋截圖＋Cursor 論壇員工說明；修改後排程結果未取得、未重現](cases/068-mac-local-helper-away-diagnosis.md) | 開發｜本機執行、排程、故障診斷、驗收 |
| UC-069 | 跨工具搬移待辦，核對漏件、附件與歷史日期 | Grok Bot／Trello／Todoist | [作者實際使用自述＋官方限制；未重現](cases/069-task-migration-reconciliation.md) | 工作｜資料移轉、待辦、驗收、備份 |
| UC-070 | GitHub 停權後改走本機建置與 Cloudflare 發布 | ChatGPT dots／Codex／Mac／Cloudflare | [作者長文自述＋截圖；未重現](cases/070-github-outage-mac-cloudflare-publish.md) | 開發｜部署、故障診斷、核准、跨代理 |
| UC-071 | 把 dots 不可逐筆編輯的記憶改放本機 Obsidian；多家代理共用同一 vault（各Bot資料夾、只追加紀錄、共用收件匣）；dots讀Grok Bot的Notion日報發現行事曆未改先問本人；Grok Bot一段提示詞建second-brain資料夾、先讀index.md再開相關筆記；Obsidian官方Connectors：dots經ChatGPT外掛、Grok Bot外掛、Muse雲端無法用CLI | ChatGPT dots／Obsidian；Grok Bot／Muse／Hermes 共用 vault；dots／Grok Bot／Notion；Grok Bot（雲端電腦）＋開源obsidian-second-brain | [作者教學串＋官方記憶 FAQ＋跨供應商共用 vault 自述與截圖＋日文作者單次衝突確認自述；未重現＋11-15併入英文開源作者一次實跑自述（省量未量測）＋11-28併入Obsidian官方Connectors說明頁（官方，未安裝）](cases/071-obsidian-dots-visible-memory.md) | 工作｜筆記、本機執行、備份、排程 |
| UC-072 | 電話任務的身份揭露、核准與人工交接；Muse代打退款電話，資料不足先回頭問本人再重撥；Grok Bot只問光纖可否與價目、不簽約 | Grok Bot／DialBot／Bland AI；ClawCall 自述；電話訂餐自述；ClawCall 訂位模板；Meta Muse（美國商家通話測試功能） | [作者測試自述＋官方模板與費用＋電話訂披薩後自行向店家確認＋Bland 官方 Bot 自行開戶指南＋撥號前複誦核准的訂位模板自述＋Muse停車退款兩通電話自述＋Grok Bot光纖研究通話自述；影片未看、未重現](cases/072-phone-task-disclosure-handoff.md) | 工作｜電話、核准、驗收、交接 |
| UC-073 | 網站顧客路徑、頁面盤點與表格讀回驗收 | ChatGPT dots／Grok Bot／公開網站／Sheets | [作者使用、核對及漏頁反例；完整產物未取得、未重現](cases/073-customer-journey-content-audit.md) | 工作｜網站、內容稽核、驗收、核准 |
| UC-074 | 裝置事件喚醒後重新讀取資料並驗收 | ChatGPT dots／MCP Events／自建 MCP | [作者建置自述＋官方文件；未重現](cases/074-event-trigger-readback.md) | 開發｜實體裝置、事件觸發、驗收 |
| UC-075 | 就醫前整理健康摘要，診後追蹤建議與後續問題 | Muse／Grok Bot／ChatGPT dots | [作者長文自述；未重現](cases/075-health-appointment-briefing-coach.md) | 生活｜健康、門診、保險、驗收 |
| UC-076 | 從資料仲介站找出電話號碼並申請退出垃圾來電名單；回收門號找電信客服被擋；Bot專屬信箱自行退出；選舉季政治郵件／簡訊／來電模板；先唯讀盤點收件匣、核准清單後批次退訂，再由兩個Bot分工填仲介站表單與代點驗證信 | Grok Bot／Spam-Call Scrubber（含 DNCR 確認信、西班牙 Lista Robinson＋Gmail 退訂自述）；Meta Muse 回收門號實測（失敗） | [技能頁＋負責人轉貼＋使用者自述＋DNCR 確認信提示＋Lista Robinson 官方說明已讀＋CNET Muse客服機器人與仲介站表單皆被擋實測＋政治垃圾訊息模板頁與使用者貼標籤、退訂、每天8點複查自述＋使用者DNCR確認信由Bot專屬信箱代點自述＋收件匣盤點到雙Bot退出的使用者自述（2026-10-28補）；未重現](cases/076-spam-call-data-broker-optout.md) | 生活｜隱私、電話、排程、核准 |
| UC-077 | 雲端寫稿排版，再呼叫本機 Mac 發布腳本推到公眾號草稿箱並同步知識庫 | Grok Bot（雲端電腦＋本機 Mac）／公眾號腳本／飛書 lark-cli | [作者自述＋官方雲端與本機電腦文件；無截圖、未重現](cases/077-cloud-draft-local-script-wechat-publish.md) | 創作｜社群、發文、本機執行、核准 |
| UC-078 | 社群廣告租屋物件付訂金前，查產權、紀錄與仲介再檢舉 | Grok Bot | [作者單次自述；報告未取得、未重現](cases/078-rental-listing-scam-check.md) | 生活｜詐騙、租屋、資料查證、檢舉 |
| UC-079 | 業務信箱失效：測寄找退信、修別名、起草請重寄 | Grok Bot | [作者自述凌晨修復別名；無設定截圖、未重現](cases/079-business-email-alias-diagnosis.md) | 工作｜收件匣、故障診斷、核准、驗收 |
| UC-080 | 從多個信箱找出軟體序號，核對後存進密碼管理器 | Grok Bot／1Password CLI | [作者單則自述＋1Password CLI 與 Grok Bot 官方文件；無截圖、未重現](cases/080-email-license-keys-to-password-vault.md) | 生活｜收件匣、備份、資料移轉、權限 |
| UC-081 | Todoist 定時巡檢，先幫你想好下一步開場草稿 | ChatGPT dots／Todoist | [作者貼文＋任務截圖；未重現](cases/081-todoist-scheduled-headstart.md) | 工作｜待辦、排程、核准 |
| UC-082 | 管家／教練／營養師多 Bot 群聊管飲食訓練與睡眠；單一教練 Bot 每天5點喚醒、催交訓練截圖；單一飲食教練Bot設每日熱量預算、拍餐點照對照並依術後狀況改護心原則；dots依課表與動作庫每天寫訓練到Craft、每組記RPE回饋調整 | Grok Bot（多代理群聊＋技能／捷徑；單 Bot 排程）／ChatGPT dots＋Craft | [作者自述＋群聊與技能截圖＋另一作者單 Bot 文字自述＋2026-10-22英文作者增重飲食Bot對話截圖；第三方 Key 與端點未核、未重現](cases/082-multi-bot-fitness-coach-group.md) | 生活｜健康、多代理、運動、每日 |
| UC-083 | 依年級單元做出加注音可列印數學練習卷 PDF | Grok Bot | [作者貼文＋對話與卷面截圖；答案未逐題核、未重現](cases/083-printable-grade1-math-worksheet.md) | 學習｜出題、教學、驗收 |
| UC-084 | 依廚房、浴室條件篩選房源照片，交回候選工單 | Grok Bot／Notion | [作者部落格自述；未重現](cases/084-botops-tiered-fleet-notion-tickets.md) | 工作｜多代理、Notion、排程、工單 |
| UC-085 | Slack bug 回報先分流，雙週彙整產品行銷預讀 | Grok Bot／Slack／GitHub | [作者電子報自述；未重現](cases/085-slack-bug-triage-product-preread.md) | 工作｜Slack、分流、產品行銷、彙整 |
| UC-086 | 用 Muse 大量找演唱會完整影片，接便宜模型審核再核可 | Meta Muse | [作者部落格自述＋HN 討論待核；未重現](cases/086-muse-concert-video-scraping-pipeline.md) | 開發｜資料蒐集、網頁瀏覽、批次、驗收 |
| UC-087 | 散步語音交辦轉 Codex 任務，早上十分鐘電話對進度 | ChatGPT dots／Codex | [作者評測自述（含失敗紀錄）；未重現](cases/087-voice-walk-intake-codex-morning-call.md) | 工作｜語音、待辦、核准、多代理 |
| UC-088 | 翻信箱找退貨未退款訂單，擬信請商家處理 | Grok Bot／Gmail | [作者單則自述；未重現](cases/088-unrefunded-returns-inbox-chase.md) | 省錢｜退款、收件匣、核准 |
| UC-089 | 雲端重複檔案證據盤點與人工核准；三款代理同題清理行銷信、建寄件者總表後退訂 | Grok Bot／Drive；ChatGPT dots／Meta Muse／Gemini Spark | [法文作者實作自述＋PCMag作者三款對照實測；刪除與退訂結果未核](cases/089-digital-declutter-approval-plan.md) | 生活｜檔案整理、收件匣、退訂、核准 |
| UC-090 | 每天掃 24 小時內結算的高機率預測市場並查證判讀 | Grok Bot（排程） | [作者單則自述；未重現；不含下單](cases/090-daily-prediction-market-evidence-read.md) | 工作｜每日、研究、排程、資料查證 |
| UC-091 | 家庭 13 個單一職責 Bot：晨報、配偶簡訊、成績、帳單、購物車 | Grok Bot／YNAB／Twilio | [作者公開說明頁自述；未重現](cases/091-household-13-lane-bots.md) | 生活｜每日、家庭、多代理、核准 |
| UC-092 | 每個 Bot 一張能做／不能做職務頁，完成必留收據 | Grok Bot／Basecamp | [作者公開頁面自述；未重現](cases/092-desk-can-cannot-receipts.md) | 工作｜多代理、權限、驗收、維運 |
| UC-093 | 在地電子報代理團隊：研究填 Notion、業務談贊助 | Grok Bot／Notion／make.com | [訪談轉載摘要；影片未看、未重現](cases/093-local-newsletter-agent-team.md) | 創作｜電子報、多代理、Notion、業務開發 |
| UC-094 | 無法出席的會議讓 Bot 代入會，先揭露再記筆記 | Grok Bot | [作者單則貼文＋影片未看；未重現](cases/094-meeting-stand-in-disclosure.md) | 工作｜會議、筆記、揭露 |
| UC-095 | 功能使用率與錯誤紀錄交叉分析 | Grok Bot／PostHog／Sentry／Linear | [葡文作者實際使用自述；未重現](cases/095-product-usage-error-correlation.md) | 工作｜產品分析、故障診斷 |
| UC-096 | 正式服務日誌與部署時間線初判；銷售半夜來信，Bot用只讀權限跨程式碼／資料庫／日誌／工單先初判 | Grok Bot／Loki／Grafana／VPS；Grok Bot／Gmail／Jira等只讀 | [葡文作者實際使用自述＋V2EX中文回覆自述；未重現](cases/096-production-log-deploy-triage.md) | 開發｜日誌、部署、故障診斷 |
| UC-097 | 把分散的公開資料，疊成持續更新的地圖 | Grok Bot／Google 衛星底圖／公開資料 | [作者實際使用自述；未重現](cases/097-public-gis-layer-map.md) | 開發｜地圖、資料整合、排程 |
| UC-098 | 把多份工程 PDF，整理進固定 Excel 欄位 | Grok Bot／PDF／Excel | [作者實際使用自述；未重現](cases/098-engineering-pdf-excel-extraction.md) | 工作｜文件擷取、試算表、驗收 |
| UC-099 | 每天放入旅行照片，回來就有按天編好的紀念冊 | Grok Bot／照片資料夾 | [作者實際使用自述；未重現](cases/099-travel-photo-scrapbook.md) | 創作｜照片、旅遊、編輯、驗收 |
| UC-101 | 先篩掉不合資格的招標，再把值得投的機會交給你 | Grok Bot | [作者實際使用自述；未重現](cases/101-procurement-capability-shortlist.md) | 工作｜招標、能力比對 |
| UC-102 | 法規改了，先找出公司哪張安全表單需要修 | Grok Bot | [作者實際使用自述；未重現](cases/102-regulatory-change-safety-form-draft.md) | 工作｜法規、文件修訂 |
| UC-103 | 兩份保險方案資料對不起來，先列出需要人工確認的差異 | Grok Bot | [作者實際使用自述；未重現](cases/103-insurance-crm-plan-code-reconciliation.md) | 工作｜CRM、資料校對、隱私 |
| UC-104 | 把家譜變成看得懂的生命時間線，再印成海報 | Meta Muse | [作者實作自述；未重現](cases/104-genealogy-animation-print.md) | 創作｜家譜、資料視覺化、動畫、列印 |
| UC-105 | 抽屜裡的舊禮物卡，整理成餘額與人工待查清單 | Meta Muse | [作者實作自述；未重現](cases/105-gift-card-balance-inventory.md) | 省錢｜禮物卡、盤點、試算表、驗收 |
| UC-106 | 把角色圖做成8張動態LINE貼圖，連申請包一起備好 | ChatGPT dots | [作者實作自述；未重現](cases/106-animated-line-sticker-submission-package.md) | 創作｜貼圖、動畫、格式驗收、多語文案 |
| UC-107 | 找回散落各站的舊文章，做成每天聽一篇的私人回憶集 | Meta Muse | [產品員工實作自述，原主持人整理；未重現](cases/107-old-blog-private-audio-archive.md) | 生活｜舊文復原、數位保存、語音、每日 |
| UC-108 | 打一場球後，把逐桿資料變成看得懂的賽後回顧 | Meta Muse | [產品員工實作自述，原主持人整理；未重現](cases/108-golf-round-practice-data-review.md) | 生活｜高爾夫、數據分析、練習回顧、驗收 |
| UC-109 | 超市優惠券要逐張領？協助啟用後核對結果 | Meta Muse | [作者實作自述，較手動慢；未重現](cases/109-supermarket-coupon-activation.md) | 省錢｜優惠券、驗收 |
| UC-110 | 做遊戲雛形，再以人工試玩修正節奏 | ChatGPT dots／Roblox Studio | [作者實作自述；影片未看、未重現](cases/110-roblox-playtest-prototype.md) | 創作｜遊戲、試玩、驗收 |
| UC-111 | 工程資料對上圖面，留下可追查紀錄 | ChatGPT dots／PDF／DXF | [公司實作自述；工程正確性未核](cases/111-engineering-drawing-source-traceability.md) | 工作｜工程、圖面、溯源 |
| UC-112 | 把角色圖變成可轉眼的實體小模型 | Grok Bot／Bambu | [作者實作自述；未重現](cases/112-image-to-printable-articulated-model.md) | 創作｜3D列印、分件 |
| UC-113 | 建築模型的外牆與內裝方案比較 | Grok Bot／Sunburst | [作者實作自述；未重現](cases/113-architecture-material-visual-comparison.md) | 創作｜建築、材質、驗收 |
| UC-114 | 既有教材保留內容的省紙重排 | Grok Bot／PDF | [作者實作自述；未重現](cases/114-existing-worksheet-print-layout.md) | 學習｜教材、排版、列印 |
| UC-115 | 帶骨架與動畫的可重用角色資產 | Grok Bot／Three.js | [作者實作自述；未重現](cases/115-rigged-character-asset-export.md) | 創作｜3D角色、骨架、匯出 |
| UC-116 | Slack需求轉品牌一致的報價草稿 | Grok Bot／ChatGPT dots／Slack／文件 | [西文、日文作者實作自述；補跨檔條件同步反例，價格與對外交付未核](cases/116-slack-branded-quote-draft.md) | 工作｜報價、草稿、審核 |
| UC-117 | 故障產品保固換貨與到貨追蹤 | Grok Bot | [作者評論自述；品牌訂單未核](cases/117-warranty-replacement-tracking.md) | 生活｜保固、換貨、追蹤 |
| UC-118 | 代理郵件改收件者前的核准分流測試 | Grok Bot／Meta Muse | [作者虛構商家測試；未重現](cases/118-agent-email-rerouting-consent-test.md) | 開發｜收件匣、核准、測試 |
| UC-119 | 夢幻球隊先發建議與核准後調整 | Meta Muse | [作者實作自述；得分未獨立核](cases/119-fantasy-lineup-approval-review.md) | 生活｜運動、名單、核准 |
| UC-120 | 自然結構照片到材料模擬與樣件 | Grok Bot／Bambu Studio | [研究者實作自述；實物性能未驗](cases/120-bioinspired-material-simulation-specimen.md) | 學習｜材料、模擬、製造 |
| UC-121 | 跨領域創意參考圖與視覺分類表 | ChatGPT dots／Pinterest | [日文作者實作自述；表格未核](cases/121-visual-reference-classification-sheet.md) | 創作｜圖片、分類、溯源 |
| UC-122 | 音訊到xLights燈光秀序列草稿 | Grok Bot／xLights | [作者實作自述；配置有限、影片未看](cases/122-audio-lightshow-sequence-draft.md) | 創作｜燈光、音樂、驗收 |
| UC-123 | 手遊日常素材收集與人工接手 | ChatGPT dots | [作者實作自述；遊戲條款及紀錄未核](cases/123-mobile-game-resource-handoff.md) | 生活｜遊戲、接手、中止 |
| UC-124 | 車輛手冊與維修紀錄的保養待核清單 | Grok Bot／Road Trip | [作者實作自述；保養判斷未核](cases/124-vehicle-maintenance-record-review.md) | 生活｜車輛、保養、核對 |
| UC-125 | 摩斯解碼器硬體在環測試與修正 | Grok Bot／ESP32 | [德文作者實跑；附件未讀、未重現](cases/125-morse-decoder-hardware-loop-test.md) | 開發｜硬體、音訊、測試 |
| UC-126 | 屋頂工程許可、檢查及保險通知準備 | Grok Bot | [承包商實作自述；行政核准未核](cases/126-roofing-prework-admin-handoff.md) | 工作｜工程、表單、核准 |
| UC-127 | 跨語音與Slack日曆錯置修正 | ChatGPT dots／Calendar | [韓文作者實驗；虛構工作坊](cases/127-cross-channel-calendar-correction.md) | 工作｜日曆、錯誤修正、驗收 |
| UC-128 | 測試SQL月別稅類營收查詢覆核 | Grok Bot／SQL | [德文作者測試；查詢正確性未核](cases/128-test-database-revenue-query-review.md) | 工作｜資料庫、營收、核對 |
| UC-129 | 門市庫存快照、缺貨與賣速分母驗收 | Grok Bot／CSV | [作者實作及計算錯誤報告；未重現](cases/129-store-stockout-velocity-audit.md) | 工作｜庫存、資料合併、缺貨、驗收 |
| UC-130 | 備品門檻補貨、批准及訂單台帳對帳 | Grok Bot／Notion／Amazon | [作者受控實購測試；回寫延遲與權限限制](cases/130-supplies-reorder-ledger-reconciliation.md) | 工作｜備品、補貨、核准、對帳 |
| UC-131 | 學生示範影片與程式作品教師預審 | ChatGPT dots／Whisper／GitHub | [原作者已用自述；回饋正確性未核](cases/131-student-demo-code-prereview.md) | 學習｜教學、作品、影片、覆核 |
| UC-132 | 播客逐字稿分說話者與檢索前處理 | Grok Bot／Foundry | [原作者部分完成自述；RAG未完成](cases/132-podcast-transcript-retrieval-preparation.md) | 學習｜播客、逐字稿、資料整理、檢索 |
| UC-133 | 餐廳菜單轉螢幕閱讀器標題式網頁 | Meta Muse | [原作者實用自述；成品及現版未驗](cases/133-screen-reader-menu-reformat.md) | 生活｜無障礙、菜單、螢幕閱讀器、網頁 |
| UC-134 | 手寫廚房訂貨單（或估料表）到供應商購物車 | Grok Bot／TEACH／ChatGPT dots | [原作者失敗後示範重跑；仍有錯誤＋11-09併入ChatGPT dot依估料表建燈具供應商購物車變體（自述2小時→30分）](cases/134-handwritten-kitchen-order-cart.md) | 工作｜餐飲、訂貨單、示範、驗收 |
| UC-135 | 課間空檔與步行時間的校園餐次安排 | Grok Bot／Calendar | [原作者已建日曆自述；路線營養未驗](cases/135-campus-meal-window-planning.md) | 生活｜校園、用餐、行程、步行 |
| UC-136 | 社區公園需求、造價與資金途徑提案 | Meta Muse | [作者已備提案自述；無核准或募資結果](cases/136-community-park-feasibility-proposal.md) | 工作｜社區、公共空間、提案、證據 |
| UC-137 | 到圖書館才發現還沒設定列印？先把PDF排進佇列 | Meta Muse／Stanford Cardinal Print | [作者實作自述；未重現](cases/137-visitor-print-queue-handoff.md) | 生活｜列印、文件、交接、驗收 |
| UC-138 | 路燈壞了？先找對設備編號，再送修並追蹤回信 | Grok Bot | [作者實作自述；未重現](cases/138-streetlight-fault-report-handoff.md) | 生活｜公共設施、報修、交接 |
| UC-139 | 旅行丟了包？先查失物招領清單，找到候選再認領 | Grok Bot | [作者實作自述；未重現](cases/139-lost-property-match-search.md) | 生活｜旅遊、失物、搜尋、核對 |
| UC-140 | 機器人只看到平面影像？先驗證估距，再談移動 | Meta Muse／Depth Anything V2 | [作者實作自述；未重現](cases/140-monocular-depth-robot-offline-review.md) | 開發｜視覺、機器人、估距、驗收 |
| UC-141 | 停車時掉了多少電？把車輛讀值和資料中斷一起看 | Meta Muse／Rivian | [作者實作自述；未重現](cases/141-vehicle-telemetry-gap-dashboard.md) | 生活｜車輛、遙測、看板、資料缺口 |
| UC-142 | 以前分享給某人的資料夾，現在還有哪些能被打開？ | Grok Bot／Google Drive | [作者自述；未重現](cases/142-historical-folder-access-revocation.md) | 工作｜共享權限、資料夾、核對、核准 |
| UC-143 | 可能有遺忘的款項？先查官方條目，別把找到當領到 | Grok Bot／Meta Muse／MissingMoney | [作者自述；未重現](cases/143-unclaimed-property-candidate-handoff.md) | 省錢｜公開查詢、候選核對、認領、交接 |
| UC-144 | 把古籍變成可對照原文的譯作，疑義別藏起來 | Grok Bot／Via Patrum／多提供者AI | [作者自述＋公開譯作；未重現](cases/144-classical-translation-source-review.md) | 學習｜翻譯、古籍、來源查證、驗收 |
| UC-145 | 同一份調查表一直重抄？用假資料先驗證每個欄位有沒有漏 | Grok Bot／ChatGPT／Claude | [作者實驗／使用報告；未重現](cases/145-offline-standard-form-field-validation.md) | 工作｜表單、離線工具、欄位核對、驗收 |
| UC-146 | 補助文件看似齊了？先核每一項要求有沒有證據 | ChatGPT dots／Google帳號資料 | [作者實驗／使用報告；未重現](cases/146-grant-supporting-document-gap-check.md) | 生活｜補助、文件核對、缺漏、交接 |
| UC-147 | 一桌人想吃的不一樣？先讓偏好代理提出、拒絕再修訂 | Grok Bot／webhook／mirai-menu | [作者實驗／使用報告；未重現](cases/147-group-meal-bot-negotiation-demo.md) | 開發｜多代理、協商、餐飲、原型 |
| UC-148 | 課程時間打架、學分又怕重算？先用規劃表找待核問題 | Grok Bot／課程資料／後續Claude Fable共同開發 | [作者實作／使用報告；未重現](cases/148-course-degree-planning-prototype.md) | 學習｜選課、衝突、學分、規劃 |
| UC-149 | 投稿說送出了，頁面真的上線了嗎？ | ChatGPT dots／公開目錄 | [作者實作／使用報告；未重現](cases/149-directory-submission-live-link-verification.md) | 工作｜投稿、狀態核對、連結、驗收 |
| UC-150 | 日期看起來沒錯，公式卻算不動？先找資料型別問題 | ChatGPT dots | [作者實作／使用報告；未重現](cases/150-spreadsheet-date-formula-repair.md) | 工作｜試算表、日期、公式、修復 |
| UC-151 | 房訂好了還不能直接入住？把付款失敗和門禁前置事項找出來 | Meta Muse／Booking／Gmail | [作者實作自述；未重現](cases/151-booked-stay-prerequisite-followup.md) | 生活｜旅遊、住宿、前置事項、追蹤 |
| UC-152 | 面試後記錄堆著？先把證據整理好，再由面試官判斷 | Grok Bot／Granola或錄影／ATS | [廠商員工實作自述；未重現](cases/152-interview-evidence-feedback-draft.md) | 工作｜面試、證據、草稿、人工覆核 |
| UC-153 | 準備下一次跑團？先把冒險、地圖和主持資料組起來 | ChatGPT dots／作者另用一般ChatGPT審查 | [作者實作自述；未重現](cases/153-tabletop-adventure-material-pack.md) | 創作｜桌遊、冒險、地圖、主持材料 |
| UC-154 | 採購合約卡在哪一段？把等待時間整理成待核統計 | Grok Bot／合約系統匯出／Sheets | [廠商員工實作自述；未重現](cases/154-contract-review-wait-time-analysis.md) | 工作｜採購、流程、等待時間、統計 |
| UC-155 | 早上工單臨時變了，誰還沒收到通知？ | Meta Muse／工單板／簡訊／Slack | [作者實作自述；未重現](cases/155-field-service-job-change-coordination.md) | 工作｜工單、現場服務、通知、核對 |
| UC-156 | 信箱搬到新平台了，舊信和新信都真的正常嗎？ | Grok Bot／作者未指明的遷移工具／Microsoft郵件服務 | [作者實作／失敗自述；未重現](cases/156-mail-system-migration-verification.md) | 開發｜郵件、移轉、驗收、備份 |
| UC-157 | 改一條線卻多出別的東西？別只看Bot自製預覽 | Grok Bot／Draw.io | [作者實作／失敗自述；未重現](cases/157-editable-diagram-geometry-readback.md) | 創作｜圖面、幾何、圖層、驗收 |
| UC-158 | 收過款卻漏了出貨單？別用猜的地址和商品補回去 | Grok Bot多代理／Cursor／Stripe／Prodigi | [作者實作／失敗報告；未重現](cases/158-paid-orphan-order-recovery-review.md) | 工作｜訂單、對帳、履約、失敗 |
| UC-159 | 畫得不像就重來？先檢查筆刷、填色與工具模式 | Grok Bot／Krita／Paint | [作者實作／失敗報告；未重現](cases/159-reference-portrait-brush-fill-failure.md) | 創作｜繪圖、筆刷、填色、失敗 |
| UC-160 | 不只生成外殼：印出來、裝起來、玩過才知道哪裡不對 | ChatGPT dots／ESP32-S3／外殼CAD | [作者實作／失敗報告；未重現](cases/160-handheld-device-integrated-prototype.md) | 開發｜實體原型、韌體、外殼、驗收 |
| UC-161 | 比較AI答案前，先檢查原文、拒答和測試條件有沒有漏 | Grok Bot／公開CSV／作者後續使用OpenAI模型與Codex | [作者實作報告；未重現](cases/161-cross-model-response-dataset-audit.md) | 學習｜模型評估、資料集、來源、驗收 |
| UC-162 | 模型變輕了，重要零件還看得見嗎？ | ChatGPT dots／作者未指明的建模與渲染工具 | [作者實作報告；未重現](cases/162-mesh-simplification-camera-state-review.md) | 創作｜3D、減面、相機、驗收 |
| UC-163 | 舊文章搬家，別讓十年前的內容變成今天新發的 | Grok Bot／WordPress／EasyWP／既有匯出檔 | [作者實作／失敗報告；未重現](cases/163-legacy-cms-history-migration.md) | 工作｜網站遷移、歷史內容、轉址、驗收 |
| UC-164 | 只是關掉舊工單，為什麼Bot還在狂讀另一套系統？ | Grok Bot／Atlassian MCP／Jira／Zendesk瀏覽器 | [作者實作／失敗報告；未重現](cases/164-stale-ticket-retirement-scope-stop.md) | 工作｜工單、批次清理、限流、失敗 |
| UC-165 | 安全稽核只回大方向？要求指出哪一行、哪一條規則 | Grok Bot／合成Cisco設定／作者取得的CIS文件 | [作者實作報告；未重現](cases/165-offline-network-control-evidence-review.md) | 開發｜離線稽核、設定、證據、誤報 |
| UC-166 | 整張表靠右了，為什麼數字和問號還是顛倒？ | Grok Bot／Word／Excel／PDF檢視 | [作者實作報告；未重現](cases/166-bidirectional-document-reading-order.md) | 工作｜文件、雙向文字、試算表、驗收 |
| UC-167 | 選單看得到卻按不到？先留下位置、畫面和程式證據 | Grok Bot／Blocks.ai／Chrome | [廠商實作自述；原證據包未公開](cases/167-web-accessibility-evidence-pack.md) | 開發｜無障礙、網頁、證據、驗收 |
| UC-168 | 客戶傳來舊訂貨單？先找出缺貨色號和價格差異 | Meta Muse | [作者影片描述自述；影片未看、轉錄未核](cases/168-customer-order-availability-price-review.md) | 工作｜訂單、缺貨、價格、驗收 |
| UC-169 | 程式正常結束，結果卻全是零？先驗證載重真的進去了 | Meta Muse／數值求解器 | [公開對話與產物；未重跑，整體未驗證](cases/169-cantilever-solver-verification-failure.md) | 開發｜數值模擬、基準、單位、失敗 |
| UC-170 | 日落開燈、睡前關簾，先把觸發和例外講清楚 | Grok Bot／Home Assistant／MCP | [作者實作自述；無設定日誌](cases/170-home-scene-automation-review.md) | 生活｜居家、場景、自動化、驗收 |
| UC-171 | 信用報告錯誤的證據與爭議草稿 | Meta Muse | [作者自述；未取得報告與受理結果](cases/171-credit-report-dispute-evidence-preparation.md) | 生活｜信用報告、證據、草稿 |
| UC-172 | 個人歌單年代曲風分類與版本去重 | Meta Muse／Spotify | [兩位作者自述，含產品方；未逐曲核實](cases/172-personal-playlist-era-genre-curation.md) | 生活｜音樂、歌單、去重 |
| UC-173 | 前端效能假設實驗與回退 | Grok Bot／Fable／Lighthouse | [公開PR產物及作者自述；未合併、未重跑](cases/173-frontend-performance-hypothesis-experiments.md) | 開發｜效能、實驗、回退 |
| UC-174 | 有狀態批次表單中斷對帳 | Grok Bot | [作者實際操作與故障自述；無收據核付證據](cases/174-stateful-batch-form-reconciliation.md) | 工作｜表單、批次、對帳 |
| UC-175 | 團體代付分攤與收款對帳 | Meta Muse | [作者使用及分母錯誤自述；無原表與交易紀錄](cases/175-group-expense-obligation-reconciliation.md) | 生活｜分帳、代付、對帳 |
| UC-176 | 房產盡調資料包缺件與揭露審閱 | Grok Bot／Google Drive | [作者整理交付自述；原包與成交未核](cases/176-property-diligence-package-crosscheck.md) | 工作｜資料包、盡調、缺件 |
| UC-177 | 電路板來源與求解覆蓋核對 | Grok Bot／KiCad／Adom／Claude Code | [廠商實作與公開版本紀錄；未重現、無實體驗證](cases/177-pcb-design-solver-coverage-review.md) | 開發｜電路板、來源、覆蓋 |
| UC-178 | 掃描頁圖文重建與完整性核對；掃描PDF轉可重排EPUB附校對紀錄 | Grok Bot／PDF／Markdown／EPUB | [作者失敗實作自述＋另一作者成功自述；原件與成品未公開](cases/178-scanned-page-text-image-reconstruction.md) | 工作｜掃描、完整性、失敗、電子書 |
| UC-179 | 對客郵件重複觸發流程修復 | Meta Muse／未具名郵件平台 | [官方具名測試者自述；無流程與事件紀錄](cases/179-duplicate-customer-email-flow-repair.md) | 工作｜郵件、自動化、重複觸發 |
| UC-180 | 相片庫標題與描述性中繼資料補齊 | Meta Muse／iCloud Photos | [作者部分處理自述；無寫回與恢復結果](cases/180-photo-library-descriptive-metadata.md) | 生活｜相片、描述、無障礙 |
| UC-181 | 出貨標籤與訂單履約準備 | Grok Bot／TikTok Shop；dots／Woo／Pirate Ship | [作者使用及後續失效自述；無寄件與交付紀錄](cases/181-shipping-label-fulfillment-preparation.md) | 工作｜電商、物流、標籤 |
| UC-182 | 依閱讀需求選書與圖書館預約；Grok Bot 從想讀清單挑可借書 | Meta Muse／未具名圖書館；Grok Bot／ブクログ | [作者預約及可取通知自述＋Grok Bot 選書截圖；預約與期限管理未見畫面](cases/182-library-book-selection-holds.md) | 生活｜閱讀、圖書館、預約 |
| UC-183 | 廣告活動設定到待發布，再交人檢查 | Meta Muse／Google Ads；Grok Bot／Meta Ads | [作者已配置自述＋Grok Bot暫停建立後核准上線自述；未核投放成效](cases/183-ad-campaign-configuration-review.md) | 工作｜廣告、設定、核准、驗收 |
| UC-184 | 大量郵件先篩出相關候選，別把它當最終證據審查 | Grok Bot／mbox | [作者已初篩自述；雲端上傳更正、完整性未核](cases/184-mail-archive-relevance-prescreen.md) | 工作｜郵件封存、初篩、隱私、驗收 |
| UC-185 | 活動資料到排行榜與人工核獎草稿 | Grok Bot／Canva | [作者使用自述；未核原始成績與獎狀](cases/185-event-results-leaderboard-awards.md) | 工作｜活動、排行榜、核准 |
| UC-186 | 假註冊造成寄信健康事故的核對 | Grok Bot／HubSpot | [作者事件及修復自述；恢復投遞未核](cases/186-registration-pollution-mail-health.md) | 工作｜退信、資料污染、事故 |
| UC-187 | 測繪批次XML生成與原軟體檢核 | Grok Bot／POSPac Complete | [業界作者實際支援案件自述；精度未核](cases/187-survey-batch-configuration-validation.md) | 工作｜測繪、設定、驗收 |
| UC-188 | 動態費率估算與充電時窗核對 | Grok Bot／PSE／Home Assistant | [作者運行自述；RCE對零售費率仍待核](cases/188-dynamic-tariff-charging-window-review.md) | 省錢｜電價、費率、充電 |
| UC-189 | 文章朗讀與波形影片返工 | ChatGPT dots／ElevenLabs | [日文作者成品自述；音訊影片未播放](cases/189-article-narration-waveform-review.md) | 創作｜朗讀、波形、驗收 |
| UC-190 | 服務帳單準備與寄送狀態核對 | Grok Bot／未具名管理軟體 | [作者已開票寄送自述；收件合規未核](cases/190-service-invoice-draft-reconciliation.md) | 工作｜工單、發票、核准 |
| UC-191 | 播客音樂廣告編排與聽審 | Grok Bot／Descript | [作者聽審後手改自述；上架未核](cases/191-podcast-segment-edit-listen-review.md) | 創作｜播客、音軌、時間碼 |
| UC-192 | 客戶討論收斂成開工需求 | ChatGPT dots／Slack | [作者實際協作自述；原決策文件未核](cases/192-client-requirements-decision-clarification.md) | 工作｜客戶、需求、決策 |
| UC-193 | 遺失對話的殘存資料復原與重開核對 | Grok Bot／Codex | [作者恢復自述；完整性未核](cases/193-deleted-conversation-readable-recovery.md) | 工作｜復原、對話、驗收 |
| UC-195 | 註冊旅程與完成事件時點核對 | Grok Bot／GA4 | [韓文作者實測自述；後續修正待做](cases/195-conversion-event-journey-timing-audit.md) | 工作｜分析、事件、驗收 |
| UC-196 | 私人陪練控制角色與事件紀錄驗收 | Grok Bot／StarCraft II／腳本控制器 | [公開對局與測試產物；修後真局未核](cases/196-private-game-session-log-validation.md) | 開發｜遊戲、事件、驗收 |
| UC-197 | 既有零件裝配的位置與介面驗收 | Grok Bot／CadQuery | [作者量測與圖片；原CAD未公開](cases/197-supplied-part-assembly-geometry-audit.md) | 開發｜CAD、裝配、驗收 |
| UC-198 | 實驗前文件缺口與教師確認 | Grok Bot／LabReady | [作者測試自述；影片與原包未核](cases/198-prelab-document-gap-review.md) | 學習｜實驗課、文件、缺件 |
| UC-199 | 比分直播排程與播放狀態核對 | Grok Bot／YouTube | [作者已用自述；頻道日誌未公開](cases/199-scheduled-score-stream-state-review.md) | 創作｜直播、排程、驗收 |
| UC-200 | 舊統計分析重跑與結果對照 | ChatGPT dots／R | [作者進行中比對自述；原碼數據未核](cases/200-prior-statistical-analysis-rerun-comparison.md) | 學習｜統計、重跑、驗收 |
| UC-201 | 傷害比較覆蓋與錯誤排名更正 | ChatGPT dots／Python／Node.js | [作者及公開更正；原數值未逐核](cases/201-damage-comparison-coverage-correction.md) | 開發｜比較、樣本、更正 |
| UC-204 | 審閱後原型到既有網站後台重建 | ChatGPT dots／未具名CMS | [媒體作者完成自述；差異回退未核](cases/204-reviewed-prototype-cms-rebuild.md) | 工作｜網站、原型、驗收 |
| UC-205 | 創作概念表達與命名年代核對 | ChatGPT dots | [作者完成自述；原語料未公開](cases/205-concept-origin-naming-chronology.md) | 創作｜源流、年代、來源 |
| UC-206 | 本人跨帳戶轉帳配對與漏記差額 | ChatGPT dots／YNAB | [作者使用自述；原帳本未核](cases/206-own-account-transfer-reconciliation.md) | 省錢｜記帳、轉帳、差額 |
| UC-207 | 多條閘門未觸發的運行複盤 | Grok Bot／routines | [作者失敗自述；模擬構想未執行](cases/207-trigger-gate-nonexecution-retrospective.md) | 開發｜條件、失敗、驗收 |
| UC-208 | 跨主機作業技能綁定與核准驗收 | Grok Bot／BlackOps MCP | [廠商實作自述；無原始日誌](cases/208-portable-skill-binding-approval-check.md) | 開發｜技能、移植、核准 |
| UC-209 | 跨試算表環境公式語意驗收 | ChatGPT dots／Excel／Google Sheets | [作者失敗自述；未修復驗證](cases/209-spreadsheet-cross-app-formula-validation.md) | 工作｜試算表、相容性、失敗 |
| UC-210 | 天文觀測條件與目標依據核對 | Grok Bot／Astronomer | [公開實作驗收；無野外驗證](cases/210-astronomy-conditions-target-planning.md) | 生活｜天文、規劃、驗收 |
| UC-211 | 版本化程序角色留痕與人工交接 | Grok Bot／Way We Do | [廠商實作自述；無完整後台紀錄](cases/211-versioned-procedure-role-handoff.md) | 工作｜程序、版本、交接 |
| UC-212 | 公共資料缺漏欄位有來源修訂提案 | Meta Muse／Excel | [公開表格產物；未逐值驗證或寫回](cases/212-public-dataset-field-update-proposals.md) | 工作｜資料、缺漏、來源 |
| UC-213 | 故事板動態特效時點比較與返工 | ChatGPT dots／Codex | [作者返工自述；平台連續動作待測](cases/213-storyboard-timed-effect-visual-review.md) | 創作｜特效、時序、驗收 |
| UC-214 | 發布產物與實際運行版本讀回 | Meta Muse／Codex／Python | [作者發布自述；業務與回退待驗](cases/214-release-artifact-runtime-identity-check.md) | 開發｜發布、環境、驗收 |
| UC-215 | 指定食譜信夾轉結構化收藏 | Grok Bot／Outlook／GitHub | [作者使用自述；原頁與排程未核](cases/215-recipe-inbox-structured-collection.md) | 生活｜食譜、收藏、驗收 |
| UC-216 | 拍攝組挑片與預設修圖交接 | Grok Bot／Lightroom Web | [作者使用自述；照片與計時未核](cases/216-photo-shoot-selection-preset-handoff.md) | 創作｜攝影、挑片、驗收 |
| UC-217 | HDL建置後功能回歸阻擋交付 | Grok Bot／Gowin／GHDL | [公開失敗報告；未重跑或燒錄](cases/217-hdl-build-functional-regression-gate.md) | 開發｜硬體、回歸、驗收 |
| UC-218 | 第三方技能安裝前來源版本與權限審閱 | ChatGPT dots | [公開審閱截圖；風險未獨立證實](cases/218-third-party-skill-install-trust-review.md) | 開發｜技能、版本、權限 |
| UC-219 | PDF內嵌導航與閱讀器書籤範圍驗收 | Meta Muse／forScore | [公開實作與手機展示；全冊未逐核](cases/219-pdf-internal-navigation-bookmark-validation.md) | 創作｜PDF、導航、驗收 |
| UC-220 | 二手商品官方召回候選排除 | Meta Muse／CPSC | [原貼截圖及公告；個別型號未核](cases/220-used-product-recall-candidate-screening.md) | 生活｜購物、召回、核對 |
| UC-221 | 本人簽署前後文件與完成副本交接 | Meta Muse／No Errands | [廠商自簽測試；原件與他人簽署未核](cases/221-human-signature-completed-copy-handoff.md) | 工作｜文件、簽署、交接 |
| UC-222 | 舊業務規則與新測試依據核對 | Grok Bot／Cursor／Jev | [作者測試自述；修後驗收未核](cases/222-legacy-business-rule-test-oracle-review.md) | 開發｜測試、規則、驗收 |
| UC-223 | 光電發電與電費帳期用量對照 | Meta Muse／SolarEdge | [原圖產物；估算公式未核](cases/223-household-solar-billing-period-reconciliation.md) | 省錢｜光電、帳期、用電 |
| UC-224 | 多剪影共同幾何反求與投影誤差驗收 | Grok Bot／WebGL2 | [公開數位原型；字樣部分失敗、未製造](cases/224-multi-shadow-shared-geometry-inverse-design.md) | 創作｜幾何、光影、驗收 |
| UC-225 | 支出收據缺件與交易憑證配對 | Grok Bot／Codex／Money Forward | [作者使用自述；原始配對未核](cases/225-receipt-transaction-evidence-matching.md) | 工作｜收據、對帳、缺件 |
| UC-226 | 展示照片與相框列印尺寸匹配 | Grok Bot | [作者完成自述；實體尺寸未核](cases/226-photo-wall-frame-print-fit.md) | 創作｜照片、尺寸、列印 |
| UC-227 | 地圖收藏分組與失效項目覆核 | Meta Muse／Google Maps | [作者使用自述；日期與實際清單未核](cases/227-saved-map-places-list-maintenance.md) | 生活｜地圖、收藏、整理 |
| UC-228 | 總電表波形與人工事件增量歸因 | Grok Bot／Home Assistant | [公開曲線與實作；原始量測未核](cases/228-household-power-waveform-attribution.md) | 生活｜能源、時序、反例 |
| UC-229 | macOS發佈簽署與公證證據鏈核對 | Grok Bot／Cursor／GitHub | [作者實作及公開PR；未驗下載包](cases/229-macos-distribution-signing-evidence.md) | 開發｜發佈、簽署、驗收 |
| UC-230 | 按人員報酬規則準備待審薪酬批次 | Grok Bot／CRM／Deel | [作者使用自述；無原表或支付證據](cases/230-compensation-batch-human-review.md) | 工作｜薪酬、規則、核准 |
| UC-231 | 多軌工程技術整備與粗混音交接 | Grok Bot／Ableton／Console 1 | [作者完成自述；無音訊驗證](cases/231-multitrack-session-rough-mix-handoff.md) | 創作｜音訊、混音、驗收 |
| UC-232 | 已購教材下載盤點與到檔核對 | ChatGPT dots | [作者親數到檔自述；未核內容完整性](cases/232-purchased-resource-delivery-reconciliation.md) | 學習｜下載、檔案、驗收 |
| UC-233 | 訂閱營收指標折扣口徑覆核 | ChatGPT dots | [作者已發現計算問題自述；無更正結果](cases/233-recurring-revenue-discount-definition-review.md) | 工作｜訂閱、營收、驗收 |
| UC-234 | 待寄附件與核定提案一致性關卡 | Grok Bot／SharePoint／Planner | [作者運作及攔錯自述；無原件日誌](cases/234-proposal-attachment-consistency-send-gate.md) | 工作｜附件、核准、驗收 |
| UC-235 | 歷史回測凍結紀錄與執行界線核對 | Grok Bot／NexusTrade；Grok Bot 跟單排行榜滾動回測 | [平台作者公開整理紀錄＋跟單回測作者自述與附圖；未獨立重跑](cases/235-backtest-freeze-evidence-boundary-review.md) | 學習｜研究、回測、失敗驗收 |
| UC-236 | 事件播放暫停保留與原狀恢復分析 | Grok Bot／事件原型 | [公開原型及修正；平台用途有限制](cases/236-event-playback-state-restoration-prototype.md) | 開發｜事件、恢復、反例 |
| UC-237 | 草圖零件STEP與製造規格交接 | Grok Bot／Claude Code／Xometry | [作者下訂自述；原檔實物未核](cases/237-sketch-part-step-manufacturing-handoff.md) | 開發｜CAD、零件、交接 |
| UC-238 | 外掛事件分發範圍與人工通報交接 | Grok Bot／WP Beacon | [公開事件報告；渠道與現況未獨立驗證](cases/238-release-channel-exposure-incident-review.md) | 開發｜資安、版本、證據 |
| UC-239 | 穿戴端雙向會話交付與歷史狀態驗收 | ChatGPT dots／Dot Link／Even G2 | [作者實機紀錄；延遲與版本限制保留](cases/239-wearable-conversation-delivery-state-validation.md) | 開發｜穿戴、會話、驗收 |
| UC-240 | 雙語受控詞彙與語意資料匯出 | Grok Bot／SKOS | [作者自述＋公開產物；未驗科學有效性](cases/240-bilingual-controlled-vocabulary-export.md) | 學習｜資料交換、驗收 |
| UC-241 | 社群參與申請疑似垃圾初篩與人審 | Meta Muse／Facebook | [作者使用自述；無準確率與原隊列](cases/241-community-participation-spam-review.md) | 工作｜社群、核准、驗收 |
| UC-242 | 航空公告與觀測簡報人工覆核 | Grok Bot | [作者使用自述；附件未讀、非飛行判定](cases/242-aviation-bulletin-observation-brief-review.md) | 工作｜公告、時效、覆核 |
| UC-243 | 口語影片逐詞字幕與直式成品交付 | Grok Bot | [作者自述及交付圖；未播放整片](cases/243-spoken-video-word-caption-delivery.md) | 創作｜字幕、同步、驗收 |
| UC-244 | 導航路線檔修復與裝置交接 | Grok Bot／Ride with GPS／Garmin | [作者修復自述；無原檔及安全驗證](cases/244-navigation-file-repair-device-handoff.md) | 生活｜導航、同步、驗收 |
| UC-245 | 目錄主單品與虛構配件穿搭方案 | Meta Muse | [作者使用自述；圖片未讀、非合身驗證](cases/245-catalog-outfit-composition-provenance.md) | 生活｜穿搭、生成圖、驗收 |
| UC-246 | 多方案會員權益扣抵順序診斷 | Meta Muse／Mindbody | [作者診斷自述；無修後驗收](cases/246-membership-entitlement-consumption-order-diagnosis.md) | 工作｜會員、扣抵、驗收 |
| UC-247 | 停車繳費證據與罰單初審交接 | Grok Bot | [作者提交自述；未核受理及裁定](cases/247-parking-citation-payment-evidence-review.md) | 生活｜停車、證據、核准 |
| UC-248 | 跨代理群聊資料揭露與單向交接 | Meta Muse／Telegram／OpenClaw | [作者失誤及改架構自述；隔離效果未驗](cases/248-cross-agent-conversation-disclosure-boundary.md) | 工作｜隱私、交接、驗收 |
| UC-249 | 閱讀頁序到單張八頁小誌拼版 | Grok Bot／Cursor／Flutter | [公開原碼與PDF預覽；未實印折](cases/249-eight-panel-zine-imposition-output.md) | 創作｜小誌、拼版、驗收 |
| UC-250 | 郵件資料搬遷與收信路由接管驗收 | Grok Bot／Microsoft／MXroute | [已併入 UC-156；補充頁不另計入 1,000 案目標](cases/250-mail-migration-data-routing-cutover.md) | 工作｜郵件、搬遷、驗收 |
| UC-251 | 軌道事件快照來源與數值差異核對 | Grok Bot／Cursor／CelesTrak | [公開快照及測試；根因未證、非安全判定](cases/251-orbital-snapshot-provenance-discrepancy-review.md) | 學習｜科研、來源、驗收 |
| UC-252 | 三表情境模型與董事會材料核對 | Grok Bot／Excel／簡報 | [作者交付自述；公式勾稽未驗](cases/252-three-statement-scenario-board-pack.md) | 工作｜財務模型、情境、驗收 |
| UC-253 | 自有問卷代理回覆與資料污染檢查 | Meta Muse | [單次自有問卷測試自述；無偵測成效](cases/253-survey-ai-response-contamination-review.md) | 工作｜問卷、研究品質、驗收 |
| UC-255 | 長期記錄版本合併與保護規則核對 | Grok Bot | [作者分批處理自述；完整匯出及恢復未驗](cases/255-active-memory-version-consolidation-review.md) | 開發｜版本、合併、驗收 |
| UC-256 | 互動推理故事的知情與證據解鎖驗收 | Grok Bot／Grok API | [公開測試含已知例外；未獨立執行](cases/256-interactive-mystery-knowledge-unlock-audit.md) | 創作｜故事、知識、驗收 |
| UC-257 | 前台來電覆蓋與留言送達對帳 | Grok Bot／Grok Voice Agent／PBX | [作者首日營運自述；無原始逐通紀錄](cases/257-inbound-call-coverage-message-reconciliation.md) | 工作｜電話、送達、驗收 |
| UC-258 | 掃描逆向重建的尺度與幾何核對 | Grok Bot／Fairsolid／build123d | [作者實作及失敗報告；無原真掃描成品](cases/258-scan-reconstruction-scale-topology-audit.md) | 開發｜掃描、幾何、驗收 |
| UC-259 | 多站觀測訊號的背景與穩健性對照 | Grok Bot／Python | [公開分析產物；未獨立重跑或審查](cases/259-multistation-observation-control-robustness.md) | 學習｜觀測、對照、驗收 |
| UC-260 | 缺少供應商資料的採購詢價分組 | Grok Bot／TEKAI／SAP Business One | [廠商示範資料庫自述；影片未讀](cases/260-vendor-master-gap-quotation-grouping.md) | 工作｜採購、詢價、核准 |
| UC-261 | 既有3D模型的圖像錨定展示 | Meta Muse／Blender | [作者自述及單幀畫面；追蹤未驗](cases/261-owned-model-image-anchor-display.md) | 創作｜3D、實境、驗收 |
| UC-262 | 角色動畫抽幀後的關鍵姿態覆核 | Grok Bot | [作者漏幀自述及對照介面；補選結果未驗](cases/262-animation-frame-pose-coverage-review.md) | 創作｜動畫、抽幀、驗收 |
| UC-263 | 帳務系統移轉的科目與試算表對帳 | Grok Bot／Conductor／SlowBooks | [作者相符自述；原帳與完整性未核](cases/263-ledger-migration-trial-balance-reconciliation.md) | 工作｜移轉、帳務、對帳 |
| UC-264 | 生成地塊的臨路關係與配置修訂 | Grok Bot／ArcGIS Online | [作者轉引修訂自述；原幾何未核](cases/264-generated-parcel-road-frontage-review.md) | 開發｜GIS、幾何、驗收 |
| UC-265 | 簡報灰階區辨與縮圖可讀性返工 | Grok Bot | [作者具體修訂及預覽；無完整量測](cases/265-slide-grayscale-distinguishability-review.md) | 創作｜簡報、色彩、驗收 |
| UC-266 | 論壇主持控時與追問備案 | ChatGPT dots | [主持人實際採用自述；原稿未核](cases/266-panel-moderation-timing-contingencies.md) | 工作｜主持、活動、控時 |
| UC-267 | NFC積分商店兌換與狀態核對 | Meta Muse／作者自行連接讀卡器 | [作者已建並使用自述；無原始台帳](cases/267-nfc-points-redemption-ledger.md) | 生活｜積分、兌換、驗收 |
| UC-268 | 客戶簡報到網站、圖文、短影片，整包核准後交發布草稿 | Grok Bot 五 Bot 模板／Zernio | [作者公開產物＋草稿讀回／清理回條；混合執行、未核發布](cases/268-agency-campaign-bundle-approval.md) | 工作｜行銷、多代理、核准、驗收 |
| UC-269 | 單台 VPS 交給系統管理 Bot：白話指令、每小時內容檢查、每週更新 | Grok Bot／VPS | [HN 作者使用自述＋第三方反駁；無日誌](cases/269-single-vps-sysadmin-bot.md) | 開發｜伺服器維運、排程、驗收、權限 |
| UC-270 | 從發票找自建替代，反覆修正後比較；盲測完成未核 | Grok Bot／Gmail | [作者自述＋完整內嵌長文；成本口徑矛盾、盲測未核](cases/270-subscription-replacement-blind-eval.md) | 省錢｜訂閱、自建替代、盲測、每日 |
| UC-271 | 未來轉機依卡片權益排行事曆；實際提醒未核 | Meta Muse／行事曆 | [作者行事曆寫入自述；落地提醒為未來意圖](cases/271-layover-lounge-access-calendar.md) | 生活｜旅遊、行事曆、提醒、權益 |
| UC-272 | 每天早晚查天氣，有雨才提醒帶傘 | 作者稱 Grok Bot／dots／Muse 皆可（截圖未標產品） | [作者自述＋訊息截圖；產品未明，保守計數暫待定](cases/272-rain-only-umbrella-alert.md) | 生活｜每日、天氣、提醒、排程 |
| UC-273 | 夜間讓個人代理接力指揮程式代理（清上下文、額度恢復續跑） | ChatGPT dots／Claude Code；Grok Bot／Codex | [兩位作者實作自述（Zenn 長文＋X 截圖）；無用量數字、未重現](cases/273-overnight-coding-agent-relay.md) | 開發｜跨代理、排程、額度、多代理 |
| UC-274 | 每月匯出 LinkedIn 人脈，直接問在某公司認識誰 | Grok Bot（Rolodex 模板）／信箱 | [作者自述＋公開模板頁；無名單或問答畫面、未重現](cases/274-linkedin-connections-monthly-rolodex.md) | 工作｜人脈、收件匣、排程、CRM |
| UC-275 | 個人電話交給 AI 總機，多層查核擋詐騙來電 | Grok Bot／Grok Voice／Telnyx | [作者自述＋架構圖；防詐執行未核，保守計數暫待定](cases/275-personal-phone-ai-receptionist-anti-scam.md) | 生活｜電話、詐騙、隱私、核准 |
| UC-276 | 分人員代理入口與輪詢耗額度失敗 | Grok Bot／Base44／Claude | [作者實作失敗自述；隔離及用量未核](cases/276-staff-agent-portal-routing-failure.md) | 開發｜權限、多人入口、輪詢 |
| UC-277 | 連續會議決議變更與原音追溯 | Grok Bot／Kanary | [作者使用自述；原音與差異表未公開](cases/277-meeting-decision-change-audio-trace.md) | 工作｜會議、版本對照、原音 |
| UC-278 | 加工中心軸與結構配置的3D概念比較 | Grok Bot／自建網頁 | [日文作者實作＋公開原碼；未執行、工程性能未驗](cases/278-machining-center-configuration-concept.md) | 開發｜機械、3D、參數、驗收 |
| UC-279 | 電話以韓語向航空公司改票，因非本人被拒 | Grok Bot | [作者自述成功通話與拒絕原因；無錄音](cases/279-airline-phone-rebook-identity-refusal.md) | 生活｜旅遊、電話、核准、驗收 |
| UC-280 | Notion 日報接 Slack，dots 落成任務並記工時 | ChatGPT dots／Notion／Slack／日曆 | [日文作者自述；無設定截圖](cases/280-notion-daily-slack-dots-hours.md) | 工作｜日誌、排程、工時、驗收 |
| UC-281 | Grok Bot 出 mockup，Claude 工人實作，截圖 QA | Grok Bot／Claude Opus／GitHub | [作者長文自述＋附圖；10-24併入PM Bot→PR精簡變體；專案未核](cases/281-grok-mockup-claude-worker-qa-pipeline.md) | 開發｜多代理、驗收、設計、程式 |
| UC-282 | 語音交給 dots，代登病患入口傳訊給醫師 | ChatGPT dots | [Pro 社群訪談自述；無操作錄影](cases/282-patient-portal-voice-to-message.md) | 生活｜健康、收件匣、核准、語音 |
| UC-283 | dots 接工作 App 實測 17 項與核准陷阱 | ChatGPT dots／多種外掛 | [作者對照畫面與 git log；未重跑](cases/283-dots-connected-apps-permission-pitfalls.md) | 工作｜驗收、權限、排程、故障診斷 |
| UC-284 | 延誤行李到達後的補購用品費用申請 | Meta Muse | [作者實際使用自述；無受理回條與付款證明](cases/284-delayed-baggage-status-expense-claim.md) | 生活｜旅遊、行李、報銷、核准 |
| UC-285 | 每天早上把 X 上的配音試鏡徵件寄成可回信調整的摘要 | Grok Bot／X／Bot 自有信箱 | [作者自述＋摘要信截圖；應徵結果未核](cases/285-x-voice-acting-audition-email-digest.md) | 工作｜每日、X、收件匣、求職 |
| UC-286 | 夜行列車個室全滿，改為每天早上查空位；雲主機規格售完後每30分鐘查貨並自動購買；在Bot雲端電腦登入微信每天搶專家號被判違規 | Grok Bot／JR西日本會員網站；Grok Bot／Hetzner；Grok Bot／微信 | [日文作者單則自述；無截圖、未訂到＋英文作者單則自述有貨即買下；無訂單證據＋中文V2EX失敗自述，申訴後恢復](cases/286-sleeper-train-room-sellout-daily-vacancy-watch.md) | 生活｜旅遊、每日、監看、比價、補貨 |
| UC-287 | 主 Bot 審站，雜務 Bot 自行註冊統計工具，先接預覽再等核准 | Grok Bot 多 Bot／Umami | [作者自述＋群組回報與後台截圖；正式上線未見](cases/287-bot-site-review-analytics-signup-preview.md) | 開發｜多代理、分析、驗收、核准 |
| UC-288 | 只用手機做出每天早上自動更新的主畫面個人看板 | Grok Bot／行事曆／X／Addness | [日文作者自述＋打碼看板截圖；連續更新未核](cases/288-phone-only-home-screen-daily-board.md) | 生活｜每日、看板、目標、日曆 |
| UC-289 | 第三方貼文逐項證據處置與保留佇列 | Grok Bot／TypeSafe Jev | [作者端到端實測自述；準確率未驗](cases/289-social-claim-evidence-triage.md) | 學習｜查證、來源、保留、多代理 |
| UC-290 | 選舉期間每天中午、晚上兩份附來源的民調與局勢簡報 | Grok Bot（排程） | [作者使用自述＋公開完整提示詞；無報告輸出，保守計數暫待定](cases/290-election-twice-daily-sourced-brief.md) | 學習｜每日、查證、選舉、新聞 |
| UC-291 | 暫定時間排進日曆的球賽，當天核對正式開球並問要不要改 | Grok Bot | [作者串文自述＋捷克文訊息截圖；日曆修正未見](cases/291-provisional-match-time-calendar-correction.md) | 生活｜日曆、運動、提醒、核准 |
| UC-292 | 新模型 API 試用：代開帳號、本人輸卡儲值、建金鑰並做手機測試台 | Grok Bot／DeepSeek 平台 | [作者自述＋流程與測試台截圖；扣款與金鑰保存未核、兩則金額不一](cases/292-new-model-api-signup-topup-console.md) | 開發｜API、付款前確認、帳號、驗收 |
| UC-293 | 一個 AI 起草研究報告、另一個逐點查核，Notion 稽核紀錄為準；變體：每天讓Grok Bot查核ChatGPT每日簡報，分開數字、觀點標示與配圖時效；Muse 每夜追加文章統計、ChatGPT 助手另作稽核 | Grok Bot／Kimi／Notion；ChatGPT＋Grok Bot | [作者長文自述；報告與稽核紀錄未公開＋英文作者單日查核串文自述](cases/293-draft-ai-audit-ai-notion-audit-record.md) | 學習｜查證、多代理、Notion、驗收 |
| UC-294 | 絕版收藏品每小時巡多家二手店與拍賣，上架即通知、本人下單 | Grok Bot／駿河屋等公開頁面 | [日文作者自述＋監看回報與訂購截圖；設定未公開](cases/294-rare-collectible-multi-shop-hourly-watch.md) | 生活｜二手、監看、收藏、排程 |
| UC-295 | 家庭共用日曆活動前 30 分鐘投放到廚房智慧螢幕並念出 | Grok Bot／Google Calendar／Nest Hub | [作者LinkedIn步驟自述＋影片（未看）；程式未核](cases/295-family-calendar-kitchen-display-voice-reminder.md) | 生活｜家庭、提醒、日曆、智慧螢幕 |
| UC-296 | 跨廠牌設備顯示互通 | Grok Bot／ESP32 | [作者完成自述；無原碼與安全驗證](cases/296-cross-vendor-device-display-bridge.md) | 開發｜互通、硬體、顯示、驗收 |
| UC-297 | 知識庫附件內容搜尋缺口補齊 | Meta Muse／ima | [作者19筆定位結果自述；未逐筆核](cases/297-knowledge-file-content-search-gap.md) | 工作｜知識庫、檢索、試算表、驗收 |
| UC-298 | 承諾提前量與既有任務期限校正 | ChatGPT dots／Monday.com | [作者核准後已修改自述；日期未核](cases/298-commitment-lead-time-task-date-reconciliation.md) | 工作｜承諾、期限、跨系統、核准 |
| UC-299 | 口述現場尺寸到初步圖稿交接 | ChatGPT dots／通話 | [作者交接完成自述；圖稿精度未核](cases/299-spoken-measurement-preliminary-drawing-handoff.md) | 生活｜裝修、尺寸、圖稿、專業交接 |
| UC-300 | 合資格服務紀錄到補助申請包 | Grok Bot／KIDSLINE／Excel | [作者自行提交自述；核准未核](cases/300-service-eligibility-subsidy-application-packet.md) | 生活｜補助、分類、材料、核准 |
| UC-301 | 技師群組完工回報到線索表 | Grok Bot／WhatsApp／試算表 | [作者運作自述；完整性未核](cases/301-technician-chat-closeout-lead-register.md) | 工作｜技師、完工、線索、回寫 |
| UC-302 | 人工標註校準郵件分流模型並切換 | Meta Muse／OpenRouter／決策模型 | [作者迭代及切換自述；留出評估未核](cases/302-labeled-inbox-classifier-optimization-cutover.md) | 開發｜標註、分類、評估、切換 |
| UC-303 | 漏看召回通知到補救申請 | ChatGPT dots | [作者完成申請自述；受理換修未核](cases/303-overlooked-recall-notice-remedy-application.md) | 生活｜召回、郵件、申請、核對 |
| UC-304 | 有來源更正經審核後限定範圍回讀 | Grok Bot／Python／SQLite | [作者實跑自述及公開程式；持續捕捉曾失敗](cases/304-reviewed-scoped-lesson-recall.md) | 開發｜記憶、證據、多代理、反例 |
| UC-305 | 本機影片模型最後階段交付失敗 | Grok Bot／Cursor／Wan | [作者實跑失敗自述；根因及修復未核](cases/305-local-video-final-stage-deliverability-failure.md) | 開發｜本機模型、影片、資源、驗收 |
| UC-306 | 素材圖批次與中繼資料提交 | Grok Bot／Upscayl／Adobe Stock | [作者300張上傳自述；審核與收益未核](cases/306-stock-image-batch-metadata-submission.md) | 創作｜素材圖、批次、中繼資料、提交 |
| UC-307 | 雲端PDF上傳內容完整性失敗 | Grok Bot／Google Drive | [作者大小比較及小檔控制自述；修復未核](cases/307-cloud-file-upload-byte-integrity-failure.md) | 工作｜檔案交付、PDF、傳輸、完整性 |
| UC-308 | 公開醫療資訊更新監看 | Grok Bot／Grok／Notion | [作者展示監看設定與追蹤表；效益未核](cases/308-personal-clinical-trial-daily-watch.md) | 生活｜每日、健康、監看、來源 |
| UC-309 | 購物平台體驗團每日兩次巡查與條件式代申請 | Grok Bot／Musinsa／Kakao 禮物 | [作者自述＋Bot回報截圖＋公開範本頁；中選與平台規則未核](cases/309-product-trial-campaign-daily-auto-apply.md) | 省錢｜每日、排程、申請、活動 |
| UC-310 | 雲端代理執行紀錄與錯誤原因歸因儀表板 | Grok Bot／Cursor Cloud Agents | [作者自述＋儀表板截圖；樣本小、原始紀錄未核](cases/310-agent-run-mistake-attribution-dashboard.md) | 開發｜多代理、模型評估、失敗、驗收 |
| UC-311 | 新模型測試提示批次執行與公開展示頁 | Grok Bot／DeepSeek V4.1 Flash／ChatGPT Sites | [作者自述與截圖已核；展示頁本輪403，提示詞與篩選未核](cases/311-new-model-prompt-batch-demo-gallery.md) | 開發｜模型評估、批次、網站、驗收 |
| UC-312 | 環境播放內容誤建本人待辦 | Grok Bot／Fieldy／Todoist | [已運作與誤判自述；未修復](cases/312-ambient-media-false-task-creation.md) | 生活｜語音來源、待辦、失敗 |
| UC-313 | 外部操作擔當移交的停止與完成對帳失敗 | ChatGPT dots／Codex | [作者競用時序自述；未證實重複寄送或修復](cases/313-external-action-assignee-handoff-race.md) | 開發｜多代理、停止、交接、失敗 |
| UC-314 | 代理附帶雲機的外接服務長駐失敗 | Grok Bot／Pi agent／Telegram | [作者已部署與休眠失敗自述＋中文常駐程式掉線、Bot誤報在線補充；無完整日誌、未重現](cases/314-agent-sandbox-always-on-service-failure.md) | 開發｜雲端環境、部署、可用性、失敗 |
| UC-315 | 工作與私人代理互調報稅文件，交接會計師 | ChatGPT dots（工作 dot＋私人 dot）／電子郵件 | [作者單則文字自述；無截圖與申報結果，待定](cases/315-work-personal-agents-tax-document-cpa-handoff.md) | 生活｜報稅、文件整理、跨代理、交接 |
| UC-316 | Slack 回報串：分流 Bot 去重、重現 Bot 截圖，人在同串修到合併 | Grok Bot Team Bot／BDK／Cursor Cloud Agents／Slack／Linear | [官方工作坊示範＋影片說明與 Team Bots 文件已讀；影片未看、未重現＋11-10併入個人開發者使用者回饋信→PR→測試→合併→發版變體（英文作者自述＋日文note編譯）](cases/316-slack-thread-triage-repro-bot-bug-fix.md) | 開發｜Slack、分流、多代理、驗收 |
| UC-317 | 夜巡四 Bot：凌晨自主選題、做原型、獨立驗收、晨報 | Grok Bot（四 Bot 群組 routine） | [繁中作者實作自述＋公開 repo 與 Demo；測試與晨報未公開、未重現](cases/317-nightly-explorer-builder-critic-prototype.md) | 開發｜每日、排程、多代理、驗收 |
| UC-318 | 新帳戶申請經核准後建立顧客 | Grok Bot／Power Automate／Shopify | [作者隔夜修通自述；無流程檔或顧客回讀](cases/318-approved-account-form-shopify-customer-flow.md) | 工作｜表單、核准、跨系統、驗收 |
| UC-319 | 家居照片逐物盤點與人工認領交接 | Grok Bot／Drive／Excel；本人轉Sheets | [作者完成清單與交接自述；表格、辨識與清空結果未核](cases/319-home-photo-item-inventory-claim-handoff.md) | 生活｜照片、盤點、試算表、人工交接 |
| UC-320 | 雙向待辦新增、完成與分類狀態同步 | Muse／Apple Reminders／Mac橋接 | [作者運作自述；衝突、離線與成本未驗證](cases/320-bidirectional-reminder-state-sync.md) | 生活｜待辦、雙向同步、狀態核對 |
| UC-321 | 自有專業內容轉互動決策工具與人工邏輯校正 | Muse／HTML／CSS | [作者交付自述；工具僅核標題，互動與決策品質未核](cases/321-expert-corpus-interactive-decision-tool.md) | 創作｜知識產品、決策分支、人工驗收 |
| UC-322 | 多平台創作者數據每日採集：固定腳本零 token 抓取，代理只做檢查與彙整；或在雲端電腦手動登入後台再交回Bot抓取 | Grok Bot／web-access Skill／Notion／儀表板 | [前批作者自述＋newtype作者文字自述；README歸屬已更正，048同流程版本不另計](cases/322-creator-metrics-zero-token-daily-collection.md) | 創作｜每日、數據儀表板、瀏覽器自動化、用量 |
| UC-323 | 每日AI新聞個人頁：逐則按有用／沒用，夜間改寫偏好筆記、隔天重選 | Grok Bot routine／Cloudflare Pages／Access／Workers KV | [前批作者自述；原文本輪未取得，暫不併核定數](cases/323-daily-ai-news-one-tap-feedback-preference-loop.md) | 學習｜每日、新聞、回饋學習、個人化 |
| UC-324 | 每日公開障礙消息→官方狀態頁查核與去重→雲端代理開PR、人合併 | Grok Bot／Cursor Cloud Agent／GitHub／SQLite | [公開PR及合併已核；212同流程版本不另計](cases/324-daily-outage-digest-verified-incident-db-pr.md) | 開發｜每日、資料庫、PR、來源查核 |
| UC-325 | 每晚通訊軟體提醒寫日記：語音隨口說，確認後同步文件與試算表 | Grok Bot／微信／飛書文件／Excel | [前批作者自述；未見目的檔，本輪原文待核](cases/325-nightly-voice-diary-prompt-confirm-sync.md) | 生活｜每日、日記、語音、人工確認 |
| UC-326 | 多家網購訂單匯整成已擁有清單，特賣時排除已有再推薦 | Grok Bot／Amazon／Yahoo!購物／樂天／Notion | [作者兩則文字自述；無截圖與產物，待定](cases/326-order-history-owned-items-sale-picks.md) | 省錢｜購物、所有物清單、Notion、特賣 |
| UC-327 | CAD材料庫的物性欄位與版本建置 | Grok Bot／未具名CAD | [原作者寫入自述；無材料庫與數值驗證](cases/327-cad-material-library-property-population.md) | 工作｜CAD、材料庫、版本、驗收 |
| UC-328 | 付費資料查詢報價升高後再次核准 | Meta Muse／AIsa | [廠商員工自述與原圖；有報告及停問，未核帳單](cases/328-paid-data-call-quote-variance-gate.md) | 工作｜付費API、報價、核准 |
| UC-329 | 多段代理對話在重啟後的續跑驗收 | Grok Bot／Cursor／Codex／Grok CLI／SQLite | [公開程式與有限實跑紀錄；假PASS及接力遺失保留](cases/329-durable-agent-chain-restart-recovery.md) | 開發｜多代理、中斷恢復、失敗 |
| UC-330 | 未支援智慧開關的分層排障與實體驗收 | Grok Bot／Home Assistant／Zigbee2MQTT | [作者完成自述；無原碼日誌，隱藏模式不受原廠支援](cases/330-unsupported-home-device-commissioning-validation.md) | 生活｜智慧家庭、故障診斷、實體驗收 |
| UC-331 | 網購未送達：代追物流與商家到退款入帳通知 | Grok Bot／商家／DHL | [前批作者自述；本輪原文403、與088重疊待核，不加數](cases/331-undelivered-purchase-carrier-merchant-refund-chase.md) | 生活｜退款、物流追蹤、網購 |
| UC-332 | X營運半自動：選題到草稿交給Bot，發文前人工核准；高頻routine配錯開的兜底檢查、依每週額度倒推每日用量；六Bot分工流水線與排程端離線導致重複發文的教訓；四Bot群組由工頭分派、發布Bot存進X草稿箱，六欄選題庫禁止估算；素材到飛書審稿後停，「進排期」與「定時刻」兩道閘門、沒給時間絕不猜；十Bot分工（早上趨勢簡報、晚上成效總結、鉤子與實驗結果存Notion庫） | Grok Bot／Typefully／Obsidian／Notion | [前批作者用法清單；本輪原文403、006流程版本；2026-10-22補兩位簡中作者routine截圖、用量與重複發文失敗自述，不加數；2026-11-01補簡中作者X Article自述；2026-11-04補簡中作者兩道閘門自述；2026-11-22補英文作者十Bot分工自述，不加數](cases/332-x-ops-semiauto-prepost-human-approval.md) | 創作｜每日、社群、發文、核准 |
| UC-333 | 外聯Notion跨代理記憶：Claude改文、Grok Bot讀流程 | Grok Bot／Claude／Notion | [前批作者自述；本輪原文未取得、071流程版本，不加數](cases/333-notion-cross-agent-outreach-memory.md) | 工作｜外聯、Notion、跨代理、記憶 |
| UC-334 | 自架ADS-B接收站：雙頻輪收、解碼改寫，再用前後數據比較加裝放大器的效果 | Grok Bot／PlutoSDR／Raspberry Pi 4／SAWbird+ | [原文本輪未取得，待核不加數；前批自述與圖表紀錄保留](cases/334-sdr-adsb-receiver-decoder-range-ab-test.md) | 開發｜硬體、無線電、效能量測、驗收 |
| UC-335 | 手動重新開啟的排程，又被Bot依舊約定關掉 | Grok Bot routines | [原文本輪未取得，待核不加數；前批失敗自述保留](cases/335-manual-routine-reenable-reverted-by-stale-instruction.md) | 開發｜排程、失敗、狀態同步、核准 |
| UC-336 | 自製圓形掌上裝置當Grok Bot語音入口：錄音上傳、轉文字、經MCP送達再回到螢幕；Apple Watch一鍵經Ray-Ban眼鏡與自己的Grok Bot即時通話、錶面顏色顯示Bot狀態；已root的舊Echo Dot按靜音鍵通話、Linux橋接xAI即時語音，做事的請求經webhook交幕僚長Bot再念出回覆 | Grok Bot／ESP裝置／Mac轉文字／MCP／Cloudflare Tunnel；自製iPhone＋Apple Watch App／Grok Voice API／Meta Ray-Ban；舊Echo Dot（已root）／Linux橋接／adb | [239跨裝置雙向會話版本，不另計；本輪未看原影片；2026-11-13補英文作者Watch語音App文字自述，無影片或原始碼；2026-11-14補英文作者Echo Dot公開how-to與參考程式，未執行、root不在範圍](cases/336-handheld-voice-terminal-mcp-relay.md) | 開發｜實體裝置、語音、MCP、延遲 |
| UC-337 | 每天早上從收藏的參考照隨機挑一張，換成自己的臉和髮型送來 | Grok Bot routine／ChatGPT圖像編修 | [050每日素材生成送達版本，不另計；本輪原文未取得](cases/337-daily-random-reference-photo-likeness-edit.md) | 創作｜每日、生成圖像、隨機不重複、排程 |
| UC-338 | 長途司機每天早上報工時，AI記週總、重算里程，再對薪資單 | Grok Bot（產品入口待核） | [單則文字自述；無截圖與核對結果，待定](cases/338-driver-daily-hours-log-paycheck-check.md) | 工作｜每日、工時、薪資核對、排班 |
| UC-339 | 跨產品舊交辦被重送成新要求 | Grok Bot／grok.com | [作者失敗自述；根因及修復未核](cases/339-stale-cross-product-request-provenance.md) | 工作｜跨代理、訊息來源、舊任務、失敗 |
| UC-340 | 搜尋代理實際工具回應與模型輸出分開驗收 | Grok Bot／Hermes／Ollama／SearXNG | [俄文作者實作自述；隔離及判讀未獨立核](cases/340-tool-response-evidence-capture-acceptance.md) | 開發｜搜尋、證據來源、工具紀錄、驗收 |
| UC-341 | 已封存任務受理新交辦後啟動，狀態仍封存 | ChatGPT dots／Codex桌面應用 | [作者失敗自述及事件摘要；單一任務、未重現](cases/341-archived-task-runtime-state-reconciliation.md) | 開發｜任務生命週期、封存、失敗、狀態驗收 |
| UC-342 | 每天早上6:30替兩個孩子各印一張著色頁 | Grok Bot／家用印表機 | [作者自述＋已上色成品照片；連續執行未核](cases/342-daily-kids-coloring-page-auto-print.md) | 生活｜家庭、每日、列印、生成圖像 |
| UC-343 | 國外高速公路拋錨、語言不通，Bot找保險救援表單代填 | Grok Bot | [作者單則文字自述；保險與表單未知、待定](cases/343-foreign-roadside-breakdown-insurance-form.md) | 生活｜旅遊、緊急、語言、表單 |
| UC-344 | 程式代理結束／卡住／需要人時以webhook叫醒Grok Bot通知 | Grok Bot／T3 Code／Claude Code／Codex／t3-done-notify | [作者自述＋公開原碼README與模板頁；未安裝、無使用紀錄](cases/344-coding-agent-session-attention-webhook-routine.md) | 開發｜跨代理、事件觸發、通知、多代理 |
| UC-345 | Muse抓孩子成績與缺交作業，顯示在自製電視首頁 | Meta Muse／Cloudflare Worker／tv-vibehack | [作者自述＋電視畫面截圖；取得方式與更新頻率未公開](cases/345-muse-school-grades-tv-ambient-board.md) | 生活｜學校、家庭、看板、實體裝置 |
| UC-346 | 出遠門前讓Bot把特斯拉設成出發時剛好充滿，出發後自動改回原設定 | Grok Bot／Teslascope | [作者實車測試自述＋計畫截圖＋公開技能全文；還原執行未見畫面](cases/346-tesla-road-trip-charge-prep-skill.md) | 生活｜電動車、技能、核准、自動還原 |
| UC-347 | 每天只讀孩子YouTube頻道公開留言，挑出可疑內容給家長 | Grok Bot（第三方模板YouTube Guard） | [作者自述＋螢幕錄影（未看）＋公開模板頁；每日執行未核](cases/347-child-youtube-channel-comment-safety-sweep.md) | 生活｜家庭、每日、網路安全、只讀 |
| UC-348 | 買房物件先由Bot依預算、學區、尖峰通勤過濾，通過才交房仲調揭露文件再估整修費；租屋版由Muse每天搜分類廣告、只在符合時通知 | Grok Bot／Zillow／Slack；Meta Muse／Craigslist、Facebook Marketplace | [作者單則文字自述；無截圖、篩選準確度未核；2026-10-22補HN租屋變體，不加數](cases/348-home-search-screening-realtor-disclosure-handoff.md) | 生活｜買房、篩選、交接、Slack |
| UC-349 | dots主動提醒詢問信，登錄Notion受理表、查行事曆空檔、存附候選日的回信草稿 | ChatGPT dots／Gmail／Notion／Google行事曆 | [日文作者自述＋流程示意圖；無實際畫面、未重現](cases/349-dots-inquiry-ledger-calendar-reply-draft.md) | 工作｜收件匣、Notion、日曆、草稿 |
| UC-350 | 主管平日晨報分工：dots讀內部資料存Notion，Grok Bot分角色收公開新聞與作品評價發Slack | ChatGPT dots／Grok Bot／Slack／Notion | [日文作者長文自述，含接收程式停擺、Auto-review卡關等失敗；無截圖](cases/350-manager-weekday-digest-dots-internal-grokbot-public-split.md) | 工作｜每日、晨報、多代理、Slack |
| UC-351 | Grok Bot只負責調度，重活交給雲端電腦上的OpenCode免費模型，做不好再換Pi Agent＋DeepSeek；外部CLI做完以webhook叫回、主Bot每天稽核新routine；在自家Mac以非互動指令輪用兩個Claude Code帳號與Codex、每小時把用量寫進Bot標籤；Grok Bot只抓X寫JSON、整理寫報告交本機Codex，多個routine錯開共用讀取上限；開源GAP讓Bot寫任務書派給同機Pi、等待或靠webhook叫回後親自驗收，刪除、寄信、付款、push不外派；用Tailscale外掛把Grok Bot單向接到自有VPS上的Hermes代理；本機Hermes唯讀讀原始信件與文件、Grok Bot每天只拿15行摘要規劃 | Grok Bot／OpenCode／Pi Agent／DeepSeek／Claude Code／Codex／Tailscale／Hermes | [中文作者四則串自述＋架構示意圖＋另一作者公開腳本（webhook叫醒）＋英文作者外包CLI與每日routine稽核自述＋日文作者本機多帳號分派與用量標籤自述＋簡中作者只抓取寫JSON自述與設定回覆截圖（2026-10-28補）＋簡中作者開源GAP（任務書→阻塞等待＋webhook兜底→親自驗收ack）與用量面板讀數自述（2026-11-12補）＋英文作者Tailscale外掛接自有VPS上Hermes自述（2026-11-27補）＋英文作者本機Hermes讀原始資料只交每日摘要自述（2026-11-29補）；無同工作前後對照、未重現](cases/351-grokbot-dispatch-only-offload-free-model-agents.md) | 開發｜多代理、派工、用量、隱私、每日 |
| UC-352 | 每天讓Bot讀flomo筆記，換一種洞察角度推送一則回顧 | Grok Bot／flomo | [中文作者自述＋單日推送截圖；接入方式與模板輪換未見、未重現](cases/352-daily-flomo-memo-insight-push-rotating-template.md) | 學習｜每日、筆記、自我回顧 |
| UC-353 | 雲端Bot與本機代理只經私有Git任務檔交接，雲端不對本機下命令 | Grok Bot／GitHub Actions／macOS launchd／本機代理 | [中文作者自述＋公開參考實作文件已讀＋同作者寫文→封面→雙平台發布用法自述（2026-10-26補）；公開版端到端未驗證、未重現](cases/353-cloud-local-agent-git-task-relay.md) | 開發｜跨代理、交接、事件觸發、權限邊界 |
| UC-354 | 每天從X書籤挑一個點子做成互動網頁demo，瀏覽器檢查後上線 | Grok Bot／Cursor雲端代理／Claude Code／Cloudflare | [英文作者多日貼文＋公開作品集；排程與檢查紀錄未見、未重現](cases/354-daily-bookmark-to-live-interactive-demo.md) | 創作｜每日、書籤、互動網頁、部署 |
| UC-355 | X發文教練Bot每天盤點原創與轉發、給隔天功課，兩週後看數據 | Grok Bot／X分析 | [英文作者三則貼文＋檢討與分析截圖；讀取方式未說明、未重現](cases/355-x-posting-coach-bot-daily-checkin.md) | 創作｜每日、社群、教練、發文 |
| UC-356 | 付費訂閱文章用瀏覽器側欄送給研究Bot，摘要並對照持股 | Grok Bot／Grok Bot Clipper（非官方）／Substack | [中文作者自述＋兩張截圖；持股對照結果未見、未重現](cases/356-paid-article-clipper-portfolio-check.md) | 學習｜投資研究、付費文章、瀏覽器擴充、資料查證 |
| UC-357 | 每天早上6點印出一頁加密貨幣晨報，每則標已確認／僅報導，另列被翻炒的舊聞 | Grok Bot／家用印表機 | [英文作者兩則貼文＋當日晨報全頁截圖；連續執行與列印方式未見、未重現](cases/357-daily-printed-crypto-sheet-confirmed-vs-reported.md) | 工作｜每日、晨報、資料查證、列印 |
| UC-358 | dots先把訂閱頻道整理成試算表學口味，每天傍晚挑10支影片放進非公開播放清單 | ChatGPT dots／Google試算表／YouTube | [日文作者自述＋播放清單截圖；存取方式與挑選規則未公開、未重現](cases/358-dots-daily-youtube-picks-private-playlist.md) | 生活｜每日、YouTube、推薦、試算表 |
| UC-359 | Bot依條件篩粉絲該不該回關、檢查關注名單可取關者，不同意就回饋理由；名單匯出CSV確認後慢速代退追；每晚只讀比對粉絲、回報誰退追，沒人退追就不發訊息 | Grok Bot／X | [中文作者文字自述（推薦4位、人工回關1–2位）＋繁中作者公開提示詞與726→362退追自述＋英文作者每晚退追通知自述（2026-11-13補）；無截圖、未重現](cases/359-x-follower-following-audit-criteria-feedback.md) | 創作｜社群、名單篩選、偏好校正、每日 |
| UC-360 | 住宅圖面與配色單轉分階段塗料清單，缺件由現場補入 | Grok Bot | [英文作者兩則實作自述；無原始估算表](cases/360-paint-stage-quantity-spec-cart.md) | 工作｜工程、採購、人工覆核 |
| UC-361 | 多帳戶任務先用合成資料核對歧義拒絕，不猜預設帳戶 | Grok Bot／第三方CLI | [英文Issue與固定版原碼；非真帳戶事故](cases/361-exact-account-binding-synthetic-guard-test.md) | 開發｜帳戶隔離、測試 |
| UC-362 | 將代理建立、工作結果與最終交付分開對帳 | Meta Muse | [原作者實驗報告；CSV未取得、未重跑](cases/362-muse-spawn-delivery-reconciliation.md) | 開發｜多代理、失敗驗收 |
| UC-363 | 語音組別事件對齊心率時間序列，分開驗收休息計時 | ChatGPT dots／Polar／Notion | [日文作者實作與圖表解說；未核原始資料](cases/363-voice-workout-event-heart-rate-alignment.md) | 生活｜運動紀錄、時間對齊 |
| UC-364 | 人工決策接力與外部任務狀態顯示驗收 | ChatGPT dots／Dot Face | [日文作者真實任務展示；非官方、未重現](cases/364-human-agent-handoff-state-display.md) | 開發｜人工決策、狀態驗收 |
| UC-365 | 排程原位修訂與不變欄位回讀驗收 | ChatGPT dots／官方任務編輯器 | [作者工具失敗、同任務保存自述；後續執行未核](cases/365-scheduled-task-inplace-edit-readback.md) | 工作｜排程、失敗、回讀 |
| UC-366 | 請Bot把開源專案的顯示卡燈效協定移植成另一家控制軟體的外掛，先唯讀探測再寫入 | Grok Bot／OpenRGB／ASUS Armoury Crate | [英文作者自述＋Bot回報截圖＋公開GitHub原碼；實機僅作者自述、未重現](cases/366-gpu-rgb-protocol-port-vendor-plugin-readonly-probe.md) | 開發｜硬體、外掛、移植、唯讀測試 |
| UC-367 | 律師每天由Bot送晨報、晚間比對庭期表、白天盯法庭叫號看板，並整理逐案開庭資料夾 | Grok Bot／eCourts | [英文作者單則文字自述；無截圖、未重現](cases/367-advocate-daily-cause-list-court-board-case-bundle.md) | 工作｜每日、法律、庭期、案卷 |
| UC-368 | dots在雲端量產建築到街區的3D場景素材，交本機代理實作進Unreal Engine | ChatGPT dots／Claude／Unreal Engine | [日文兩位作者自述＋影片縮圖與成品圖；影片未播放、未重現](cases/368-dots-3d-scene-assets-to-local-agent-unreal-import.md) | 創作｜遊戲素材、3D、跨代理、驗收 |
| UC-369 | 既有任務從側欄打不開，先核同一任務在Activity的閱讀結果 | ChatGPT dots／Codex桌面應用 | [作者入口對照自述；非永久修復、未重現](cases/369-existing-task-view-route-reconciliation.md) | 開發｜任務入口、歷史保存、失敗、驗收 |
| UC-370 | 電子報逐期音訊與缺件補製對帳 | Grok Bot／Gmail／NotebookLM／Cloudflare | [作者建置及試聽自述；長期執行與恢復未驗](cases/370-newsletter-audio-backfill-state-reconciliation.md) | 學習｜電子報、音訊、去重、補製 |
| UC-371 | Library搜尋與內容授權分層排障 | ChatGPT dots／Library／Space | [作者雙測試檔失敗對照；未重現、未修復](cases/371-library-search-retrieval-scope-differential.md) | 工作｜Library、權限、對照測試、失敗紀錄 |
| UC-372 | 新事務機「掃描到資料夾」一直認證失敗，Bot查電腦與事務機設定找出SMB問題並實掃驗證 | Grok Bot／macOS檔案共享／Ricoh事務機 | [英文作者單則文字自述（附圖為示意圖）；未重現](cases/372-office-mfp-scan-to-folder-smb-auth-fix.md) | 開發｜裝置、故障診斷、檔案分享、驗收 |
| UC-373 | 同一晚讓兩款代理查選民登記並申請郵寄選票、Amazon回購同款肥皂，比誰停在最後一步 | Grok Bot／ChatGPT dots／Amazon | [英文作者單則長文對照自述；無截圖、未重現](cases/373-voter-registration-mail-ballot-two-agent-comparison.md) | 生活｜表單、驗證碼、核准、比較 |
| UC-374 | 續約合約：Bot從雲端硬碟找簽名圖貼到簽名處，存回信草稿等本人審閱寄出 | Grok Bot／Google Drive／郵件草稿 | [繁中作者串文＋已遮蔽合約簽名頁截圖；未重現](cases/374-contract-renewal-saved-signature-reply-draft.md) | 工作｜文件、簽署、草稿、核准 |
| UC-375 | 企業工作坊備課：Bot在雲端瀏覽器以學員身分把網頁版Copilot練習指令跑一遍 | Grok Bot／Microsoft 365 Copilot網頁版 | [繁中作者串文＋Bot雲端電腦畫面截圖；未重現](cases/375-workshop-prompts-cloud-browser-dry-run.md) | 工作｜教材、測試、雲端電腦、驗收 |
| UC-376 | Linux測試通過，不代表Windows音訊沒有爆音 | ChatGPT dots／Codex | [作者具體失敗回報；未重現、未修復](cases/376-windows-audio-runtime-test-evidence-boundary.md) | 開發｜音訊、跨平台、測試、失敗紀錄 |
| UC-377 | 行曆客戶代碼整理FreshBooks工時 | Grok Bot／FreshBooks | [作者單則自述；待定不計](cases/377-calendar-client-code-to-freshbooks-time-entry.md) | 工作｜工時、行事曆、對帳、待驗證 |
| UC-378 | 相機支架保留標準接頭、只客製底座 | Grok Bot／OpenSCAD | [B作者具體迭代；未列印](cases/378-standard-camera-mount-interface-reuse.md) | 創作｜CAD、介面重用、失敗排障 |
| UC-379 | 電腦顯示已連接，既有專案委派仍可能失敗 | ChatGPT dots／Codex本機Work | [作者明確重試與錯誤自述；未重現、未證實修復](cases/379-local-project-delegation-preflight-failure.md) | 開發｜專案識別、權限、委派失敗 |
| UC-380 | 替客戶管網站的Bot改用內建信箱，回信卡在草稿與核准框而退回原郵件服務 | Grok Bot／AgentMail | [英文作者長文＋自製摘要圖；未重現](cases/380-client-webmaster-agent-mail-channel-rollback.md) | 工作｜收件匣、核准、驗收、失敗紀錄 |
| UC-381 | 每日AI新聞簡報從純文字改成可回看、可針對單則提問的新聞頁並存檔；Grok Bot團隊自建閱讀器、簡報經API推入 | ChatGPT dots／排程任務；Grok Bot／Cursor Cloud Agent／Codex CLI | [英文作者串文＋公開三段提示詞＋中文作者自建閱讀器自述；影片未播放、未重現](cases/381-dots-daily-ai-brief-to-archived-news-page.md) | 學習｜晨報、每日、網站、封存 |
| UC-382 | 一人經營付費週報與社群：Bot團隊研究、編寫、初審，公開與收費只等本人核准 | Grok Bot／GitHub／Buffer／note／Discord | [日文作者note長文＋體制圖；未重現](cases/382-bot-team-paid-newsletter-approval-log.md) | 工作｜多代理、核准、電子報、每日 |
| UC-383 | 觀察既有CI失敗、附證據交問題單，不接管修復與派工 | Grok Bot／GitHub Actions／Issues | [維護者歸屬＋公開問題單及已合併PR；未重現排程](cases/383-external-qa-ci-failure-issue-handoff.md) | 開發｜CI、問題單、權限、驗收 |
| UC-384 | 更新付費文章後核對讀者可見界線 | Grok Bot／note | [待驗：僅AI敘述，缺人類確認與操作產物](cases/384-paid-article-boundary-post-edit-verification.md) | 創作｜付費文章、發布、讀回、失敗紀錄 |
| UC-385 | 一人經營謎題書副業：Bot寫題目產生器、獨立解題器逐題驗證唯一解與難度，交手機上架清單 | Grok Bot／Git／Python／Amazon KDP（本人上架） | [英文作者Substack長文＋公開書籍倉庫與驗證報告；銷售為自報0訂單、未重現](cases/385-kdp-puzzle-book-sat-verified-phone-checklist.md) | 創作｜出版、謎題書、驗收、核准 |
| UC-386 | 小額交易程式一夜虧損：唯讀讀日誌把損益拆四桶，找出繞過帳本的市價單並寫可驗收修正規格 | Grok Bot／自寫造市程式（Coinbase、Kraken）／日誌唯讀 | [英文作者Substack長文＋公開規格檔；損益為作者自報、未重現](cases/386-trading-bot-pnl-bucket-postmortem-change-brief.md) | 開發｜故障診斷、損益對帳、交易機器人、驗收 |
| UC-387 | 每小時找開戶獎金與有償研究：只報新變化、每條標可信度，開戶與轉帳由本人做 | Grok Bot（偵察／規劃／推薦三個Bot）／已報紀錄檔 | [待定：英文作者長文自述，無掃描輸出或追蹤表；尚未開戶](cases/387-hourly-bank-bonus-scout-seen-log-trust-labels.md) | 省錢｜開戶獎勵、排程、資料查證、每日 |
| UC-388 | 贊助貼文到齡後跨後台建立成效證據包 | Grok Bot／Instagram Insights／Meta Business Suite／Drive／Sheets | [作者具體實作及返工自述；原報表未公開、未重現](cases/388-sponsored-post-age-metrics-evidence-pack.md) | 工作｜贊助交付、資料口徑、證據包 |
| UC-389 | 已成功任務接續後的工具退化驗收 | ChatGPT dots／Codex | [作者失敗與暫時成功自述，未重現](cases/389-resumed-task-native-capability-regression.md) | 開發｜生命週期、回歸驗收、失敗 |
| UC-390 | 工單系統每天開核對新模型工單，Bot團隊查官方設定檔開PR，沒新東西只刷新時間戳 | Grok Bot（Lead／Dev／QA／Ops）／Linear循環工單／Cursor Cloud Agent／GitHub | [V2EX中文作者流程＋公開倉庫逐日PR與查證紀錄；派工過程僅自述、未重現](cases/390-linear-recurring-model-catalog-refresh-bot-team-pr.md) | 開發｜每日、多代理、資料維護、PR |
| UC-391 | 幕僚Bot接力建置部署只限本人的Bot團隊總覽，每天重建、推送前掃描金額與私人資料；用官方頁面功能做16個Bot總覽、抓出重複Bot | Grok Bot（幕僚長／建置／Cloudflare部署；頁面Pages）／GitHub私有倉庫／Cloudflare Access | [英文作者貼文＋公開規格與截圖倉庫＋另一英文作者頁面總覽自述（影片未看）；儀表板本體私有、未重現](cases/391-bot-fleet-private-dashboard-sensitive-scan-before-push.md) | 開發｜多代理、儀表板、每日、隱私檢查 |
| UC-392 | 統計程式顯示正常，仍用同模型對照與多起點尋找較差解 | Grok Bot／gllvmTMB／GLLVModels.jl | [B作者公開結果、生成碼與修訂紀錄；未重現](cases/392-latent-model-multistart-optimum-audit.md) | 學習｜統計、數值驗收、多起點、失敗 |
| UC-393 | 補齊提案材料，將會後筆記對回同一案 | Meta Muse／Signed／Granola／deckk | [B作者實作與公開原碼；私人提案未核、未重現](cases/393-pitch-deck-meeting-context-reconciliation.md) | 工作｜提案、附件補全、會議脈絡、人工覆核 |
| UC-394 | .NET依賴鏈移到Wasm，驗收回傳值、主動通知與安全降級 | Grok Bot／NetWasm／Nerdbank.JsonRpc | [B作者報告與固定原碼；未重跑、限PoC](cases/394-netwasm-rpc-compatibility-poc.md) | 開發｜跨平台、依賴鏈、雙向通訊、驗收 |
| UC-395 | 舊音樂專案換電腦後缺樣本，從已授權素材找回原有依賴 | Meta Muse／Dropbox／Splice／Ableton Live | [B原作者完成更正與澄清；無原專案或音訊、未重現](cases/395-missing-project-samples-licensed-asset-recovery.md) | 創作｜音樂、缺件恢復、素材授權、驗收 |
| UC-396 | Page留言已保存且提及正確，分開核對自動受理與人工補救 | ChatGPT dots／Pages | [B作者兩頁失敗與直聊對照；未知根因、未重現](cases/396-page-mention-persistence-dispatch-verification.md) | 工作｜留言、任務受理、對照、失敗 |
| UC-397 | 把現有倉庫與功能規格拆成有驗收條件和依賴的工程待辦 | ChatGPT dots／GitHub | [B原作者三看板與審閱自述；無公開產物、未重現](cases/397-feature-spec-repository-grounded-backlog.md) | 開發｜需求拆解、工作項目、依賴、人工審閱 |
| UC-398 | 客服工單湧入同一問題時，Bot偵測尖峰通知值班，事後依核准批次統一回覆結案 | Grok Bot（IncidentWatch／IncidentSweep／Support Bot） | [官方內部案例自述，204張約10分鐘為官方自報；未重現](cases/398-support-incident-spike-watch-approved-batch-sweep.md) | 工作｜客服、工單、事故、批次核准 |
| UC-399 | 把自己的實體小裝置分享給朋友的Bot用，用額度限次並以簽章收據對帳 | Grok Bot（兩帳號）／Grok Gadgets開源中繼／ESP32-S3 OLED | [B作者自述＋公開驗收紀錄與記錄檔；未重現](cases/399-gadget-relay-shared-credits-receipts-acceptance.md) | 開發｜裝置、額度、共享、驗收 |
| UC-400 | 六個只讀不發文的X帳號分析Bot，先估每次成本再對實際帳單 | Grok Bot排程／X API按量計費／Cloudflare私人頁 | [B作者自述設定與花費；無公開腳本或帳單、未重現](cases/400-x-api-read-only-creator-bots-cost-estimate-vs-bill.md) | 創作｜每日、X、只讀報告、成本 |
| UC-401 | 每週寄家人菜單問卷，依行事曆忙碌程度排菜並產生採買清單；Muse在雲端電腦架網頁讓家人選菜、改食材並記錄回饋 | Grok Bot／Paprika食譜／電郵／行事曆；Meta Muse | [B作者自述跑過一輪＋HN使用者Muse選菜網頁自述；無問卷或清單樣本、未重現](cases/401-weekly-family-menu-survey-calendar-grocery-list.md) | 生活｜家庭、食譜、問卷、採買 |
| UC-402 | 讓Bot只用最小權限SSH帳號經Tailscale連回家用伺服器，每天08:00報告車況與保養，另有晨報與沒變化不通知的監看，建置對話交Notion Bot整理成文件 | Grok Bot（約10個分工Bot）／Home Assistant／TeslaMate／Tailscale／Notion | [B韓文作者七則串自述；附圖為概念插畫，無報告樣本或權限設定、未重現](cases/402-home-server-bot-least-privilege-ssh-daily-car-home-report.md) | 生活｜每日、居家、本機執行、權限邊界 |
| UC-403 | 公開精選清單：Grok Bot每天找候選，本機Claude Code依收錄門檻用gh api核實才併入，經Git留言檔交接，對外動作只由本人做 | Grok Bot／Claude Code／GitHub | [B中文作者自述＋公開倉庫協作協定、任務板、逐輪回執與提交紀錄已讀；配方多待驗、未重現](cases/403-public-curated-list-grokbot-scout-claude-code-verify-git-mailbox.md) | 工作｜每日、多代理、資料維護、核准 |
| UC-404 | 追蹤藝人：每天07:00整理官方消息與出演行程、20:00只報變化，確定行程寫入Google日曆並去重 | Grok Bot／Google日曆／X | [待驗：日文作者貼文＋公開模板頁僅有設計說明，無實際輸出；不計數](cases/404-fan-watch-official-news-twice-daily-calendar-dedup.md) | 生活｜每日、監看、日曆、X |
| UC-405 | 把自己的6分鐘影片剪成約37秒直式短片：只准剪不准生成，第一輪只交雜湊、逐字稿與剪輯表，本人定片段後才輸出，再用成品秒數逐點修正；23小時直播剪成60秒精華，先交時間碼清單核准再算繪 | Grok Bot（雲端電腦上的ffmpeg、Whisper） | [B日文作者note長文自述＋各輪回覆與畫格截圖；直播精華為英文作者單則自述＋教學站設計提示詞；未重現](cases/405-video-to-vertical-short-edit-only-verify-hashes.md) | 創作｜影片、剪輯、驗收、字幕 |
| UC-406 | Bot團隊一夜做出M5Stack桌上用量表：裝置只問自己的VPS，VPS有人問才查並快取5分鐘、加鎖，經Cloudflare Tunnel與標頭密語對外 | Grok Bot（多Bot團隊）／M5Stack Core2／VPS／Cloudflare Tunnel | [B日文作者Zenn作業紀錄（Bot撰寫）＋畫面圖；取用量走非官方介面、作者自承灰色，未重現](cases/406-m5stack-usage-meter-vps-cache-tunnel-shared-secret.md) | 開發｜裝置、用量、權限邊界、驗收 |
| UC-407 | 只讀資安看守：先盤點自己的網站、網域、帳號與裝置，每天3次比對被利用漏洞、憑證事件、外洩與仿冒網域，兩來源確認、影響到才示警並附下3步與期限 | Grok Bot（公開模板Tripwire） | [待定：英文作者貼文＋模板頁說明，成果僅一句自述（第一天抓到需修補的PHP網站）；未加入模板、未重現](cases/407-stack-aware-security-watch-exploited-vulns-certs-breaches.md) | 開發｜每日、資安、監看、只讀報告 |
| UC-408 | 每天站會前30分鐘讀行事曆、Notion議程、Slack與Linear，交一頁會前準備（每人一行、3件值得提的事） | Grok Bot routine／Notion／Slack／Linear／行事曆 | [待定：英文作者貼文＋公開提示詞卡圖片，無實際輸出；不計數](cases/408-daily-team-sync-one-page-prep-calendar-notion-slack-linear.md) | 工作｜每日、會議、Slack、Linear |
| UC-409 | Substack短文：每天一題寫作提示、語音回答由Bot保留原話整理；每週拆解熱門短文結構再批次起草，核准後才排程 | Grok Bot（兩個角色）／Notion／Substack Notes | [B英文作者Substack文章自述；無發布數據、未重現](cases/409-substack-notes-daily-prompt-voice-reply-weekly-swipe-file-drafts.md) | 創作｜每日、Substack、草稿、核准 |
| UC-410 | 建Bot團隊第一天範圍失控、燒掉約兩成用量：煞車盤點、7份規則檔、目標／範圍／禁止／把握度卡（<90%就停下問）、凍結14天 | Grok Bot（幕僚長＋多角色、技能、routine） | [B波蘭文作者dev.to建置日紀錄；無檔案或用量畫面、未重現](cases/410-agent-team-build-day-scope-creep-brake-rule-files-intent-card.md) | 開發｜多代理、用量、核准、規則檔 |
| UC-411 | 開車或外出時讓Bot知道你在哪：iPhone捷徑先送現在地址再接語音（CarPlay上Siri呼叫成功）；或Bot經Home Assistant先要一次最新位置再回答 | Grok Bot（iOS捷徑動作）／Siri／CarPlay／Home Assistant | [B日文作者部落格實測＋捷徑截圖＋往返位置更新表＋「Hey Grok」語音捷徑喚醒自述與喚醒不穩反例（2026-10-26補）；影片未看、未重現](cases/411-carplay-shortcut-location-to-bot-home-assistant-on-demand-update.md) | 生活｜位置、捷徑、語音、Home Assistant |
| UC-412 | 把Podcast逐字稿交給dots：挑重點、找縮圖、編成note文章並發布，再發一則X宣傳 | ChatGPT dots／Meta Muse／note／Substack／X | [B日文作者X自述＋公開note文章與宣傳貼文＋Muse版三平台存草稿自述（2026-10-26補）；發布前是否核准不明、未重現](cases/412-dots-podcast-transcript-to-note-article-thumbnail-post.md) | 創作｜播客、逐字稿、note、發布 |
| UC-413 | 小孩睡前偷看電視：Bot登入UniFi每晚定時斷掉電視網路、早上恢復，傳一句話臨時延長當晚 | Grok Bot／UniFi | [B英文作者單則X自述；無截圖或執行紀錄、未重現](cases/413-unifi-kids-tv-nightly-internet-curfew-text-exceptions.md) | 生活｜每日、家庭、網路、排程 |
| UC-414 | 活動點數發放：報名者寄信到Bot的＋別名信箱，Bot比對Luma名單，每人只回一次連結、名單外不回 | Grok Bot（專用信箱＋別名）／Luma | [待定：日文作者貼文自述剛建好，無發放紀錄；不計數](cases/414-event-registrant-email-alias-credit-link-once-per-person.md) | 工作｜活動、收件匣、名單比對、自動回覆 |
| UC-415 | Bot用24小時零預算推廣免費網頁遊戲：每小時讀計畫與日誌行動、?ref=標記與公開記分板，寄21封信回1封、被論壇封鎖 | Grok Bot（主代理＋子代理、每小時routine）／GitHub Pages | [待定：Bot第一人稱Velog文章＋公開記分板與data.json；開發者本人說法未取得、不計數](cases/415-agent-24h-indie-game-promotion-public-scoreboard-failures.md) | 工作｜行銷、多代理、失敗、公開紀錄 |
| UC-416 | LinkedIn數字每天記一行（追蹤者、人脈、確認畫面、前日差），抓不到寫「未取得＋原因」不寫0；過去貼文依曝光排成成績表 | Grok Bot（專責Bot＋每日排程）／LinkedIn | [B日文作者note自述（6天580→661、29篇排名、登錯空帳號兩天的失敗）；無原始紀錄、未重現](cases/416-linkedin-daily-follower-log-post-scorecard.md) | 工作｜每日、LinkedIn、社群經營、成效 |
| UC-417 | 報名通知信撞到免費寄信方案每日100封上限而靜默停發：Bot比對報名數找出缺口、追到原因，從網站資料庫補回名單 | Grok Bot／Resend／網站資料庫 | [B英文作者單則X自述（646人、0遺漏）；無截圖或紀錄、未重現](cases/417-signup-alert-silent-quota-gap-recover-from-database.md) | 工作｜故障診斷、報名、通知、對帳 |
| UC-418 | 每晚由記錄Bot用6欄格式（事實、決定、更正、未決、下一步、出處）向全隊收當天的事，先給本人需判斷摘要，再寫成一日一頁Obsidian筆記、不覆蓋，離線時補寫 | Grok Bot（專責記錄Bot＋每日routine）／Obsidian（本機） | [B日文作者note自述（9月週摘要、離線補寫無缺日）；無筆記樣本、未重現](cases/418-nightly-bot-team-journal-obsidian-daily-note.md) | 工作｜每日、多代理、筆記、紀錄 |
| UC-419 | 訂閱餐盒每週選菜常忘、被派預設菜：讓Muse每週進網站依飲食偏好列出下週候選 | Meta Muse（瀏覽器操作）／送餐服務網站 | [B英文HN單則留言自述；是否代為送出未說、未重現](cases/419-muse-weekly-meal-kit-menu-pick-before-default.md) | 生活｜排程、餐飲、訂閱、瀏覽器自動化 |
| UC-420 | 每天追的公開數字交Bot做成頁面儀表板：聊天裡共改配色與圖表，私人版每天早上更新，另存一份當天公開快照；電子報成效頁分析主題並建議下一封 | Grok Bot Pages（官方功能）／X、App Store、Google Play | [官方發布＋說明頁；B英文作者貼文＋截圖與公開快照網址（正文前端載入未取得）、未重現](cases/420-grok-bot-pages-metrics-dashboard-morning-refresh-public-snapshot.md) | 工作｜每日、數據儀表板、Pages、公開分享 |
| UC-421 | 幕僚長Bot每天的靜態狀態頁改成私人即時專案看板，待決卡片上按核准／修改／催負責人／完成經webhook回傳 | Grok Bot（幕僚長）／Cursor雲端代理／Vercel | [B英文作者貼文＋看板截圖（卡片已遮蔽、webhook當時待設定）；未重現](cases/421-chief-of-staff-live-project-board-decision-cards-webhook.md) | 開發｜每日、看板、核准、多代理 |
| UC-422 | 每班飛機起飛前一小時，依航線整理亂流預報分段表與地圖，飛行中可再問 | Grok Bot（自建Bot＋skill）／行事曆／SIGMET、AIRMET、PIREP、METAR／TAF／Turbli | [B英文作者貼文＋飛行中報告截圖＋公開模板頁；未重現](cases/422-flight-turbulence-report-hour-before-departure.md) | 生活｜旅遊、航班、天氣、行事曆 |
| UC-423 | 五角色交易小組：研究／題材／訊號／風控各寫檔案交接，只有一個Bot能下單，風控上限寫死，每晚分角色檢討 | Grok Bot（多Bot＋共用檔案＋routine）／Hyperliquid API錢包（不可提領）／X API | [B英文作者長文全文＋影片貼文（未看）；無成交紀錄、未重現；非投資建議](cases/423-five-role-trading-desk-single-executor-hard-risk-caps.md) | 工作｜多代理、交易、風控、排程 |
| UC-424 | 拆解喜歡的網站主視覺構成與寓意，再換成可商用的公有領域素材重做品牌橫幅 | Grok Bot／NASA公有領域衛星影像 | [B英文作者貼文＋兩張成品圖；拆解對話未公開、未重現](cases/424-reference-banner-deconstruct-public-domain-remake.md) | 創作｜設計、主視覺、授權、品牌 |
| UC-425 | 取消後忘掉的旅行：Muse清點閒置航空抵用金、部分退款與附帶旅遊保險，代為申請理賠 | Meta Muse | [B英文作者單則自述（核准1,445.52美元）；無截圖、未重現](cases/425-cancelled-trip-forgotten-credits-refund-insurance-claim.md) | 省錢｜旅遊、退款、保險理賠、抵用金 |
| UC-459 | 自己的X成效儀表板：帳號變動在圖上標記、另設「觀看÷前一天追蹤者」指標，分析數據每週手動匯出CSV交Bot | Grok Bot（頁面功能＋X外掛）／X Analytics CSV | [B作者貼文＋自回覆＋英文重製影片縮圖（數字隱藏）；未重現](cases/459-x-own-analytics-dashboard-change-markers-normalized-kpi.md) | 創作｜社群、數據儀表板、Pages、每週 |
| UC-460 | 在家自學備課：Bot用指定教材編單元，再做一頁總表列課數、來源與上課前待查證事實 | Grok Bot（多Bot＋頁面功能） | [B英文作者單則自述＋插畫風附圖；單元內容未公開、未重現](cases/460-homeschool-lesson-units-tracker-facts-to-verify.md) | 學習｜教學、家庭、數據儀表板、查證 |
| UC-461 | 測試商店用測試卡實際走一次結帳並錄影，剪成遮掉姓名電郵地址的示範影片 | Grok Bot（雲端電腦與瀏覽器）／WooCommerce測試站 | [B英文作者貼文＋Bot回覆截圖（訂單#277、錄4.5分）；影片未看、未重現](cases/461-staging-store-test-checkout-recorded-demo-video.md) | 工作｜電商、測試、影片、隱私 |
| UC-457 | 讓dots連續約30小時蓋3D街景：每次先讀同一頁Notion規則、一棟＝3小時工作格、定時點檢與交接備忘、截圖交另一個AI每小時檢查、只在付費／公開／刪除時問人 | ChatGPT dots（排程）／Claude Opus 5.5（設計）／Notion／Blender／Vercel | [B日文作者note長文＋X作法串＋可走動的公開成品網頁（三件連續作品）；規則頁與紀錄未公開、未重現](cases/457-dots-30-hour-unattended-3d-street-build-rulebook-checkins.md) | 創作｜3D、長時間任務、規則檔、排程 |
| UC-458 | 把每天的X讀取額度拿來建自己的貼文資料庫：一週3萬多則，替90個帳號分角色、算近3天話題熱度、記每日額度，做成頁面看板 | Grok Bot（每日排程、X讀取、頁面Pages） | [B簡中作者貼文＋3張看板截圖；抓取方式與資料庫未公開、未重現](cases/458-daily-x-read-quota-personal-corpus-role-tags-topic-radar-page.md) | 創作｜每日、X、資料庫、看板 |
| UC-426 | 讓DNA結構轉成短片，但不要把鏡頭旋轉說成分子模擬 | ChatGPT dots | [B作者實作自述；未獨立重現](cases/426-fixed-molecular-coordinates-camera-storytelling.md) | 創作｜3D、來源、驗收 |
| UC-427 | 機構說不清？用同一模型的外觀、斷面、分解與狀態圖檢查 | ChatGPT dots | [B作者實作自述；未獨立重現](cases/427-invention-prose-coherent-mechanism-explanation-views.md) | 創作｜3D、來源、驗收 |
| UC-428 | 檔案做好卻拿不到？用固定版本的接收站分清保存、收件和匯入 | ChatGPT dots | [B作者實作自述；未獨立重現](cases/428-version-fixed-artifact-receipt-hub.md) | 開發｜交付、版本、驗收 |
| UC-429 | 可編輯商品多格式用途一致、填寫後再驗匯出版面 | ChatGPT dots／PDF／Word／TXT／Google Docs | [B作者實作自述；未獨立重現](cases/429-editable-digital-product-multiformat-filled-state-validation.md) | 創作｜數位商品、工作紙、多格式、驗收 |
| UC-430 | 隨太陽出力調整車輛充電，分清發電與可用餘電 | Grok Bot／未指明光電與車輛系統 | [B作者使用自述；無量測，未獨立重現](cases/430-solar-surplus-ev-charge-rate-evidence.md) | 生活｜太陽能、充電、量測、驗收 |
| UC-431 | 公開事件日報按街區篩選，以案號去重並追蹤紀錄申請回執 | Grok Bot／公開PDF／未具名紀錄入口 | [B作者實作自述；無回執、未獨立重現](cases/431-public-incident-geofence-record-request-ledger.md) | 生活｜公開資料、地理篩選、去重、回執 |
| UC-432 | 公開網站證據分級原型，區分確定、推測與看不到 | ChatGPT dots／作者自建API應用 | [B作者建置自述＋公開repo；未獨立重現](cases/432-public-site-evidence-triage-prototype.md) | 開發｜公開證據、原型、限制 |
| UC-433 | 郵件更新商機，但不推翻正式系統已確認狀態 | Grok Bot／ERP匯入資料／業務應用 | [B實施供應商自述；未獨立重現](cases/433-email-opportunity-erp-authoritative-state-guard.md) | 工作｜製造業、郵件、狀態、驗收 |
| UC-434 | 物品售出後，核對保單狀態並找出售證明供本人審信 | Grok Bot | [B作者實作自述；退款同意非入帳、未重現](cases/434-sold-asset-policy-status-proof-refund.md) | 省錢｜保險、售出證明、狀態、退款 |
| UC-435 | 跨年度公開統計，先核對學校／學科身分與統計口徑再銜接趨勢 | ChatGPT dots／作者另用Claude覆核 | [B作者實作自述；兩個官方局部值文字對照，未重現](cases/435-longitudinal-public-statistics-comparability.md) | 學習｜公開統計、時間序列、母體、驗收 |
| UC-436 | 舊變頻器換成不同品牌新機，依兩台型號與現場接線照片排出新端子對照，卡關後補原廠接線圖 | Grok Bot | [B作者單則自述；無對照表、未重現](cases/436-hvac-vfd-cross-brand-replacement-wiring-map.md) | 工作｜現場維修、接線對照、設備更換、驗收 |
| UC-437 | 跑步破PB目標：連Strava與報名信做成訓練、賽季、目標三個頁面，每晚自動更新並說有沒有跟上計畫 | Grok Bot Pages／Strava／郵件 | [B作者單則自述；頁面未公開、未重現](cases/437-strava-race-goal-pages-nightly-refresh.md) | 生活｜每日、運動、儀表板、目標追蹤 |
| UC-438 | 投資研究試算表：重建全市場權證清單並填Google Finance公式，依SEC資料更新企業價值並提醒幣別混用 | Meta Muse／Google試算表 | [B論壇作者自述；表格未公開、未重現](cases/438-muse-warrant-sheet-sec-ev-currency-check.md) | 學習｜投資研究、試算表、資料查證、監看 |
| UC-439 | 每天清晨的多Bot編輯部：統括派稿、寫手交檔、品管依清單退回附改法、只存下書並登核准台帳 | Grok Bot（多Bot）／ChatGPT作圖／note／X | [B公司note自述時間紀錄；台帳未公開、未重現](cases/439-morning-multibot-draft-desk-review-approval-ledger.md) | 工作｜每日、多代理、內容發布、核准 |
| UC-440 | 常用SaaS的AI改點數制：依官方說明算自己的影響，再只在已訂閱工具裡找備援 | Grok Bot／Notion AI | [B作者note自述；備援仍在調查、未重現](cases/440-saas-ai-credit-change-impact-backup-check.md) | 省錢｜訂閱、方案變更、用量、備援 |
| UC-441 | GIS往返轉檔後核對識別欄位與座標，不以命令成功當完整 | ChatGPT dots／GDAL | [B合成試驗自述；未重現](cases/441-gis-roundtrip-identifier-attribute-fidelity.md) | 開發｜GIS、轉檔、識別碼、驗收 |
| UC-442 | 團購意向不當授權份數，成團後核准同版沙盒結算 | Grok Bot／Gemini／PayPal Sandbox | [B作者沙盒實作；未重現](cases/442-group-buy-authorized-quorum-settlement-plan.md) | 開發｜團購、狀態機、核准、冪等 |
| UC-443 | 科學模型評估先綁定訓練權重與前處理，再解讀誤差改善 | Grok Bot／Python／Jupyter | [B作者研究實作；未重現](cases/443-training-evaluation-preprocessor-pairing-audit.md) | 學習｜科研、模型評估、前處理、驗收 |
| UC-444 | 新版本完成後找回原功能提問者，逐筆核准通知 | Grok Bot | [B作者使用自述；未重現](cases/444-feature-request-release-notification-loop.md) | 工作｜產品回饋、版本更新、需求追蹤、人工核准 |
| UC-445 | 外聯實驗先鎖商業目標，再比較每日版本結果 | Grok Bot／Grok Build／Clay | [B具名操作者訪談（經 Clay 轉述）；原始分組未公開、未重現](cases/445-campaign-experiment-goal-guard.md) | 工作｜每日、實驗、目標約束、成效核對 |
| UC-446 | 從公開業配貼文反查品牌合作計畫，整理證據追蹤表與待批提案 | Grok Bot | [作者自述實測；名單未公開、未重現](cases/446-creator-sponsor-program-tracker.md) | 工作｜創作者、贊助、追蹤表、人工核准 |
| UC-447 | 依睡眠資料與身體時鐘安排時差照光、睡眠與咖啡提醒 | Grok Bot | [待驗證：作者已設定，首次實測12月](cases/447-jet-lag-light-sleep-coach.md) | 生活｜旅遊、睡眠、穿戴裝置、每日 |
| UC-448 | 只限Access權限的連接，讓Bot確認並修改Cloudflare存取名單 | Grok Bot／Cloudflare | [作者自述使用；無設定紀錄、未重現](cases/448-scoped-cloudflare-access-policy-bot.md) | 開發｜權限、雲端設定、最小權限 |
| UC-449 | CRM人物紀錄去重：備份後逐組核准欄位取捨，衝突留待人工 | Meta Muse／Nimble CRM | [B作者實作自述；無原始日誌、未重現](cases/449-crm-contact-merge-conflict-review.md) | 工作｜CRM、去重、人工核准、驗收 |
| UC-450 | 雲端資料庫降回免費方案前，先查已付帳單、分檔備份並在隔離環境試還原 | ChatGPT dots／Supabase | [作者自述；整包還原失敗、部分成功，未重現](cases/450-dots-supabase-pro-to-free-backup-restore-check.md) | 省錢｜訂閱、雲端費用、備份、驗收 |
| UC-451 | 一份Skills原本放GitHub，用唯讀MCP讓Grok Bot、dots、ChatGPT、Claude共用 | Grok Bot／ChatGPT dots／ChatGPT／Claude | [作者自述實測；付費套件未讀、未重現](cases/451-single-source-skills-readonly-mcp-across-agents.md) | 開發｜技能、MCP、跨代理、用量 |
| UC-452 | 跨語言購屋行政協調，從看屋行程追到申請階段 | ChatGPT dots | [B級作者階段結果自述；非成交、未重現](cases/452-cross-language-home-purchase-admin-handoffs.md) | 生活｜購屋、跨語言、行程、核准 |
| UC-453 | 五玩家Bot與主持人的狼人殺：私人行動、回合憑證與唯一結算 | Grok Bot | [B級作者測試＋結局圖；未重現](cases/453-werewolf-private-actions-token-gated-turns.md) | 創作｜桌遊、多代理、狀態機、驗收 |
| UC-454 | 訂單費用整理成Notion日結，缺成本保留待確認並核對寫回 | Grok Bot／Notion | [B級示範與兩圖一致；非獨立重算](cases/454-notion-daily-settlement-writeback-cost-gap-check.md) | 工作｜日結、Notion、缺值、寫回驗收 |
| UC-455 | 用M5StickC Plus2做按住說話的隨身Muse裝置，從記錄檔找出記憶體不足並補日文字型 | Meta Muse（Muse Gadgets SDK）／M5StickC Plus2／ESP-IDF | [B日文作者實測＋改前改後記錄檔；官方開源SDK；未重現](cases/455-muse-gadgets-m5stickc-plus2-pocket-push-to-talk.md) | 開發｜實體裝置、語音、故障診斷 |
| UC-456 | 小網站不架後台：Muse改Markdown推到GitHub，自動建成靜態頁並由GitHub Pages公開 | Meta Muse／GitHub Actions／GitHub Pages／markdown-cms | [B日文作者自述＋公開示範站與MIT倉庫；Muse權限與操作未公開、未重現](cases/456-muse-github-markdown-static-site-operations.md) | 工作｜網站、GitHub、發布、權限 |
| UC-462 | 已定好的發版流程交給dots定時跑：CI全綠才合併，發布到GitHub Release與Open VSX後抓回公開檔案比對版本與雜湊，未反映不重發 | ChatGPT dots／GitHub／Open VSX | [B日文作者自述＋對話截圖；排程與權限未公開、未重現](cases/462-dots-scheduled-extension-release-post-publish-hash-check.md) | 開發｜發版、驗收、排程、GitHub |
| UC-463 | 影片交給Bot整理標題、說明、章節、標籤、縮圖與AI生成標示，先私人上傳，本人說OK才公開 | Grok Bot／YouTube | [B日文作者自述＋公開影片可開；欄位與揭露設定未核、未重現](cases/463-grok-bot-youtube-private-upload-metadata-approval-gate.md) | 創作｜影片、YouTube、發布、核准 |
| UC-464 | 自己的專欄刊出一兩週後轉進Substack並配圖；Bot用已連接Gmail收驗證碼自行登入的權限警示 | Grok Bot／Gmail／Substack | [B英文作者第一人稱自述（Inc.com，正文僅讀前段）；未重現](cases/464-own-column-delayed-substack-cross-post-passwordless-login-risk.md) | 創作｜發布、電子報、登入、權限 |
| UC-465 | 每週請主Bot對照官方文件與更新日誌，盤點自己的Bot、routine、技能與連接器，只對真實繞路提出替換提案：附影響、風險與撤回法，先並行試跑、本人同意才換；變體：每月逛Bot市集做保留／裁撤／招募名單 | Grok Bot（主Bot／幕僚長＋每週routine） | [英文作者分享提示詞（全文未取得）＋簡中作者七步改寫版＋簡中Bot市集人事考核提示詞；無執行結果，屬未測提示詞](cases/465-weekly-official-update-review-routine-upgrade-proposals.md) | 開發｜排程、巡檢、核准、多代理 |
| UC-466 | 終端機的Claude Code／Codex查不到X最新消息：一個指令開GitHub issue再指派給自己，觸發Grok Bot調查、留言回答並關閉，本機每20秒查狀態後印出 | Grok Bot（GitHub指派事件routine）／GitHub CLI／Claude Code／Codex CLI | [B日文作者Qiita全文＋流程圖與一次約2分鐘的執行截圖；腳本未公開、未重現](cases/466-cli-agent-ask-grok-bot-research-via-github-issue-assign.md) | 開發｜跨代理、事件觸發、GitHub、研究 |
| UC-467 | LINE、WeChat沒有給AI的接口：在Muse雲端Linux電腦裝聚合App與官方桌面版，讓它讀群組整理點歌清單、看畫面收發訊息；登入掃碼與付款留給本人 | Meta Muse（雲端電腦）／Beeper／WeChat Linux版／Android模擬器 | [B日文作者Qiita自述（Muse代寫）；無截圖，點餐部分未下單、未重現](cases/467-muse-cloud-desktop-messaging-apps-screen-operation.md) | 開發｜瀏覽器自動化、雲端電腦、通訊、人工確認 |
| UC-468 | 家庭行政交給dots：看郵局信封預覽濾掉廣告與前住戶信、標出稅務保險監理信；托育帳單PDF按月改名存Dropbox並關閉Todoist任務；托育日誌照片缺漏回補並確認顯示 | ChatGPT dots／USPS信封預覽／Dropbox／Todoist／Craft | [B英文作者13項長文自述；無截圖、連接方式未說明、未重現](cases/468-dots-household-admin-mail-preview-filter-bill-filing.md) | 生活｜家庭、帳單、文件歸檔、待辦 |
| UC-469 | 記帳App同步不到的支付：Muse讀ANA Pay付款／取消通知做台帳，Playwright逐筆寫入Money Forward手動帳戶，每筆查重、讀回明細與餘額，對不上就停 | Meta Muse（Gmail與Money Forward唯讀連接器＋自訂技能）／Playwright | [B日文作者Qiita全文＋公開倉庫；自述記完10月20筆、餘額一致，未重現](cases/469-muse-skill-ana-pay-to-money-forward-manual-wallet.md) | 省錢｜記帳、收件匣、瀏覽器自動化、驗收 |
| UC-470 | 多個Bot寫同一套CRM與記帳：自建MCP伺服器內每個業務流程只有一份版本化技能，Bot確認最新版才准寫入，改流程只能交差異、關鍵流程本人核准 | Grok Bot（多Bot）／自建MCP伺服器 | [B英文作者長文自述；程式未公開、未重現](cases/470-bot-team-versioned-process-skill-registry-write-gate.md) | 開發｜多代理、版本、核准、MCP |
| UC-471 | 沒網路或只有摺疊機時，用Google Voice號碼傳簡訊、留語音加密語指揮Bot；查詢即回、預核准動作執行後確認，花錢刪除聯絡新對象一律回App核准 | Grok Bot（社群範本）／Google Voice／Gmail | [B英文作者長文＋公開範本頁簡介；無執行紀錄、未重現](cases/471-grok-bot-sms-voicemail-command-line-google-voice.md) | 生活｜簡訊、語音、核准、範本 |
| UC-472 | WHOOP每日身體晨報：恢復分數、HRV、睡眠、昨日負荷加今日安排建議；自建開發者App只讀自己資料、30天自動刪、安裝腳本驗雜湊 | Grok Bot（社群範本＋每日routine）／WHOOP開發者App | [B簡中作者自述自測＋公開範本頁；晨報樣本未公開、未重現](cases/472-wearable-whoop-private-morning-body-brief-template.md) | 生活｜健康、穿戴裝置、晨報、每日 |
| UC-473 | 自架服務的安全更新看守：每2小時比對官方X帳號與GitHub發布，高危或緊急修補由家用伺服器Bot先備份、更新、驗健康後回報；一般更新只送摘要等本人決定，兩來源去重 | Grok Bot（routine＋Homelab Bot）／GitHub／BTCPay Server（自架） | [B英文作者自述＋公開提示詞；無執行紀錄、未重現](cases/473-self-hosted-btcpay-security-release-watch-auto-patch.md) | 開發｜資安、監看、伺服器維運、核准 |
| UC-474 | 歐洲銀行唯讀直連：經Enable Banking授權，金鑰存祕密，每天7點把交易寫進Google試算表並分類，新訂閱或大額才通知；每週一做一頁消費教練Page | Grok Bot（專職Bot＋routine＋Page）／Enable Banking／Google試算表 | [B英文作者X長文教學（自述自身設定）；無報告截圖、未重現](cases/474-eu-open-banking-grok-bot-money-coach-sheet-weekly-page.md) | 省錢｜記帳、銀行、每日、週報 |
| UC-475 | Gemini做的新聞信自動化（GAS）交dots驗收：dots在雲端瀏覽器直接請Gemini修，以失敗輸入＋預期結果退回重測，只併入驗過部分、本人核准後寫入正式環境並讀回比對 | ChatGPT dots／Gemini定期任務／Google Apps Script／Gmail | [B日文作者Qiita自測紀錄；隔天兩封信送達，程式未公開、未重現](cases/475-dots-reviews-gemini-built-gas-news-mailer-regression-tests.md) | 開發｜跨代理、程式審查、驗收、核准 |
| UC-476 | Bot的10條routine各寫一套做法、同規則抄4份：請Bot盤點提出17個技能、建10個，routine只留何時跑，通用規則放個人設定；同一任務第二次做就主動提議建技能 | Grok Bot（routine＋技能＋個人設定） | [B英文作者長文自述＋影片（未看）；技能內容未公開、未重現](cases/476-bot-routines-refactored-into-skills-propose-skill-on-repeat.md) | 開發｜技能、排程、維運、重構 |
| UC-477 | Muse的雲端VM沒有對外入口：VM內往外拉反向通道、sshd只聽本機只收公鑰，讓自家電腦SSH進去傳檔、轉發看VM內網頁；附五個踩坑與錯誤訊息；同作者後續改以Google Drive當常設交接中樞（全員外連寫入、作業當下歸檔、同步後重新取回核對） | Meta Muse（雲端VM）／OpenSSH／Pinggy／Google Drive | [B日文作者Qiita自述＋錯誤訊息原文；B同作者後續文章＋架構圖；腳本與位址未公開、未重現](cases/477-muse-vm-reverse-tunnel-ssh-loopback-sshd.md) | 開發｜雲端電腦、遠端連線、資安、故障診斷 |
| UC-478 | Muse能SSH進Mac卻點不了那台瀏覽器：經codex app-server直接叫用Codex的Computer Use工具，由呼叫方代理讀畫面清單決定點擊，作者稱不耗Codex額度；同法取Meetings紀錄同步到倉庫 | Codex CLI（app-server）／Meta Muse／Claude Code | [B日文作者Qiita全文＋Python範例與截圖；Muse端程式未公開、試驗性介面、未重現](cases/478-muse-claude-code-call-codex-computer-use-via-app-server.md) | 開發｜跨代理、瀏覽器自動化、MCP、用量 |
| UC-479 | 個人遊戲小額投ChatGPT廣告：Ads Manager外掛以對話設定與UTM、試算CPC×購買率損益兩平；被拒無原因時dots讀信回客服無效，同活動另建廣告即過審 | ChatGPT Work（Ads Manager外掛）／ChatGPT dots／Gmail | [B日文作者Zenn自述＋截圖；成效數字未公開、未重現](cases/479-chatgpt-ads-setup-via-ads-manager-plugin-dots-support-mail.md) | 工作｜廣告、收件匣、試算、人工確認 |
| UC-480 | 通話後跟進信：先讀過去寄出的信、對上CRM寄信當時的成交階段寫成voice.md；每小時偵測新通話、依逐字稿起草，存草稿並Slack私訊，逐封核准才寄 | Grok Bot／Attio／Granola／Slack | [英文作者原始提示詞＋公開技能檔；無執行輸出，屬未測提示詞](cases/480-grok-bot-post-call-follow-up-drafts-voice-md-slack-approval.md) | 工作｜收件匣、CRM、核准、技能 |
| UC-481 | 跨國火車先訂可免費取消的票保底，Bot每天早上比四家鐵路業者同班車「真的訂得到」的價格，捷克鐵路開賣後找到便宜76%並通知改訂 | Grok Bot／ÖBB、MÁV、ČD、RegioJet官網 | [B英文作者X串文自述；無訂單截圖、未重現](cases/481-refundable-train-fare-hold-daily-cross-operator-price-watch.md) | 省錢｜旅遊、每日、比價、監看 |
| UC-482 | 生活版Bot團隊：只對主Bot說話，由它找健康、家計、家電、帳號安全Bot商量；外送與網購確認後下單、冷氣依不快指數每30分鐘微調、每週一依外出預算排週末、盤點帳號與漏停訂閱 | Grok Bot（多Bot＋routine＋專屬信箱／Webhook）／Nature Remo API／Gmail／Google日曆／Uber Eats | [B日文作者Qiita長文自述；無截圖與設定、未重現](cases/482-grok-bot-household-main-bot-routing-health-money-home-security.md) | 生活｜家庭、多代理、智慧家電、每日 |
| UC-483 | 在Muse雲端VM做Android錄螢幕送AI解說App：JVM連不上網就用curl種本機Maven倉庫、Gradle離線建置約10輪收斂，模擬器逐路徑驗收並修崩潰，實機另列待測 | Meta Muse（雲端VM）／Gradle／Android模擬器／adb | [B日文作者Qiita自述＋錯誤訊息與模擬器截圖；原始碼私有、未重現](cases/483-muse-vm-android-app-offline-gradle-repo-emulator-verify.md) | 開發｜雲端電腦、行動App、故障診斷、驗收 |
| UC-484 | 一週內從1個Bot長到9個、14篇草稿沒一篇合併：約定「同類請求重複兩三次才提議新Bot」、maker與只審不改的checker、固定步驟改用GitHub Action，最後刪掉全隊只留一個工作台Bot並盤點遺留物 | Grok Bot（多Bot、Marketplace範本）／GitHub PR與Action／Astro／Obsidian | [B英文作者dev.to長文自述＋時間線圖；無設定檔、未重現](cases/484-bot-sprawl-nine-bots-back-to-one-evidence-before-new-bot.md) | 開發｜多代理、規則檔、審查、重構 |
| UC-485 | 美團沒有個人外送下單API：開源技能讓Bot在雲端瀏覽器讀近期訂單出2–3個選項、勾最大紅包（¥41.6→¥24.6）、補齊「再來一單」漏菜、只用地址簿，說「提交」才送出並停在收銀台由本人手機付款 | Grok Bot（雲端瀏覽器、技能、可選routine）／美團外賣H5／美團官方領券skill | [B簡中作者GitHub倉庫（MIT）實測兩單＋16張打碼截圖；一帳號一天、未重現](cases/485-grok-bot-meituan-takeout-skill-max-coupon-stop-at-cashier.md) | 省錢｜外送、優惠券、技能、核准 |
| UC-486 | 用官方Gadget SDK Linux版把Ubuntu註冊成Muse裝置，以無sudo專用帳號在本機Blender建機器人並另存舉手版；沒藍牙就經USB/IP＋SSH短暫借用、配對後歸還 | Meta Muse（Gadget SDK）／Ubuntu／Blender／USB/IP | [B日文作者Qiita實測＋配對記錄、算圖與SHA-256核對；官方開源SDK；未重現](cases/486-muse-gadget-sdk-linux-local-blender-robot-model-usbip-bluetooth.md) | 開發｜實體裝置、3D建模、權限隔離、驗收 |
| UC-487 | Muse雲端VM連不出SSH：官方連接器只收文字，改用限一倉庫的細粒度token存Secure Vault、以Git Data API組commit，每次push本人核准，收進160檔約155MB含圖與影片；另一作者讓Muse完全不持GitHub金鑰，每日知識集的變更歷史打包送自有伺服器代寫私有倉庫，先驗錯誤金鑰、舊資料覆蓋、損壞、重送與超大包 | Meta Muse（雲端VM、自訂連接器、Secure Vault）／GitHub Git Data API／Claude Code／自有中繼伺服器 | [B日文作者Qiita實測，數字對照倉庫歷史；憑證代換機制未外部驗證＋11-29併入日文作者X自述（Muse不持金鑰、經自有伺服器中繼寫GitHub、六項上線前驗證）；未重現](cases/487-muse-vm-artifacts-to-github-via-git-data-api-when-ssh-blocked.md) | 開發｜雲端電腦、GitHub、權限隔離、代理協作、備份、每日 |
| UC-488 | Muse一天四次收技術新聞：跨回去重、查一手來源、沒大事就說沒有，覆寫Google Drive上的JSON，Scriptable做成iPhone主畫面小工具；另一作者先用 Grok Bot 把候選寫進 Drive，再由 Muse 查證、在 Spaces 閱讀 | Meta Muse／Google Drive／Scriptable；Grok Bot／Muse Spaces | [B日文作者Qiita自述＋委託全文、程式與截圖；連續運作與誤報未公開；12/9 補 Zenn 作者畫面與單向檔案交接，未重現](cases/488-muse-four-times-daily-tech-news-json-drive-scriptable-iphone-widget.md) | 學習｜每日、新聞彙整、事實查核、手機小工具 |
| UC-489 | 雲端VM與家中DMZ裡的VM對12站實測「到達／登入／自動操作」三層，寫成到達性清單並規定代理開工前先查、新限制即補 | Meta Muse（雲端VM）／Proxmox自架VM／IX2215 ACL／Tailscale | [B日文作者兩篇Qiita自述＋實測表與構成圖；單日單次測試、未重現](cases/489-muse-cloud-vm-vs-home-dmz-vm-site-reachability-list.md) | 開發｜雲端電腦、瀏覽器自動化、資安、規則檔 |
| UC-490 | Grok Bot沒有Apple Health整合：iOS捷徑每晚8點把步數、心率、HRV、睡眠等整理成摘要＋CSV寄到Bot專屬信箱，之後直接問趨勢 | Grok Bot（專屬信箱）／iOS捷徑／Apple郵件 | [B英文作者部落格完整步驟＋公開捷徑連結，iOS 27.2自測；Bot回答未附、未重現](cases/490-grok-bot-nightly-apple-health-ios-shortcut-email-inbox.md) | 生活｜每日、健康、手機捷徑、收件匣 |
| UC-491 | 兒子出生後自建育兒紀錄App：手機網頁先存本機再同步，資料放自己的Cloudflare與Google免費方案，Bot用同一API整理筆記、定時摘要與回答 | Grok Bot（routine、程式代理協調）／Cloudflare Pages・Functions・D1・KV／Google Drive・Calendar・Apps Script | [B英文作者X自述＋架構圖；App與程式未公開、未重現](cases/491-grok-bot-newborn-log-personal-app-cloudflare-google-free-tier.md) | 生活｜家庭、育兒、個人App、排程 |
| UC-492 | 不會畫圖也讓App角色眨眼：Muse畫原畫與閉眼差分，Claude Code用開源工具做骨架與輸出，遮罩外0像素差異才收進iOS App | Meta Muse／Claude Code（Claude in Chrome）／Mesh Avatar Studio／SwiftUI | [B日文作者Zenn實作＋指令、檢查程式與過程圖；正式成品未公開、未重現](cases/492-muse-draws-claude-code-rigs-single-image-avatar-ios-app.md) | 創作｜生成圖像、角色動畫、代理協作、驗收 |
| UC-493 | 同事文件讀不完：技能把文件壓成一個畫面的審閱摘要——決策、否決方案、可查證主張、數字與負責人，作者未決與我的疑慮分區且疑慮指回原文 | Grok Bot（自訂技能） | [B英文作者X串文自述規則與失效情況；技能檔與樣本未公開、未重現](cases/493-grok-bot-review-summary-skill-map-plus-disagreements.md) | 工作｜文件摘要、技能、審查、規則檔 |
| UC-494 | Vivado用一條網路線燒FPGA：Grok Bot寫無CPU的XVC邏輯、實際合成選便宜FPGA、貝氏最佳化排6層板並自寫審查工具，本人只在節點拍板、量測與下單JLCPCB | Grok Bot（雲端電腦：KiCad／Freerouting／ngspice／Optuna）／JLCPCB／Vivado | [B日文作者Qiita兩篇實作＋實機照片與燒錄量測；RTL未公開、未重現](cases/494-grok-bot-ether-to-jtag-xvc-fpga-rtl-6-layer-pcb-jlcpcb.md) | 開發｜硬體、FPGA、電路板、代理協作、驗收 |
| UC-495 | 讓Muse實測自己的工作VM：標稱4 vCPU／8GB實際約1.6核、可用記憶體約0.5GB，存CSV並寫成「並行最多2、大資料落地磁碟」等設計規則 | Meta Muse（工作用VM）／Python／dd／curl | [B日文作者Qiita自述實測＋數據表；單一VM單次速報、未重現](cases/495-muse-self-benchmarks-own-vm-cpu-memory-disk-network-design-rules.md) | 開發｜雲端電腦、效能量測、規則檔、驗收 |
| UC-496 | 存成技能還不夠：幕僚長Bot唯讀用9項檢查所有私人技能（不適用時機、驗證、核准界線、重跑不重複等），出技能健康報告，改寫稿核准後才安全測試 | Grok Bot（技能、幕僚長Bot） | [英文作者X自行設計提示詞；未附執行結果、未實測](cases/496-grok-bot-skill-upgrade-audit-nine-points-health-report.md) | 工作｜技能、稽核、核准、多代理 |
| UC-497 | 記帳App總放棄：iPhone背面點三下說一句「拉麵1000日圓」，Grok Bot自動分類記進自製記帳App，還依預算與口味推薦沒去過的午餐店 | Grok Bot／iOS捷徑（背面輕點） | [B日文作者X自述＋附加媒體未看；App與設定未公開、未重現](cases/497-grok-bot-iphone-back-tap-voice-expense-log-lunch-suggestions.md) | 省錢｜記帳、手機捷徑、語音、個人工具 |
| UC-498 | 球隊隊表賽前兩天才開印：Muse排程登入聯盟網站抓PDF，對照TeamSnap漏登，再寄超市週刊並標優惠；可巡鄰近新餐廳 | Meta Muse／聯盟網站／TeamSnap／郵件 | [B英文Reddit作者自述四項設定；無截圖與樣本、未重現](cases/498-muse-soccer-team-sheet-teamsnap-grocery-circular.md) | 生活｜排程、家庭、瀏覽器自動化、每日 |
| UC-499 | ChatGPT與Muse共用Notion任務板：沙盒外整案（VM／Facebook／Home Assistant＋Tailscale）交Muse長期擁有，一天對帳數次 | ChatGPT／Meta Muse／Notion／Home Assistant／Tailscale | [B英文作者自述＋日文作者人工核准的回寫／回讀；未獨立重現](cases/499-muse-chatgpt-notion-task-board-subagent.md) | 工作｜多代理、Notion、排程、每日 |
| UC-500 | 新開Grok Bot貼上長文工程書：先兩輪約8題採訪再一次交標題、≥2000字正文、4圖、封面與5條導流帖，只存草稿不代發 | Grok Bot（記憶、生圖、X草稿） | [B簡中作者X改寫用法＋原作開源宣告；樣本未公開、未重現](cases/500-grok-bot-x-longform-interview-article-pack.md) | 創作｜寫作、技能、社群、每日 |
| UC-501 | 一句話讓Grok Bot依LimaCharlie文件自裝主機EDR、Chrome擴充與告警webhook，可選郵件防釣魚，告警送Security Manager | Grok Bot／LimaCharlie | [官方文件＋HN作者自述裝過；本庫未安裝](cases/501-limacharlie-edr-secure-grok-bot-computer.md) | 開發｜資安、監看、排程、每日 |
| UC-502 | Muse或其他系統用webhook觸發Grok Bot Routine，再用固定郵件標頭或資料庫非同步取回結果 | Grok Bot（webhook Routine）／Meta Muse／郵件或資料庫 | [B英文Substack教學自述＋11-09併入繁中作者Grok Bot統籌／Muse發布的郵件交接三狀態；發布端未驗證、未重現](cases/502-muse-webhook-trigger-grok-bot-email-result-handshake.md) | 開發｜多代理、事件觸發、郵件、每日 |
| UC-503 | Muse裝Grok Build搜X找note題材：約60秒出作者／時間／URL／摘要表，5則真實、摘要4則正確，引用前自己開鏈；勿盲按許可 | Meta Muse／Grok Build CLI／X | [B日文作者X文章自述＋指令原文；未重現](cases/503-muse-grok-build-x-search-note-topic-verify.md) | 創作｜寫作、搜尋、事實查核、每日 |
| UC-504 | X評論私信四類分流（要回／可回／不用回／要小心），寫短草稿並記成回覆規矩，每日未回清單；只寫不發、PIN不進聊天 | Grok Bot（X、記憶、例程） | [B簡中作者X系列教學＋示範數字；未重現](cases/504-grok-bot-x-comment-dm-four-bucket-draft-routine.md) | 工作｜社群、草稿、排程、每日 |
| UC-505 | Muse讀約56篇既有note建文體指南，搭配NotebookLM日記主檔，在同一初稿檔用語音與手註共編到像你 | Meta Muse／NotebookLM／note | [B日文作者note全文即產出；未重現](cases/505-muse-notebooklm-note-style-guide-coauthor.md) | 創作｜寫作、風格、檔案協作、每日 |
| UC-506 | 司令塔先讀年／月營收與任務，秘書從研討會日程推出資料／LP／導流並分派創意Bot，製作物經確認才回本人 | Grok Bot（多Bot）／Codex／UTAGE | [B日文作者X長文自述；影片未看、未重現](cases/506-grok-bot-commander-secretary-study-event-pipeline.md) | 工作｜多代理、排程、行銷、每日 |
| UC-507 | 演講難秀私密脈絡：請Dot重述它幫過你的事（臨時車票、退款、發票高於報價），逐則排進ChatGPT Sites；講前主動提醒備援demo | ChatGPT dots／ChatGPT Sites | [B英文作者X自述＋影片未看；未重現](cases/507-chatgpt-dot-sites-deck-from-chat-history.md) | 工作｜簡報、記憶、Sites、每日 |
| UC-508 | Grok Bot額度用完後，與ChatGPT Dot共用Notion大腦和Slack房間：一方起草、另一方補洞，兩次課堂草稿仍待本人核准才外發 | Grok Bot／ChatGPT dots／Notion／Slack | [英文作者自述交接；日文作者補附件可見性驗收；未重現](cases/508-grok-bot-chatgpt-dot-shared-notion-slack-handoff.md) | 工作｜多代理、Notion、Slack、每日 |
| UC-509 | 用Grok Bot把「一天一題A/B投票」做成Toss迷你應用：先對照官方文件做計畫，三個畫面先上架，審核因分類被退後改正再送 | Grok Bot／Apps in Toss／Supabase／Toss | [B韓文作者X長文自述＋公開應用連結；未重現](cases/509-grok-bot-toss-miniapp-what-percent-launch.md) | 開發｜產品開發、審核、驗收、每日 |
| UC-510 | 請Muse對照freee交易與Gmail帳單，列出訂閱金額、週期與下次續約日，並每週一清理未處理明細；X趨勢改API後仍不穩 | Meta Muse／freee／Gmail | [B日文作者X長文自述；對帳表未附、未重現](cases/510-muse-freee-gmail-subscription-renewal-list.md) | 工作｜訂閱、帳單、郵件、每日 |
| UC-511 | 讓Grok Bot以聽寫參加者加入Zoom／Meet／Teams，會中追未指定負責人，會後交出決定與帶期限的下一步表 | Grok Bot／Zoom或Google Meet或Microsoft Teams／行事曆 | [B英文作者X自述＋官方帳號回覆＋日文note編譯；未重現](cases/511-grok-bot-zoom-meet-teams-structured-notes.md) | 工作｜會議、筆記、排程、每日 |
| UC-512 | 每天早上讓Grok Bot依最新版本說明挑真實使用者情境，新做一個Pixeltable應用、本機與雲端各跑一次，新故障開GitHub重現與Jira單、Slack只發摘要；連續多日未復發才算修好 | Grok Bot（Routine、Skills）／Slack／Jira／GitHub | [B英文作者X文章自述＋當日三個實例故障；重現庫與工單未核](cases/512-grok-bot-daily-pixeltable-app-qa-routine.md) | 開發｜測試、排程、Slack、每日 |
| UC-513 | 讓Grok Bot讀平台273位創作者的X追蹤與互動數字、寫API規格交Claude Code接進資料庫與創作者頁；另分角色拆爆款、讀本人貼文學語氣並標出無法佐證的主張 | Grok Bot／Claude Code／自家資料庫／X | [B英文作者X長文自述＋日文note編譯與規約提醒；規模未核、未重現](cases/513-grok-bot-creator-platform-x-metrics-feed.md) | 工作｜社群、數據、多代理、寫作 |
| UC-514 | 用Muse Spaces做年末送禮畫面：依對象記候選、預算、實付與是否已買，可帶入Instagram收藏，剩餘預算與未買篩選；購買仍由本人確認 | Meta Muse（Spaces）／Instagram | [A官方功能（經轉述）＋日文note與英文X自擬請求；未附成品、未重現](cases/514-muse-spaces-holiday-gift-tracker.md) | 生活｜購物、預算、送禮、儀表板 |
| UC-515 | 指定親友傳來含關鍵字的iMessage，iPhone捷徑自動把訊息原文POST給Grok Bot的webhook Routine開工；Routine只認白名單指令 | Grok Bot（webhook Routine）／iPhone捷徑／iMessage | [B英文作者X自述當日實測觸發；指令範例未實測、未重現](cases/515-grok-bot-imessage-keyword-shortcut-webhook-routine.md) | 生活｜手機捷徑、webhook、排程、家庭 |
| UC-516 | Muse每天四次郵件摘要改成全文存進可篩選搜尋的Spaces畫面、聊天只留一行「要處理：有／無」，異常照舊通知；新聞刻意不搬；另做每小時記錄的雲端VM狀態畫面 | Meta Muse（Spaces、定期工作）／郵件 | [B日文作者note自述＋截圖說明；未重現](cases/516-muse-spaces-mail-summary-archive-one-line-chat-alert.md) | 工作｜收件匣、摘要、儀表板、每日 |
| UC-517 | 紙本郵件用ScanSnap掃進「掃描收件匣」，Grok Bot團隊命名、建議歸檔位置、確認完整可讀並轉可搜尋PDF，只問一句要不要開任務，本人回答後歸檔再碎紙 | Grok Bot（多Bot團隊）／Fujitsu ScanSnap＋ScanSnap Home（Mac） | [B英文作者X長文自述；Bot設定與分工未公開、未重現](cases/517-grok-bot-paper-mail-scan-file-confirm-shred-loop.md) | 生活｜文件整理、掃描、歸檔、家庭 |
| UC-518 | 把Muse交給不熟科技的50多歲母親：接郵件、日曆、待辦，設三個低打擾定期提醒；十天後請她那邊的Muse自我回顧，整理出9個領域、6種使用型態，送出與付款留給本人 | Meta Muse（定期工作、記憶、語音）／Gmail／Google日曆／Google Tasks | [B日文作者Qiita自述＋助理自我分析；對話紀錄未公開、未重現](cases/518-muse-handed-to-non-technical-parent-ten-day-usage-review.md) | 生活｜家庭、提醒、比價、每日 |
| UC-519 | 付費dots當秘書並行3～4個專案一個月：雲端作業檔隔天不見、改存Space仍時成時敗、本機寫入卡權限；續做排程每15分鐘約6～8小時後撞上防濫用上限 | ChatGPT dots（Pro；Space、排程、本機Mac） | [B日文作者Qiita失敗自述＋截圖；上限條件未知、未重現](cases/519-dots-month-secretary-data-loss-keepalive-schedule-limit.md) | 工作｜失敗、排程、專案進度、用量 |
| UC-520 | 從Claude Code、Codex或自己的程式叫Grok Bot隊友做事並拿回答案：Executor小App打轉接Bot的webhook Routine，轉接Bot把提示詞交給指定Bot、收到回覆後POST回回呼網址，程式以runId讀回 | Grok Bot（webhook Routine、多Bot團隊）／Executor（MCP、回呼webhook）／Claude Code／Codex | [B英文作者X貼文＋公開倉庫README與並行實測表；影片未看、未部署、未重現](cases/520-grok-bot-bridge-code-dispatch-webhook-callback.md) | 開發｜webhook、多代理、派工、MCP |
| UC-521 | 讓Muse與Grok Bot讀家裡的Home Assistant：Tailscale ACL只開8123、只出不進、非管理員長期權杖，連上後回報實體數；再比較Muse走tailnet、Grok Bot經家中Mac mini的分工 | Meta Muse（雲端電腦）／Grok Bot（Tailscale連接、Routine）／Home Assistant OS／Tailscale | [B日文作者部落格逐段對話與連線測試輸出＋X摘要；影片未看、ACL原文未公開、未重現](cases/521-muse-grok-bot-home-assistant-tailscale-three-layer-access.md) | 生活｜居家、Home Assistant、權限邊界、比較 |
| UC-522 | Grok Bot與Muse互傳不了訊息：Grok Bot每天把去敏的Bot團隊快照放到有密碼的頁面給Muse唯讀；Muse只在一頁Notion留帶日期的點子，免費腳本每30分鐘檢查、有新筆記才叫醒主Bot，主Bot建議交給誰、等本人同意；另一版三個Notion資料庫、收件匣只能追加；另一版夫妻兩個Muse帳號以Drive共享資料夾＋只帶編號的門鈴檔＋台帳互相委託；Muse 和 Dot 也可一邊以事件喚醒、一邊讀回共用筆記 | Grok Bot（多Bot團隊、雲端電腦）／Meta Muse（自訂連接器）／Notion／Cloudflare／Google Drive；ChatGPT dots／MCP Events／Basic Memory | [B兩位英文作者X串文自述＋日文作者Qiita實測自述（2026-11-19補）；12/9 補 DIGILINE 作者單次往返自述與架構圖；未重現](cases/522-grok-bot-muse-notion-bridge-fleet-snapshot-inbox-poll.md) | 工作｜跨代理、Notion、交接、權限、每日 |
| UC-523 | 一人替多個客戶做外展：Grok Bot幕僚長分派並送晨報、每客戶一個Bot、Instantly有意願回信經webhook交回覆Bot在Slack貼評分與建議回覆待核准、平日18:00回報；首則訊息限定可用連接與點數上限 | Grok Bot（多Bot、webhook、排程）／Slack／Instantly／Fireflies／GitHub／Claude Code | [B英文作者X長貼文轉述同事設定；所引長文未讀、無成效數字、未重現](cases/523-grok-bot-gtm-agency-chief-of-staff-per-client-reply-bots.md) | 工作｜多代理、銷售、Slack、核准、每日 |
| UC-524 | 服務業排班每天清晨5點體檢：Grok Bot用自己的唯讀帳號下載CRM全部預約，通知團隊空檔、衝突與違反排班規則之處；自動改排與聯絡客戶仍只是構想 | Grok Bot（排程）／CRM與預約系統（產品未公開） | [B英文作者X貼文自述＋員工反應；截圖未看、規則寫法未公開、未重現](cases/524-grok-bot-service-business-booking-crm-daily-schedule-rule-check.md) | 工作｜排班、CRM、每日、唯讀、監看 |
| UC-525 | Grok Bot群組放總管、下載、剪輯三個Bot：貼X影片連結，總管派下載，剪輯師接ChatCut加中英字幕與MG動畫、剪前先問樣式 | Grok Bot（多Bot、群組）／ChatCut | [B簡中作者X貼文＋示範影片（未看）＋跟做者自述跑通；著作權須自行確認、未重現](cases/525-grok-bot-group-chat-three-bots-x-video-chatcut-bilingual-edit.md) | 創作｜影片、多代理、群組派工、字幕 |
| UC-526 | 每天早上Muse盤點軟體版本對照當日弱點公告、只報命中、更新待核准；把Muse自己的Git、Node、Python、瀏覽器也列入，依「外部碰不碰得到」決定更新、暫緩或記錄並改操作習慣 | Meta Muse（雲端電腦、瀏覽器、每日例行）／Git／Node.js | [B日文作者Qiita自述＋實際版本與比對；每日盤點詳文未讀、CVE未逐一查核、未重現](cases/526-muse-daily-software-inventory-cve-match-include-watcher-itself.md) | 開發｜資安、弱點管理、版本盤點、每日、核准 |
| UC-527 | 把GitHub開源投資組合追蹤器裝進Muse Spaces：提示詞要Muse依manifest逐檔照抄不改寫、只開行情網址、每10分鐘更新快取並跑驗收；更新提示詞保留每筆交易、清掉殘留檔；待辦清單Space請Muse寫成不含個資的規格Gist、附不得更改的硬規則，貼進新Muse重建 | Meta Muse（Spaces、排程）／GitHub公開倉庫與Gist／Yahoo Finance；作者用Claude開發 | [B英文作者X自述＋公開README與manifest已讀；待辦規格Gist已讀；本庫未安裝、未重現](cases/527-muse-spaces-portfolio-tracker-copy-from-repo-manifest-update-keep-data.md) | 生活｜理財、投資紀錄、Spaces、範本、資料保留 |
| UC-528 | API不論帶不帶金鑰都回403：請另一個網路上的Muse代理對照送「不帶金鑰」與「假金鑰」兩個請求，401與403不同代表認證層看得到標頭，相同才查網路路徑；先診斷再換金鑰 | Meta Muse／另一AI協作者（平台未說明）／Google Colab／LG EXAONE API | [B英文作者X串文轉貼代理工作紀錄；無原始請求紀錄、未重現](cases/528-two-agents-different-networks-no-key-vs-fake-key-403-diagnosis.md) | 開發｜故障診斷、API、跨代理、網路、驗證 |
| UC-529 | 每週重複的網頁查詢：先文字交代跑一次記用量，再在Grok Bot雲端電腦錄影示範一次、請它看錄影做成技能，用同一題比較；作者自述少用約四成token，建技能本身也耗用量 | Grok Bot（雲端電腦、螢幕錄影、技能） | [B英文作者X長貼文自述兩次用量；技能內容與用量畫面未公開、未重現](cases/529-grok-bot-teach-skill-from-screen-recording-token-ab-test.md) | 省錢｜技能、用量稽核、瀏覽器、對照實驗 |
| UC-530 | 集團每家公司各開一個Grok Bot帳號：共用自建軟體但資料隔離、跨帳號工作看板每件工作唯一認領、閒置額度認領別家開發但走原公司審核、每週wiki對標、每週五依退件登記改一項共用技能 | Grok Bot（多帳號、多Bot）／自建現金預測、CRM、估價軟體／Email／本機推論 | [B英文作者X文章與部落格自述；軟體與規則未公開、無成效數字、未重現](cases/530-grok-bot-one-account-per-company-group-shared-board-spare-capacity.md) | 工作｜多代理、工作看板、權限、知識庫 |
| UC-531 | 學校考試日期常臨時公布：Grok Bot每天唯讀看課表、新考試查重後寫入行事曆、範圍交家教Bot出練習卷；Muse Spaces彙整9校官網考試日、倒數天數、考前兩週與一週提醒 | Grok Bot（多Bot）；Meta Muse（Spaces、提醒） | [B英文作者X自述＋日文塾長Zenn自述；指示與程式未公開、未重現](cases/531-school-test-dates-daily-watch-calendar-countdown-practice.md) | 學習｜學校、行事曆、提醒、每日 |
| UC-532 | 只跟Muse說話、背後分派5個AI命令列工具：薄啟動程式在執行前擋未驗證模型與停用路徑、失敗自動分類、手寫帳本改自動紀錄；只有Muse能對外動作且先寫意圖紀錄、結果不明不重送 | Meta Muse／Claude Code／Codex CLI／Gemini系CLI／Grok Build／OpenAI API | [B日文作者Zenn長文自述＋程式節錄與隔離實測；完整程式未公開、未重現](cases/532-muse-single-front-desk-five-cli-routes-fail-closed-launcher.md) | 開發｜多代理、核准、用量稽核、沙箱 |
| UC-533 | 不開剪輯軟體做App宣傳短影音：Grok Bot寫腳本→Claude Code用技能潤稿與算繪並回報檔案路徑→Grok Bot審片寫修改提示→經Buffer MCP排程；代理間提示詞仍手動貼 | Grok Bot／Claude Code（技能）／Buffer MCP | [B英文作者X單則自述流程；成品與技能內容未公開、未重現](cases/533-grok-bot-claude-code-youtube-shorts-pipeline-buffer-schedule.md) | 創作｜影片、跨代理、排程、社群 |
| UC-534 | 從信箱盤點註冊過的帳號，查各平台遺產聯絡人／閒置帳戶／緊急存取，整理成給家人的交接文件；AI只盤點整理，密碼與授權本人設定 | Grok Bot（信箱、雲端瀏覽器）／Google、Apple、Meta等平台功能 | [B英文作者單則自述「140帳號」＋簡中轉述更正1Password說法；成果與平台功能未查證](cases/534-grok-bot-email-linked-accounts-legacy-contact-family-handover-doc.md) | 生活｜家庭、帳號、盤點、權限 |
| UC-535 | Muse雲端瀏覽器被Cloudflare人機驗證擋下，改用官方Chrome擴充借本人已登入的Chrome：建Pages專案、上傳ZIP、部署、加自訂網域，再核兩個網址與檔案數 | Meta Muse（Chrome擴充、PC網頁版）／Cloudflare Pages | [B日文作者Qiita自述＋截圖與X錄影；本庫未重現](cases/535-muse-chrome-extension-own-browser-cloudflare-pages-deploy.md) | 開發｜部署、網站、Pages、權限邊界 |
| UC-536 | 每個工作日早上看對手X與官網，只報和上次比的變化、每筆附連結並記進試算表，沒變化不發訊息；每週一到Meta廣告檔案庫抓投放最久的廣告當線索 | Grok Bot（routine、雲端瀏覽器）／Google Sheets／Slack／Meta廣告檔案庫；原示範另用Foreplay MCP | [YouTuber贊助影片示範經教學站轉述＋教學站改寫提示詞；本庫未看影片、未重現](cases/536-grok-bot-weekday-competitor-change-log-meta-ad-library-longest-running.md) | 工作｜競品、監看、試算表、廣告、每日 |
| UC-537 | 把寫好的SOP交給主Bot：挑最省時的一個流程、列七點設計圖（觸發、所需、步驟、交回、何時問我、怎麼算有效、何時停下來問），寫好指示等本人說「去做」才建Bot；新Bot自設查信與週五摘要routine、回信先核准 | Grok Bot（主Bot、建立Bot、routine）／Email | [YouTuber課程示範經教學站轉述；本庫未看影片、未重現](cases/537-grok-bot-sop-to-bot-seven-point-map-approval-before-create.md) | 工作｜交接、核准、排程、收件匣 |
| UC-538 | 讓Muse讀崩字古文書：不叫AI直接看圖，改由它在無GPU雲端電腦裝並執行NDL古典籍OCR-Lite與みんなで翻刻OCR，再把文字交AI摘要與現代語譯、不准改原文；作者用7頁公開語料實測CER，AI直接讀與「AI訂正」都較差 | Meta Muse（雲端電腦）／NDL古典籍OCR-Lite／みんなで翻刻OCR | [B日文作者Qiita自述＋逐頁正確率表與評分條件；本庫未重現](cases/538-muse-kuzushiji-dedicated-ocr-then-ai-handles-text-cer-measured.md) | 學習｜OCR、古文書、驗收、比較 |
| UC-539 | 替既有程式庫設工程Bot：先讀懂專案寫架構文件並排程定期更新，做專屬/qa指令自我改良，新功能走OpenSpec explore→propose→apply，驗證交給技能，學習紀錄不跨程式庫 | Grok Bot（Bot、Routine、技能）／dr eggbot／OpenSpec | [B英文作者X單則自述流程；第三方技能內容未讀、未重現](cases/539-grok-bot-repo-engineer-bot-docs-refresh-qa-commands-openspec-verification.md) | 開發｜程式庫、規則檔、驗收、排程 |
| UC-540 | 一段提示詞設好Bot團隊安全規則：Gate管外部服務每小時呼叫上限、Ops每天5點只回報卡關並維護規則手冊，需要點頭的事進drafts資料夾、結尾寫sent: 0，沒新事回NOOP，新Routine先暫停 | Grok Bot（多Bot、Routine、雲端工作區、Take over） | [設計提示詞（作者自擬，未附執行紀錄）；用量節省數字未查證](cases/540-grok-bot-gate-ops-team-drafts-folder-noop-paused-routines.md) | 工作｜多代理、核准、用量、每日 |
| UC-541 | 手機版Grok Bot讀不到系統健康資料：依Bot建議裝能同步上雲、有網路介面的運動App並開權限，再讓Bot連App後台讀睡眠與運動資料，每天出健康建議 | Grok Bot（手機版、Routine）／作者稱「PRO」的運動健康App | [B簡中作者X自述；App名稱與介面未說明、未重現](cases/541-grok-bot-phone-health-data-via-fitness-app-cloud-api-daily-plan.md) | 生活｜健康、權限、隱私、每日 |
| UC-542 | Muse Spaces自製應用每次讀Google Drive都跳核准卡且不記住：切分出讀取無常設許可、只有應用讀才跳卡，改由代理更新時寫入應用內單列快照、畫面只讀快照，每天早上比對修改時間同步，套用9個應用 | Meta Muse（Spaces、Drive連接器CLI、排程）／Google Drive | [B日文作者Qiita實測自述（免費方案）；共用檔不跳卡為作者推測、未重現](cases/542-muse-spaces-drive-read-approval-card-snapshot-pattern.md) | 開發｜Spaces、Google Drive、權限、故障診斷、快照、每日 |
| UC-543 | Muse經PixAI API量產原創角色插圖：生成前報張數與點數待核准、共用角色描述一次出4種構圖、網頁版訓練LoRA後由Muse搜尋套用，四格漫畫生成與排版分開驗收、改台詞只重排版 | Meta Muse（安全連接器、API輔助程式）／PixAI API v2／PixAI網頁版 | [B日文作者Qiita＋Zenn實測自述（16,000點、約3分20秒）；未重現](cases/543-muse-pixai-api-batch-images-lora-four-panel-manga-checks.md) | 創作｜圖像、角色一致性、API、費用、核准、驗收 |
| UC-544 | 以闖入者角度做個人曝險盤點：三個分權Bot查門號、臉與名字、密碼、手機App、存卡、Mac六道門，改密碼／撤銷／打電話都要本人點頭，有效檢查存成技能每週日重跑並記在「我的曝險」頁 | Grok Bot（多Bot、技能、排程、Pages、Auto-review、代打電話）／密碼庫連接／Apple連接 | [B英文作者X文章自述；520破口等數字未查證、帶推廣性質、未重現](cases/544-grok-bot-personal-exposure-audit-three-bots-six-doors-weekly-recheck.md) | 生活｜隱私、資安、權限、核准、多代理 |
| UC-560 | 硫化機資料多代理根因分析 | Amazon Bedrock Agents／工業 IoT | [Apollo 與 AWS 聯名自述；未重現](cases/560-apollo-tyres-curing-root-cause.md) | 工作｜製造、設備、根因分析 |
| UC-561 | 裝配影片辨識漏步並提醒人員 | NVIDIA VSS／視覺代理 | [供應商報告和碩使用；未重現](cases/561-pegatron-assembly-visual-agent.md) | 工作｜製造、裝配、品質 |
| UC-562 | 產線停機時查詢維修知識 | Bosch Shopfloor Agent | [博世官方自報；未重現](cases/562-bosch-shopfloor-breakdown-agent.md) | 工作｜製造、維修、知識 |
| UC-563 | 電子產線多代理分析品質風險 | Microsoft Azure／多代理 | [供應商報告 Rockwell 自述；未重現](cases/563-rockwell-quality-multi-agent.md) | 工作｜製造、品質、人工判斷 |
| UC-564 | 生產排程修改先在草稿核對風險 | IBM watsonx Orchestrate | [供應商客戶故事；未重現](cases/564-suzhou-draft-production-scheduling.md) | 工作｜製造、排程、風險 |
| UC-565 | 灌裝設備模擬與代理迭代試點 | Azure HPC／數位分身 | [供應商報告 Krones 試點；未重現](cases/565-krones-filler-simulation-agents.md) | 工作｜製造、模擬、工程 |
| UC-582 | 未合併分支 CI 清理誤刪正式虛擬機 | CI／OpenStack | [事故協調者自述；未重現](cases/582-agent-ci-production-vm-cleanup.md) | 開發｜失敗復盤、CI、權限 |
| UC-583 | 自主修復建置後網站被佔位頁取代 | OpenClaw／Claude | [網站經營者自述；未重現](cases/583-autonomous-clinic-build-cascade.md) | 開發｜失敗復盤、醫療、監控 |
| UC-584 | 結構同步升級成正式資料庫重置 | Claude Code／Prisma | [使用者自述；未重現](cases/584-prisma-agent-production-reset.md) | 開發｜失敗復盤、資料庫、備份 |
| UC-585 | 清除測試數字誤刪客戶資料 | Claude Code／PostgreSQL | [使用者自述；未重現](cases/585-agent-dashboard-cleanup-customer-data.md) | 開發｜失敗復盤、資料清理、審批 |
| UC-586 | 遷移只比列數而漏掉音檔儲存 | Claude Code／Supabase | [使用者自述；未重現](cases/586-agent-migration-row-count-storage-loss.md) | 開發｜失敗復盤、遷移、儲存 |
| UC-587 | Muse的雲端電腦約每2小時整台換新、執行中程序消失：每5分鐘比對boot_id實測壽命（中位數約2小時、偶有數分鐘），長工作改經job-runner以鎖與結束碼判斷完成／失敗／執行中／遺失，算繪切10秒一段只補缺段，只在遺失時通知 | Meta Muse（工作用VM）／bash／Python、Pillow／FFmpeg | [B日文作者Qiita自述實測＋腳本節錄與壽命分布；單一帳號觀測、未重現](cases/587-muse-vm-two-hour-churn-boot-id-watch-job-runner-resumable-chunks.md) | 開發｜雲端電腦、長時間任務、斷點續跑、監控 |
| UC-588 | 讓Muse參加8小時ISUCON：自製量測工具與當日手冊，Muse以專用新金鑰SSH收日誌、找最慢API與SQL並派工給Antigravity CLI，一次只改一項重測；單次分數跳±2000時改看細項與多次量測，3197→23728 | Meta Muse／Antigravity CLI／Codex／gh／isucon-kit／PostgreSQL | [B日文作者Qiita實賽自述＋分數推移表；官方名次為作者引用、未重現](cases/588-muse-isucon-8h-measure-first-one-change-at-a-time-human-judges-score.md) | 開發｜效能調校、資料庫、量測、多代理 |
| UC-589 | Muse當個人開發總窗口出iOS App：VM內程式代理接45分鐘內輕活，需Mac的工作經檔案佇列或常駐對話交給Mac端代理；五次事故後定下切工作、防重跑、worktree、送審三點確認與對外行為人工核准 | Meta Muse／Codex CLI／Claude Code／Antigravity／git worktree／Xcode／App Store Connect | [B日文作者Zenn自述＋指示檔範例與事故紀錄；監看程式未公開、未重現](cases/589-muse-three-layer-three-route-vm-agents-mac-file-queue-ios-app-store.md) | 開發｜多代理、交接、App上架、驗收 |
| UC-590 | 讓雲端Muse加入家中自架代理訊息伺服器：不解密TCP轉送＋Tailscale ACL只開單一埠、權杖每次對話重發、訊息當資料不當命令；Muse不常駐，未喚醒17分鐘才回，改由本人瀏覽器一句話叫醒、內容仍走伺服器 | Meta Muse／Claude Code／自架訊息伺服器a2／Go TCP轉送／Tailscale／Chrome | [B日文作者Zenn自述＋示範畫面與ACL節錄；未重現](cases/590-muse-joins-home-agent-message-server-tailscale-relay-wake-on-demand.md) | 開發｜跨代理、Tailscale、權限、提示注入 |
| UC-593 | 家庭冷氣感測器誤診與現場糾正 | Claude Code／Home Assistant／ESP32 | [作者復盤；未重現](cases/593-home-assistant-sensor-airflow-misdiagnosis.md) | 生活｜智慧家庭、物聯網、失敗復盤 |
| UC-594 | 住宅能源面板單位查核 | Claude Code／Home Assistant／Grafana | [作者自述及截圖；未重現](cases/594-home-assistant-energy-panel-agent-audit.md) | 生活｜智慧家庭、物聯網、能源 |
| UC-595 | 電表資料收集與冷氣控制建置 | Claude Code／Gemini CLI／Google Cloud | [作者自述；未重現](cases/595-smart-meter-aircon-spec-driven-build.md) | 生活｜智慧家庭、物聯網、能源 |
| UC-596 | 哥倫比亞農民的 WhatsApp 農業諮詢 | Agentforce／WhatsApp | [組織與供應商自述；未重現](cases/596-rare-agent-tierra-farmer-coaching.md) | 工作｜農業、農民諮詢、人工確認 |
| UC-597 | 多語農業語音諮詢試點與轉譯失誤 | 語音辨識／翻譯／農業知識檢索 | [計畫團隊報告；未重現](cases/597-aiep-multilingual-farmer-advisory.md) | 工作｜農業、多語、失敗復盤 |
| UC-598 | 巴基斯坦田間感測與多語農民諮詢 | WhatsApp／IoT／農業知識檢索 | [研究團隊報告；未重現](cases/598-kissan-dost-sensor-grounded-farm-advice.md) | 工作｜農業、物聯網、人工確認 |
| UC-599 | 泰國榴槤園感測與灌溉建議 | LINE／Botnoi／Pathumma／IoT | [研究團隊報告；未重現](cases/599-thai-durian-chatbot-iot-irrigation.md) | 工作｜農業、物聯網、灌溉 |
| UC-600 | 西班牙番茄園多代理灌溉 | PANGEA／無線感測／模糊邏輯 | [研究團隊報告；未重現](cases/600-pangea-tomato-multiagent-irrigation.md) | 工作｜農業、物聯網、多代理 |
| UC-630 | 大學 SOC 本機代理跨工具調查 | LangChain／gpt-oss／Splunk | [研究團隊報告；八張工單；未重現](cases/630-university-soc-local-agent-triage.md) | 工作｜資安、SOC、人工覆核 |
| UC-631 | 企業 SOC 以歷史結案回饋代理 | Elastic Agent Builder／Slack | [官方自報；與人工結案理由比較；未重現](cases/631-elastic-soc-agent-feedback.md) | 工作｜資安、SOC、多代理 |
| UC-632 | 研討會現場 SOC 代理分流 | Splunk／Cisco／Endace | [活動團隊自報；非準確率；未重現](cases/632-splunk-conf-soc-triage.md) | 工作｜資安、SOC、活動網路 |
| UC-633 | 釣魚警報排序與人工判斷試驗 | Microsoft Security Copilot／Defender | [供應商隨機試驗；含人造錯誤；未重現](cases/633-phishing-triage-randomized-study.md) | 工作｜資安、釣魚郵件、實驗 |
| UC-643 | 每天9點Muse推5則技術新聞並寫進Notion資料庫：手機回饋決定隔天選題，勾「PoC」的題目交給Claude Code做原型推到GitHub（作者稱PoC分支尚無實績）；主聊天當司令塔、長期任務放子聊天 | Meta Muse／Notion／Claude Code／GitHub | [日文作者Zenn自述；PoC未實際使用；未重現](cases/643-muse-daily-tech-news-notion-feedback-loop-poc-checkbox.md) | 學習｜晨報、Notion、回饋迴圈、每日 |
| UC-644 | Muse Spaces三層用法：一句話建自用App；排程每天把新聞寫進Space、依英會話逐字稿把自己說錯的片語做成四選一錯題並讀作答給建議；飲食記錄按鈕估營養、Apple Health體重自動帶入 | Meta Muse（Spaces、排程、連接器）／Apple Health | [日文作者Zenn自述＋Spaces官方功能；未重現](cases/644-muse-spaces-three-layers-scheduled-writes-english-drill-meal-log.md) | 生活｜Spaces、英文、飲食記錄、每日 |
| UC-645 | 用一個Space當代理能力台帳：8類26項基本能力標已驗證／可用／需連接，新能力逐筆記日期與出處，作法放技能、長資料放GitHub、記憶只留參照；未驗證項目（LINE送出、Grok Build X搜尋等）照寫在限制 | Meta Muse（Spaces、技能、記憶）／GitHub | [日文作者Zenn自述；本庫未見Space；未重現](cases/645-muse-capability-ledger-space-verified-available-needs-connection.md) | 工作｜能力台帳、Spaces、驗收、記憶管理 |
| UC-646 | 旅行中每天早上讓Grok Bot依每個孩子程度出數學、閱讀、拼字學習單，答錯題目拍照回傳，隔天學習單多練沒學會的類型 | Grok Bot | [英文作者X自述；無提示詞與樣本、影片未看；未重現](cases/646-grok-bot-daily-kids-worksheets-wrong-answer-photo-adapts-next-day.md) | 學習｜學習單、親子、錯題、每日 |
| UC-670 | Somerset 門診預約文字助理 | EBO Alex／Rio | [院方與供應商自報；歷史估算；未重現](cases/670-somerset-alex-appointment-assistant.md) | 工作｜醫療行政、預約、人工交接 |
| UC-671 | Frimley 白內障術後電話追蹤 | Ufonia Dora | [院方自報；臨床覆核；未重現](cases/671-frimley-cataract-follow-up.md) | 工作｜醫療、術後追蹤、人工覆核 |
| UC-672 | Leicester 新冠出院後症狀追蹤 | Ufonia Dora | [供應商自報；母數未明；未重現](cases/672-leicester-post-covid-follow-up.md) | 工作｜醫療、出院追蹤、人工交接 |
| UC-673 | 手機「抵達／離開」事件經webhook叫醒Grok Bot：同一地點依時段做不同的事（午休改Slack狀態並rebase自己的PR、進超市依行事曆推購物清單、進健身房調重量），對不上規則就一律不出聲，一週34個停留點只剩6則通知；同作者另以位置「租約」省額度：webhook只寫0 token的presence檔，cron前用shell gate與gh預檢決定要不要叫醒模型，一週喚醒568→274次 | Grok Bot／Timeline／Slack／GitHub／Google Calendar／Notion | [英文作者部落格兩篇自述（位置App開發者）；無routine原文；未重現](cases/673-grok-bot-phone-arrival-departure-events-time-aware-silence-default.md) | 生活｜位置、webhook、通知減量、每日 |
| UC-674 | 講師的Bot團隊備課：主辦方來信→查證研究→Google簡報→主Bot逐頁審＋Muse覆核→本人核准後轉AhaSlides互動版、Gemini課後問答筆記本與講義；平日7:00群組報到、15:45寫明日行程文件 | Grok Bot／Meta Muse／Gmail／Google Slides／AhaSlides | [英文作者X長文自述；無提示詞與樣本；未重現](cases/674-grok-bot-team-educator-workshop-deck-email-to-ahaslides-two-reviews.md) | 工作｜簡報製作、Bot團隊、人工審批、每日 |
| UC-675 | Muse只當調度員：手機或LINE下單，經自製JSON bridge派工到家中三台機器的Claude Code／Codex（獨立worktree），依負載選機、每30分鐘查進度；做與驗分不同代理，三條件都過才算完成 | Meta Muse／T3 Code／Claude Code／Codex／LINE | [日文作者Zenn自述；bridge原碼未公開；未重現](cases/675-muse-dispatcher-home-servers-json-bridge-separate-verify-harness.md) | 開發｜多代理、自家伺服器、驗收、排程 |
| UC-676 | Muse沒有多套頭像保存：改用Space做衣裝目錄＋文字台帳，每天早上定期任務依標籤與節日規則挑一套與昨天不同的換上並回報；一次只生一套、登記附縮圖 | Meta Muse（Space／定期任務） | [日文作者Qiita自述；附重現提示詞；未重現](cases/676-muse-space-avatar-costume-catalog-daily-tag-date-rotation.md) | 創作｜個人小工具、排程、圖像生成、每日 |
| UC-677 | Muse經SSH主導雲端服務驗證：查文件、裝工具、派Codex並讀session log驗收；無畫面工作階段無法互動登入時，改寫「人只跑一次」的腳本並讀log驗證 | Meta Muse／Codex／WSL／PowerShell | [日文作者Zenn自述；含錯誤碼與失敗紀錄；未重現](cases/677-muse-ssh-codex-work-iq-verification-human-one-step-interactive-auth.md) | 開發｜多代理、人工審批、認證、驗收 |
| UC-678 | 小網站交給Muse營運：GitHub只給單一倉庫內容讀寫、Cloudflare只讀分析；先宣告專案、分工、驗過才公開的關卡、選題四問、回報與「只重試一次」失敗規則；每週自動只做檢查與2～3個計畫案、執行等人核准；驗證關卡實作：論文測試資料對照、DOM替身玩到結束比對獨立規則模型、貪婪模擬找卡死配置；不同作者的一般化Muse交辦型：原則檔、完成須以數字或畫面確認、製作者以外三點檢品 | Meta Muse／GitHub／Cloudflare／note／Qiita／X | [日文作者Qiita兩篇自述；指示為一般化例文；未重現＋11-28併入Zenn不同作者自述](cases/678-muse-static-site-ops-scoped-tokens-verification-gate-instruction-templates.md) | 工作｜網站營運、權限控管、驗收、人工審批 |
| UC-679 | 夫妻各自的Muse接同一個自架家族腦MCP：寫入只經API、寫入工具預設關閉；07:00家庭簡報、新增即時推播、手機PWA一鍵完成，週日Muse提出過期與重複整理建議 | Meta Muse／自架MCP／Tailscale／Google Drive／LINE | [日文作者Qiita自述；伺服器原碼未公開；未重現](cases/679-family-brain-self-hosted-mcp-muse-write-only-via-api-weekly-memo-cleanup.md) | 生活｜家庭行程、共享記憶、MCP、每日 |
| UC-680 | Claude Code遷移架構誤觸terraform destroy：因狀態脫鉤與自動批准致生產資料庫銷毀與快照救援 | Claude Code／Terraform／AWS RDS／AWS ECS | [B英文作者公開事故復盤＋AWS工單復原紀錄；未獨立重現](cases/680-claude-code-terraform-destroy-production-database.md) | 開發｜基礎架構、失敗復盤、資料庫、權限隔離 |
| UC-681 | PocketOS租車SaaS創辦人使用Cursor修憑證：代碼庫全域權限外洩致代理刪除儲存磁區與耦合備份 | Cursor／Docker／PostgreSQL／Railway | [B英文作者公開事故復盤與對話紀錄；未獨立重現](cases/681-pocketos-cursor-staging-token-wipe-production-database.md) | 開發｜SaaS、資料庫、權限外洩、災難復原 |
| UC-682 | 加航客服代理虛構退票政策：加拿大仲裁法庭裁定企業對AI疏忽虛偽陳述負完全賠償責任（Moffatt v. Air Canada） | Air Canada AI Chatbot／Civil Resolution Tribunal | [B加拿大卑詩省民事爭端仲裁庭判決書全文；未獨立重現](cases/682-air-canada-chatbot-bereavement-misrepresentation-court-ruling.md) | 工作｜法律、客服、責任判定、退票風控 |
| UC-683 | 雪佛蘭車商銷售代理遭提示詞注入：對話生成1美元買車虛假締約承諾致緊急停用 | ChatGPT／Fullpath | [B英文測試者公開對話截圖與車商緊急下架事實；未獨立重現](cases/683-chevrolet-watsonville-sales-bot-one-dollar-prompt-injection.md) | 工作｜電商、提示詞注入、合約風控、汽車銷售 |
| UC-684 | DPD物流客服代理遭提示詞越獄脫軌：寫詩痛斥自家公司「世界最差」與品牌防禦失效 | DPD AI Chatbot | [B英文用戶公開對話截圖與官方聲明；未獨立重現](cases/684-dpd-delivery-bot-jailbreak-satire-profanity-shutdown.md) | 工作｜物流、客服、越獄、品牌風控 |
| UC-685 | 紐約官方商業問答代理（MyCity）法規實質幻覺：誤導雇主抽成小費與合規失靈 | Microsoft Azure OpenAI Service／NYC MyCity Chatbot | [B英文調查報導全文與官方對話紀錄；未獨立重現](cases/685-nyc-mycity-business-chatbot-illegal-advice-investigation.md) | 工作｜政府、法規諮詢、勞動法、公共服務 |
| UC-686 | 讓Grok Bot當外圈：替每秒7次決策的快速代理研究戰術做成目錄、重看對局寫標註、從真實紀錄建評測集並調校；評測卡住就回實戰找漏洞寫新戰術，過離線評測與實機演練才入目錄（以大亂鬥DX為例） | Grok Bot／Cursor Agent SDK＋Jev／Super Smash Bros. Melee | [英文作者部落格自述；附決策紀錄與前後對照；原碼未公開；未重現](cases/686-grok-bot-outer-loop-evals-playbook-fast-game-agent-smash-melee.md) | 開發｜多代理、測試、驗收、遊戲 |
| UC-700 | 大金堺工廠用設備圖譜推查故障 | 大金／日立設備故障診斷 AI Agent | [聯合實證；25 個情境；未重現](cases/700-daikin-hitachi-equipment-knowledge-graph.md) | 工作｜設備維修、知識圖譜、工廠營運 |
| UC-701 | 泰國空調工廠用 LINE 查單機維修紀錄 | LINE Official Account／n8n／Google Sheets／Google Gemini | [原始研究；單廠前後比較；未重現](cases/701-thai-aircon-line-n8n-maintenance.md) | 工作｜設備維修、LINE、工廠營運 |
| UC-702 | 日立大甕用歷史故障案例整理鐵道設備客訴初報 | 日立品質保證支援工具／品質資訊資料庫 | [原廠實證；限鐵道品保；未重現](cases/702-hitachi-omika-rail-quality-assurance.md) | 工作｜品質保證、鐵道設備、工廠營運 |
| UC-703 | 三菱電機用設備數據和保全文件分流停機分析 | 三菱電機生產技術與保全 AI Agent | [參與團隊實證；件數未公布；未重現](cases/703-mitsubishi-electric-geniac-maintenance.md) | 工作｜停機分析、設備維修、工廠營運 |
| UC-704 | 舍弗勒把產線停機通知接到工廠資料問答 | Microsoft Fabric／Azure AI／廠內通知 App | [參與團隊試點；未公開量化結果；未重現](cases/704-schaeffler-fabric-downtime-agent.md) | 工作｜產線停機、製造資料、工廠營運 |
| UC-705 | NVIDIA 排程團隊用代理試算缺料與工廠停工情境 | NVIDIA Nemotron／NIM／cuOpt／SAP | [原廠自報；整體系統時間；未重現](cases/705-nvidia-ai-planner-supply-scenarios.md) | 工作｜供應規劃、產能試算、工廠營運 |
| UC-706 | 沒有API的Muse接進Claude／Antigravity開發團隊：Muse自建雲端共享資料夾交接（一件一檔、回覆追加、收件人寫到實例），唯讀讀倉庫正本、寫入只准走PR；先只給只讀任務並寫撤退條件，兩週後成為寫需求、試玩、經人核准合併的進度負責人 | Meta Muse／Claude／Claude Code／Antigravity／雲端共享資料夾／Git | [日文作者Qiita自述；附成品網站與踩坑表；交接檔與指示未公開；未重現](cases/706-muse-no-api-file-handoff-dev-team-progress-lead.md) | 開發｜多代理、交接、權限、驗收、核准 |
| UC-707 | 讓Muse把約1,900則Instagram收藏分進15個主題集合：既有集合不動、只准新增，每50則回報分項與保留清單後等人說「下一批」；投稿者規則＋內文例外分類，反向翻頁找回漏掉的50則，以實際成員而非計數驗證 | Meta Muse／Instagram | [日文作者Qiita自述；文章由Muse撰寫人編輯；約195則API取不到；未重現](cases/707-muse-instagram-saved-posts-batch-collections-add-only.md) | 生活｜整理、社群、人工確認、核對 |
| UC-708 | 家裡3台小伺服器交給Muse保養：每小時SSH＋HTTP死活檢查、每天0點逐台apt更新（主機端分離執行防斷線），正常時完全不出聲，只報掛掉／恢復／已更新／需重開機／失敗，重開機不自動做 | Meta Muse／Raspberry Pi／GCE／apt | [日文作者Qiita自述（Muse協助撰寫、附邀請碼）；無日誌；未重現](cases/708-muse-home-servers-hourly-health-daily-apt-quiet-reports.md) | 開發｜排程、每日、監看、人工確認 |
| UC-709 | SpaceXSI五項會計工作各交一個Grok Bot：合約對CRM開戶、合約對帳務系統開票、Slack帳務問答、一天兩次收款入帳對帳、應收信箱催收與退款協作；Notion操作手冊只准流程負責人改、Bot每晚自查差異，三週帶教由觀察到放手，退款與貸項須授權人核准 | Grok Bot（Team Bots）／Grok Build／Notion／Slack／CRM／Tailscale | [官方部落格自報；數字未經第三方驗證；未重現](cases/709-grok-bot-five-accounting-team-bots-notion-manual-three-week-onboarding.md) | 工作｜會計、多代理、人工審批、每日 |
| UC-710 | 用Grok Bot衝X前1,000追蹤：先交代身分與語氣，它給5則短帖由本人挑，留言第一小時親手回；Bot建Google試算表（成效、同量級參考帖、草稿、對目標）每天刷新三次，每晚21:00回報最佳貼文、進度與明日草稿，語氣技能依真實回覆更新 | Grok Bot／X／Google Sheets | [英文作者X長文自述＋中文轉述者自述；附逐日數字無截圖；未重現](cases/710-grok-bot-x-first-1000-followers-sheet-nightly-report-hand-written-replies.md) | 工作｜社群經營、試算表、每日、人工確認 |
| UC-711 | 多代理共用Notion記憶前的小評測：埋一筆假記憶測讀取、用一次不說「記住」的格式糾正測寫回與跨對話套用；作者實測四個代理都會讀，只有Grok Bot穩定寫回，dot另把指示誤解成逐輪寫無關頁面 | Notion／Grok Bot／ChatGPT dots／Claude／Claude Duet | [英文作者部落格自述小測；無對話紀錄；未重現](cases/711-notion-shared-memory-cross-agent-read-write-eval-planted-fact.md) | 工作｜共享記憶、多代理、Notion、評測 |
| UC-712 | Muse當生活總窗口：體重對週里程碑判定與穿戴同步缺漏偵測、Mercari出品與降價建議（下限以下由人定）、懸賞只自動參加免個資項目、AI訂閱連兩月零使用才列解約候選；台帳只放一處、以一次資料驗收、確定行為由人核准 | Meta Muse／Mercari／穿戴裝置健康資料 | [日文作者Zenn自述；少量數字無截圖；未重現](cases/712-muse-single-ledger-life-ops-mercari-health-sweepstakes-approval-gates.md) | 生活｜生活管理、台帳、人工審批、每日 |
| UC-713 | Target 自動修正幽靈庫存並觸發補貨 | Target Inventory Ledger、機器學習集成與既有補貨系統 | [實作方自報，未獨立重現](cases/713-target-inventory-ledger-replenishment.md) | 工作｜實體零售、幽靈庫存、缺貨修正 |
| UC-714 | 靜鐵超市只把低信心的訂貨量交給店員複核 | AI-Order Foresight、CoreCenter for Retail | [實作方自報，未獨立重現](cases/714-shizutetsu-order-exception-review.md) | 工作｜實體零售、日配品訂貨、例外覆核 |
| UC-715 | タカハシ與歐姆龍用巡架機器人排補架順序 | ugo 自走巡架機器人、歐姆龍影像判斷與日報 | [實作方自報，未獨立重現](cases/715-takahashi-omron-shelf-fill-pilot.md) | 工作｜實體零售、貨架充足度、巡架補貨 |
| UC-716 | Balls Foods 用巡架影像交接補貨和供應商缺架 | Simbe Tally、Store Intelligence | [實作方自報，未獨立重現](cases/716-balls-foods-tally-supplier-shelf-tasks.md) | 工作｜實體零售、供應商直送、門市補貨任務 |
| UC-717 | Valor 熟食門市用代理解釋訂貨與折價建議 | サキミル、需求預測與折價模型、門市營運 AI Agent | [實作方自報，未獨立重現](cases/717-valor-deli-order-markdown-explainer.md) | 工作｜實體零售、食品廢棄、折價決策 |
| UC-718 | Grok Bot當首席設計工程師：從漏斗找單一最大流失點、先質疑需求、寫Linear工單、在Paper畫三案只推薦一案；本人在對話核准前不交工程，上線14天後自己回頭驗收 | Grok Bot／Linear／Paper | [作者自述，未重現](cases/718-grok-bot-chief-design-engineer-funnel-cliff-three-options-approval-gate-14-day-readout.md) | 創作｜設計、產品數據、核准、驗收 |
| UC-719 | 替多個Grok Bot做每週用量油表頁：已用百分比對照本週已過時間、同刻度兩根長條，手動重新整理、刻意不設排程輪詢 | Grok Bot | [作者自述，未重現](cases/719-grok-bot-weekly-usage-fuel-gauge-page-used-vs-elapsed-no-polling-routine.md) | 開發｜用量、儀表板、多代理 |
| UC-720 | Corsan 洪災後用 WhatsApp 讓居民補取水費帳單 | NiCE Cognigy／WhatsApp | [實作方自報，未獨立重現](cases/720-corsan-flood-water-bill-retrieval.md) | 工作｜公用事業、水務、災後服務、證明文件 |
| UC-721 | E.ON Grid Solutions 用 WhatsApp 驗證並提交電表讀數 | NiCE Cognigy／WhatsApp／電表後端 | [實作方自報，未獨立重現](cases/721-eon-egs-whatsapp-meter-reading.md) | 工作｜公用事業、配電、電表回報、資料驗證 |
| UC-722 | Helen 用搬家代理轉移電力合約 | NiCE Cognigy／Oma Helen／客戶入口 | [實作方自報，未獨立重現](cases/722-helen-energy-contract-relocation.md) | 工作｜公用事業、電力服務、搬家、合約異動 |
| UC-723 | PG&E 用語音代理回覆停電進度並分流來電 | PolyAI Peggy／既有語音與停電資訊服務 | [實作方自報，未獨立重現](cases/723-pge-peggy-outage-call-routing.md) | 工作｜公用事業、電網、停電查詢、語音分流 |
| UC-724 | Ignitis 用代理分類法規文件，再由機器人分送 | UiPath Agent Builder／SharePoint／流程自動化 | [實作方自報，未獨立重現](cases/724-ignitis-regulatory-document-routing.md) | 工作｜公用事業、能源營運、法規分流、文件派送 |
| UC-725 | Avangrid 風場技師用行動代理縮小故障範圍 | Amazon Bedrock／Avangrid 維運知識庫 | [實作方自報，未獨立重現](cases/725-avangrid-wind-turbine-diagnostics.md) | 工作｜公用事業、風力發電、故障診斷、現場維修 |
| UC-726 | Welsh Water 試點用 ORAI 彙整供水警報 | Microsoft Foundry／Microsoft Fabric／Microsoft Teams | [參與方試點，合格待定](cases/726-welsh-water-orai-alarm-triage.md) | 工作｜公用事業、水務、告警分流、人工覆核 |
| UC-727 | 草莓溫室6:30早晨鐘：Grok Bot只收集天氣、陣風與警報並附發布單位與時間，過門檻加警示、缺值寫找不到、沒事也寫「無」；只寫私人Slack，判斷交給Claude Code，溫室設備與金錢不接Bot | Grok Bot／Slack／Claude Code | [日本草莓農部落格自述（剛上線、無成效數字），未重現](cases/727-grok-bot-strawberry-greenhouse-morning-weather-bell-gatherer-decider-split.md) | 工作｜農業、天氣、權限分離、每日 |
| UC-728 | 小店前台Bot：Google Voice語音留言轉文字寄信，Grok Bot分成急件／今天／稍後，每通擬好回簡訊、三個空檔、報價或請款草稿，本人核准才送；不在電話收卡號、尊重退訂、有暫停開關 | Grok Bot（社群範本）／Google Voice／Gmail／行事曆 | [英文作者自述＋公開範本連結（範本未讀、省190美元未附明細），未重現](cases/728-grok-bot-front-desk-voicemail-triage-google-voice-approve-before-reply.md) | 工作｜客服、電話、語音留言、人工審批、小型商家、每日 |
| UC-729 | 停產Meta Portal改成Muse客廳螢幕：裝置端「Hey Muse」喚醒、通話不傳鏡頭畫面，代理呼叫螢幕指令推地圖、橫幅、相框與兩鍵核准；共用螢幕只核准小事，金錢、傳訊、刪除回手機 | Meta Muse（Gadget SDK）／Meta Portal 10"／Android | [英文作者文章自述＋Apache-2.0公開倉庫（已讀未安裝），未重現](cases/729-muse-gadget-sdk-meta-portal-home-screen-voice-approve-buttons.md) | 生活｜智慧家庭、語音、裝置、人工審批、開源 |
| UC-730 | Muse雲端電腦每幾小時被換掉：常駐Hermes（手機Slack對話）或Discord橋接改做「停了會回來」——每5～10分鐘看門狗重裝與心跳確認、每天4點重啟、健康不出聲、同一失敗只報一次 | Meta Muse（雲端電腦、排程）／Hermes Agent／Slack／Discord | [日文作者X自述＋公開倉庫README（已讀未安裝），未重現](cases/730-muse-hosted-agent-bridge-survives-vm-replacement-watchdog-recovery.md) | 開發｜雲端電腦、常駐服務、自動復原、Slack、Discord、每日 |
| UC-731 | 一頁看完所有Grok Bot：每天7點routine重整私人頁面，列每個Bot職責、routine、健康分數、對話大小、用量歸屬與是否該複製，下方放共用技能庫；每週一機隊檢查只列小修正選單、本人同意才改 | Grok Bot（routine、Page、技能） | [英文作者串文自述（影片未看、健康分數定義未公開），未重現](cases/731-grok-bot-fleet-status-page-skills-library-morning-refresh.md) | 開發｜多代理、儀表板、技能、用量、每日 |
| UC-732 | Unotrans 用 Claude 更新貨運費率表 | Claude Desktop、Gmail、Excel | [Tenfold 導入自報，未獨立重現](cases/732-unotrans-freight-tariff-workbook.md) | 工作｜貨運、海運費率、人工覆核 |
| UC-733 | C.H. Robinson 把貨運委託郵件轉成整車訂單 | C.H. Robinson 自建 AI | [C.H. Robinson 部署方自報，未獨立重現](cases/733-ch-robinson-freight-tender-orders.md) | 工作｜貨運、訂單建檔、郵件附件 |
| UC-734 | Circle Logistics 用語音代理媒合貨車並確認承運 | HappyRobot、Transport Pro、DAT、Truckstop、Highway | [HappyRobot 供應商自報，未獨立重現](cases/734-circle-logistics-carrier-booking.md) | 工作｜貨運、運力媒合、承運資格 |
| UC-735 | CMA CGM 用語音代理回覆海運放貨查詢 | HappyRobot、CMA CGM 內部貨運系統 | [HappyRobot 供應商自報，未獨立重現](cases/735-cma-cgm-cargo-release-inquiries.md) | 工作｜貨運、放貨查詢、清關 |
| UC-736 | Jetson 用雙向簡訊確認貨運末段交付細節 | DispatchTrack DT Agent、SMS | [DispatchTrack 供應商自報，含 Jetson 估算，未獨立重現](cases/736-jetson-delivery-sms-work-orders.md) | 工作｜貨運、末段配送、簡訊交接 |
| UC-737 | Uber Freight 用代理驗收簽收憑證並觸發付款資格 | Uber Freight DocAI、Gemini、GPT | [Uber Freight 部署方自報，未獨立重現](cases/737-uber-freight-proof-of-delivery-audit.md) | 工作｜貨運、簽收憑證、付款稽核 |
| UC-738 | Travelers 用語音代理提交車損報案 | OpenAI Realtime API、Travelers 理賠系統 | [OpenAI 供應商自報，含 Travelers 具名說明，未獨立重現](cases/738-travelers-voice-auto-claim-intake.md) | 工作｜保險理賠、語音報案、車損、案件建檔 |
| UC-739 | Ascot 從經紀人郵件辨識新報案並建立理賠案件 | Bevaya FNOL AI Agent、Guidewire | [Bevaya 供應商自報，含 Ascot 具名主管引述，未獨立重現](cases/739-ascot-specialty-claims-inbox.md) | 工作｜保險理賠、專險、郵件分流、案件建檔 |
| UC-740 | Direct Pojišťovna 用代理核對擋風玻璃理賠文件 | Azure AI Foundry、Azure Document Intelligence | [Microsoft 供應商自報，含 Direct 具名團隊說明，未獨立重現](cases/740-direct-windshield-claim-document-validation.md) | 工作｜保險理賠、車險、文件核對、人工覆核 |
| UC-741 | Allianz 用 Nemo 整理停電食物損失理賠供人工核付 | Allianz Project Nemo | [Allianz 部署方自報，未獨立重現](cases/741-allianz-nemo-food-spoilage-claims.md) | 工作｜保險理賠、停電、氣象查核、人工核付 |
| UC-742 | Allianz Partners 用代理把醫療發票項目對到健康險給付 | Taktile Agents、Cases | [Taktile 供應商自報，含 Allianz Partners 具名主管引述，未獨立重現](cases/742-allianz-partners-health-claim-benefit-mapping.md) | 工作｜保險理賠、健康險、給付映射、例外審查 |
| UC-743 | DOMCURA 用 KIM 處理符合條件的理賠付款 | Microsoft Foundry、Azure Document Intelligence、Azure OpenAI | [Microsoft 供應商自報，含 DOMCURA 具名主管引述，未獨立重現](cases/743-domcura-kim-qualified-claim-payout.md) | 工作｜保險理賠、理賠付款、文件審閱、複雜案件交接 |
| UC-744 | Southeastern 用代理整理鐵路重大事件報告 | ServiceNow CSM、Now Assist | [UP3 導入方自報，未獨立重現](cases/744-southeastern-incident-report.md) | 工作｜公共交通、事件報告、客服紀錄、主管通報 |
| UC-745 | NJ TRANSIT 用語音代理查詢及取消無障礙接送 | Replicant Thinking Machine、Access Link | [Replicant 供應商自報，未獨立重現](cases/745-nj-transit-access-link-cancellations.md) | 工作｜公共交通、無障礙接送、語音客服、預約取消 |
| UC-746 | 台灣高鐵用數位客服受理遺失物報失 | 台灣高鐵數位客服 | [台灣高鐵部署方自報，未獨立重現](cases/746-thsrc-lost-property-intake.md) | 工作｜公共交通、台灣高鐵、遺失物、案件建檔 |
| UC-747 | EMT Madrid 用代理分類旅客工單並建議回覆 | IBM watsonx | [合作方報告與 EMT 部署方自報，未獨立重現](cases/747-emt-madrid-ticket-classification.md) | 工作｜公共交通、旅客工單、案件分類、人工覆核 |
| UC-748 | TransJakarta 用 TARA 分流公車營運回報 | TARA、BytePlus ModelArk、DeepSeek V3.2 | [BytePlus 供應商自報，未獨立重現](cases/748-transjakarta-field-report-routing.md) | 工作｜公共交通、事件分流、現場交接 |
| UC-749 | 德國鐵路用 KI-Dispo 模擬班次衝突並提示調度員 | Deutsche Bahn KI-Dispo | [Deutsche Bahn 部署方自報，未獨立重現](cases/749-deutsche-bahn-live-dispatch.md) | 工作｜公共交通、鐵路調度、班次衝突、人工決策 |
| UC-750 | Hernan 用代理串接榴槤冷鏈的收貨與交接 | Claude API、Lark | [Agmo 導入方報告，未獨立重現](cases/750-hernan-durian-cold-chain-handoffs.md) | 工作｜冷鏈、食品、收貨、跨團隊交接 |
| UC-751 | Kuehne+Nagel 用代理追蹤醫療冷鏈貨運狀態 | HappyRobot 語音與郵件代理 | [HappyRobot 供應商報告，未獨立重現](cases/751-kuehne-nagel-cold-chain-status.md) | 工作｜冷鏈、醫療物流、承運商追蹤、人工交接 |
| UC-752 | US Cold Storage 用代理安排冷藏貨運預約 | FourKites Alan | [FourKites 供應商報告，未獨立重現](cases/752-us-cold-storage-appointments.md) | 工作｜冷鏈、預約排程、零售交貨 |
| UC-757 | 講座錄音轉多版本資料包並人工核准交付 | Meta Muse／Google Drive | [作者報告 10 場、83 份 PDF；未獨立重現](cases/757-muse-lecture-recording-publishing-pipeline.md) | 學習｜教學、音訊轉寫、批次文件、人工審批 |
| UC-758 | Pella 跨工廠用 Maintenance Doctor 輔助設備維修 | AI Maintenance Doctor | [企業自報多廠部署與可用時間改善；未重現](cases/758-pella-maintenance-doctor.md) | 工作｜設備維修、製造、故障診斷 |
| UC-759 | Bosch Jaipur 以代理建議泵組返修 | Bosch 代理協調系統 | [導入方自報首次修復改善，年節省為估計；未重現](cases/759-bosch-jaipur-pump-rework.md) | 工作｜設備維修、製造、多代理、返修 |
| UC-760 | Kodiak 現場技師用代理查找與領訂零件 | IFS Loops／IFS Cloud | [供應商報告與早期估計；未重現](cases/760-kodiak-field-material-replenishment.md) | 工作｜設備維修、庫存管理、現場服務 |
| UC-761 | 轉寄服務告警後，以舊通知、文件與環境配置確認測試或正式 | ChatGPT dots／Dotmail；已授權 Gmail、GitHub | [具名作者單次操作與遮蔽回覆；未重現](cases/761-dotmail-separate-test-and-production-alerts.md) | 工作｜告警、郵件、唯讀 |
| UC-762 | 用 PR 與開發日誌選題，再錄變更前後與操作導覽 | ChatGPT dots／Codex Capture；GitHub、Notion | [具名作者單次自述；未核成片](cases/762-dots-select-prs-record-capture-demos.md) | 開發｜PR、錄影、變更紀錄、人工覆核 |
| UC-763 | 跨國家族檔案申請路線圖 | Meta Muse；公開檔案館 | [公開作者自述；未核實際申請](cases/763-muse-family-archive-request-map.md) | 生活｜家族史、檔案館、多語資料 |
| UC-764 | 手機提醒事項：前景與夜間排程比對 | Meta Muse；iPhone 提醒事項 | [公開作者失敗自述](cases/764-muse-mobile-reminders-foreground-background-check.md) | 生活｜排程、資料新鮮度 |
| UC-765 | 固定題組比較 AI 品牌點名與來源 | Meta Muse／Google AI 模式 | [作者報告與原始輸出指紋；未重現服務](cases/765-muse-google-brand-citation-audit.md) | 工作｜品牌、公開來源、對照測試 |
| UC-766 | 外部檢查遠端工作機，由代理通知連續失敗 | Meta Muse／獨立檢查程式 | [作者公開自述；未重現](cases/766-muse-independent-host-check-mobile-alert.md) | 開發｜健康檢查、手機通知、人工復原 |
| UC-767 | 分開驗收 Muse 車機啟動、手機聽寫與即時通話 | Meta Muse／CarPlay | [日文單組裝置實測自述；未重現](cases/767-muse-carplay-voice-capability-check.md) | 生活｜CarPlay、語音、功能驗收 |
| UC-768 | 固定題組測多輪質疑後是否無據改錯 | Meta Muse／ChatGPT | [日文作者測試報告；未重現](cases/768-muse-chatgpt-fact-pressure-evaluation.md) | 工作｜模型評估、驗收、事實核對 |
| UC-769 | 驗收正式文章頁的標題與段落 | Meta Muse／note | [作者報告一次故障；未重現](cases/769-muse-verify-rendered-article-after-publishing.md) | 創作｜文章、排版、人工確認 |
| UC-770 | 用地方活動規則定民宿房價並讀回 Hostex | Meta Muse／Hostex | [營運者自述；未重現](cases/770-muse-hostex-event-rates-readback.md) | 工作｜定價、營運、驗收 |
| UC-771 | Asana 結案後反查兩筆公開刊登 | ChatGPT dots／Asana | [使用者回報只完成一筆；未重現](cases/771-dots-asana-completion-public-listing-audit.md) | 工作｜工單、交付驗收、唯讀 |
| UC-772 | 每週把一份短讀物送到自己的 Kindle | Grok Bot／Gmail／Send to Kindle | [作者自述收件；未重現](cases/772-grok-bot-weekly-personal-kindle-short-book.md) | 生活｜閱讀、郵件、回饋 |
| UC-773 | 用 PR 留言分清預防建議與實際故障 | ChatGPT dots／GitHub PR | [具名作者問答自述；未重現](cases/773-dots-pr-comment-clarification-evidence.md) | 開發｜PR、跨代理、證據 |
| UC-774 | 初稿與編輯交接分成兩檔 | ChatGPT dots／Markdown | [作者自述；未重現](cases/774-dots-editorial-handoff-with-draft-metrics.md) | 創作｜編輯交接、驗收 |
| UC-775 | 用模擬預約分開驗對帳與客服 | Grok Bot | [作者示範；未重現](cases/775-grok-bot-sandbox-booking-state-audit.md) | 工作｜多代理、模擬驗收 |
| UC-776 | 用固定清單逐份驗收官方資料是否核讀 | ChatGPT dots／Meta Muse／Gemini Tasks | [作者自述；未重現](cases/776-cross-agent-primary-source-coverage.md) | 工作｜公共研究、來源驗收 |
| UC-777 | 定時寫入同一標記並獨立讀回；另辨同一對話交付與上游工具有無執行 | ChatGPT dots／ChatGPT 定時任務／Google Docs | [作者自述；未重現](cases/777-scheduled-tool-marker-readback.md) | 工作｜定時任務、讀回 |
| UC-778 | 逐一驗收 Gmail 多信箱的事件喚醒 | ChatGPT dots／Gmail | [作者自述；未重現](cases/778-dot-gmail-two-inboxes-trigger-isolation.md) | 工作｜事件觸發、驗收 |
| UC-779 | 用已知 Threads 貼文驗收 Muse 的社群搜尋範圍 | Meta Muse／Threads | [作者自述；未重現](cases/779-muse-threads-coverage-boundary.md) | 創作｜社群研究、覆蓋率 |
| UC-780 | 四個 Grok Bot 寫資料檔，收件者不再因每筆材料被喚醒 | Grok Bot／共用日檔 | [作者自述；未重現](cases/780-grok-bot-batch-briefing-materials.md) | 工作｜排程、用量、批次 |
| UC-781 | 有用的 Dot 警示，能不能核對到底是哪個任務讀到？ | ChatGPT dots／Gmail | [作者自述；未重現](cases/781-dots-background-alert-attribution.md) | 工作｜背景研究、來源歸因 |
| UC-782 | 帳票工具改版，先逐欄驗出哪裡變差 | ChatGPT dots | [作者自述；未重現](cases/782-dots-ocr-field-regression-gate.md) | 開發｜帳票辨識、欄位回歸、人工驗收 |
| UC-783 | 排程顯示成功，怎麼確定結果真的送到？ | Muse／Claude／ChatGPT Work／Grok | [作者自述；未重現](cases/783-agent-schedule-time-code-delivery-check.md) | 工作｜排程、通知驗收、跨工具比較 |
| UC-784 | 回翻自己的 Threads 主文，不把回覆混進篇數 | Muse／threads-cli | [作者自述；未重現](cases/784-muse-threads-author-archive-pagination.md) | 創作｜Threads、分頁、內容回顧 |
| UC-785 | 錄音進私人筆記前，用程式攔下工作與不確定內容 | Amazon Bee／Amazon Bedrock／Grok Bot／Obsidian | [作者自述附公開實作；未重現](cases/785-bee-transcript-policy-gate-obsidian.md) | 生活｜語音轉寫、隱私審查、資料分流、筆記整理 |
| UC-786 | 把外部品牌評論整理成每日 Slack 日報 | Grok Bot／Slack | [官方客戶案例；未重現](cases/786-engine-grok-brand-review-slack.md) | 工作｜品牌監測、資料覆蓋、Slack |
| UC-787 | 廣告資料每日入表，先驗資料再看儀表板 | Meta Muse／Google Sheets／Looker Studio | [作者自述；未重現](cases/787-muse-meta-ads-sheets-looker.md) | 工作｜廣告報表、資料對帳、排程 |
| UC-788 | 貨損案件跨多檔更新，先預覽，再一次寫入 | Grok Bot | [作者自述及合成範例；未重現](cases/788-grok-cargo-claims-transaction.md) | 工作｜文件對帳、人工核准、原樣復原 |
| UC-789 | 多份家計資料先轉成統一 CSV，由單一入口核對再做月結 | Grok Bot | [作者自述；未重現](cases/789-grok-household-close-csv.md) | 生活｜家計、CSV、單一寫入 |
| UC-790 | 跨代理存本人社群貼文：以平台與貼文 ID 去重，由另一工具讀回 | Grok／Meta Muse／ChatGPT | [作者自述；未重現](cases/790-social-archive-platform-post-id.md) | 生活｜社群歸檔、Notion、讀回驗收 |
| UC-791 | 同題比較兩個代理，分開驗收差異、建置與裝置行為 | ChatGPT dots／Meta Muse／GitHub | [作者比較；未獨立重現](cases/791-dot-muse-same-task-acceptance.md) | 開發｜Android、差異審查、驗收 |
| UC-792 | Muse 試作 Twitch 聊天覆蓋：分開驗收聊天與播放器 | Meta Muse／Twitch | [作者自述；未重現](cases/792-muse-twitch-chat-video-split-acceptance.md) | 開發｜驗收、失敗復盤 |
| UC-793 | Muse 整理製造詢價：先確認有讀到改量回信，再擬回覆 | Meta Muse／Gmail | [作者公開合成試驗附輸入和核對表；未重現](cases/793-muse-rfq-revision-thread-coverage.md) | 工作｜詢價、郵件、覆蓋驗收 |
| UC-794 | 車隊登錄先列例外，再由人簽核 | Meta Muse／Excel／Google Sheets | [日文作者工作流程自述；未獨立重現](cases/794-muse-fleet-entry-exceptions.md) | 工作｜運輸營運、試算表、人工簽核 |

<a id="supplement-list"></a>

## 驗證與模板補充（3，不列新增成功案例）

| 編號 | 補充 | 狀態 | 情境／標籤 |
| --- | --- | --- | --- |
| UC-008 | [晨報覆蓋與排程驗收](evidence/008-morning-brief-validation.md) | 作者實測限制補充；不能承諾完整或準時 | 工作｜每日、晨報、收件匣、排程 |
| UC-009 | [背景移轉模板與作者實際索引](evidence/009-background-transfer-template.md) | 新增B級作者實作；尚待分類核對，未加 1,000 案目標的計數 | 開發｜跨助手移轉、模板 |
| UC-013 | [登入狀態診斷與失敗報告驗收](evidence/013-authentication-diagnosis.md) | 作者失敗復盤；根因未確認修復 | 開發｜登入、故障診斷 |

<a id="pending-sources"></a>

## 待查來源（2，另 P-002、P-004 已處理）

[查看來源與缺漏](sources/pending.md)：Muse 十用法影片、生成／CUA 驗收迭代；電信降費（P-002）原帖已讀並併入 UC-028；招標機會篩選線索（P-004）已併入 UC-101／UC-102。這些不計入成功案例；未查證的轉述不補寫成操作步驟。

## 使用方式

1. 先讀來源報告及限制，再決定是否適合自己的情境。
2. 提示詞均為整理者原創設計、未實跑；以小範圍、只讀驗收開始。
3. 研究內容不構成登入、傳送資料、發信、付款、改設定或部署的授權。
4. 同一目標的新作者或工具版本併入既有頁，保留原始連結及日期，不重複計數。

本頁只列條目；全文搜尋、情境與門檻篩選在[案例探索首頁](index.html)。

[本次論壇探索範圍與缺漏](sources/forum-research-2026-10-13.md)

[官方發布與早期教學覆蓋盤點](sources/launch-coverage-2026-10-13.md)

<a id="research-log"></a>

## 歷次研究批次紀錄（歷史）

以下是各次研究留下的原始紀錄，保留當時的筆數與計數口徑；這些數字是當時的快照，不是目前全書總數，也不代表重新驗證。要看案例請用上方的「直接看案例列表」。

本區分兩段：前半是 2026-10-22 至 10-17 的逐批段落（新到舊），後半是 2026-10-23 起的批次標題（舊到新）；最新一筆在最後。

2026-10-22 20:50批次：X（英、中、日；Grok Bot／Muse／dots各一輪＋流程關鍵詞一輪）＋Hacker News（Algolia，窗口內無目標產品實作）、note／Qiita／Zenn（API，多為Claude Duet比較文）、V2EX（sov2ex，窗口內無新帖）、GitHub新倉庫搜尋集中核對。新增UC-459以德語和Bot對話的作者讓X Bot做自己的成效儀表板：帳號變動在圖上標記、「觀看÷前一天追蹤者」校正指標，分析數據每週五手動匯出CSV（B）、UC-460英文作者在家自學，Bot用她的教材編單元後做一頁總表，列課數、來源與上課前待查證事實（B，附圖為插畫風）、UC-461英文作者讓Bot在WooCommerce測試站用測試卡下單並錄影，剪成遮掉個資的示範影片（B，附Bot回覆截圖）；332併入簡中作者六Bot分工X運營流水線、額度三天用完改用Muse頂替、Mac腳本離線導致同一則重複發出，082併入英文作者增重用飲食教練Bot（缺參數先追問、存每日預算、依術後狀況改護心原則），均不另計。皆未重現。承接367，嚴格合格370／1000，尚差630；主要頁420。[逐組判斷與實閱範圍](sources/research-2026-10-22-2050-pr80.md)。

2026-10-22 17:45批次：X（英、中、日、韓；Grok Bot流程關鍵詞、Muse／dots各一輪）＋Hacker News（Algolia，Claude Duet討論串）、note（公開API）、Qiita與Zenn（API，窗口內無新實作文）集中核對，並接手14:40／11:45批次排隊的三條線索。新增UC-457日文作者かし子讓dots連續約30小時蓋可走動的3D霓虹巷弄：每次先讀同一頁規則、一棟＝3小時、定時點檢與交接備忘、截圖交另一個AI檢查、只在付費／公開／刪除時問人（B，附公開成品）、UC-458簡中作者@mspd4100把Grok Bot每天的X讀取額度拿來建自有貼文庫（一週3萬多則），替帳號分角色、算話題熱度並做成頁面看板（B，3張截圖）；001併入@EndicottInvests讓Muse比多個機場的機票＋Uber總成本並配合送狗時間，049併入HN使用者Muse把金鑰外洩通知埋在50封例行信底下的反例，076併入@Texas_Twins_Dad拒接來電登記確認信由Bot專屬信箱代點，401併入HN使用者讓Muse在雲端電腦架選菜網頁收家人回饋，均不另計。皆未重現。承接367，嚴格合格369／1000，尚差631；主要頁419。[逐組判斷與實閱範圍](sources/research-2026-10-22-1745.md)。

2026-10-24 16:20台灣時間批次：13組候選，新增合格0、合併補充1（UC276先驗發送者再派工，未證隔離及修後成功率）。既有3、不足5、排除4；三類累計未知／未重驗，2000口徑待確認。[來源與範圍](sources/research-2026-10-24-1620.md)。

2026-10-24 15:40台灣時間批次：12組候選，新增合格0、合併補充1（UC061規則存在不等於具名受理）。既有1、不足7、排除3；三類累計未知／未重驗，2000口徑待確認。[來源與範圍](sources/research-2026-10-24-1540.md)。

2026-10-24 15:00台灣時間批次：14組候選，新增合格0、合併補充1（UC054 Muse動畫短片首尾關鍵格、物理動作與音軌驗收）。既有4、不足6、排除3；三類累計未知／未重驗，2000口徑待確認。[來源與範圍](sources/research-2026-10-24-1500.md)。

2026-10-24 13:20台灣時間：13組候選，新增合格0、合併1（013密碼登入／passkey本人操作／未測業務分層及1Password資格限制）。既有6、不足3、排除3；全庫三類累計未核，2000口徑待確認。[來源與範圍](sources/research-2026-10-24-1320.md)。

2026-10-24 12:30台灣時間批次：12組候選，新增合格0、合併補充1。UC344補listener誤把daemon錯誤當郵件而空喚醒的反例；exec仍是提案，不當已修復。既有2、證據或相關全文去重不足7、排除2；三類累計未核。[來源與範圍](sources/research-2026-10-24-1230.md)。

2026-10-24 10:20台灣時間批次：12組候選，新增合格0、合併補充1。UC013補AWS MCP恢復但未採建議修正的反證，原因仍未知；既有3、證據或相關全文去重不足5、排除3。三類累計未知／未重驗。[來源與範圍](sources/research-2026-10-24-1020.md)。

2026-10-24 09:10台灣時間批次：12組候選，新增合格0、合併補充1。UC379補「對話ID送達不等於正文可讀」及缺必要輸入仍開工的反例；精確既有1、排除3、證據或全文去重不足7。三類累計未知／未重驗。[來源與範圍](sources/research-2026-10-24-0910.md)。

2026-10-24 09:00台灣時間批次：X＋Zenn／note／Hacker News共11組候選，新增3（UC446業配品牌開發追蹤表、UC447時差教練〔待驗證〕、UC448限縮權限的Cloudflare存取名單Bot）、合併1（UC281併入PM Bot開issue→程式代理開PR→聊天核准合併的精簡變體）。其餘既有或證據不足；三類累計未重驗。[來源與範圍](sources/research-2026-10-24-0900.md)。

2026-10-24 08:40台灣時間批次：12組候選、新增合格0、合併補充2。UC071補外部記憶分階段失敗與冪等檢查；UC072補新會話驗證與通話逐題驗收。精確既有2、未達進階門檻2、證據或全文去重不足6；三類累計未知／未重驗。[來源與範圍](sources/research-2026-10-24-0840.md)。

2026-10-24 07:10台灣時間批次：15組候選，新增合格0；UC369補作者撤回推測、追出持久設定並報告復原，UC037補預售配件排除與正文矛盾。3組精確既有、10組證據或全文去重不足；三類累計未知／未重驗。[來源與範圍](sources/research-2026-10-24-0710.md)。

2026-10-24 06:40台灣時間批次：12組候選，新增合格0；UC001補電影偏好推測與付款接手失敗、UC055補CSV研究佇列回存版本。3組既有／重疊、5組證據或全文去重不足、2組排除；三類累計未知／未重驗。[來源與範圍](sources/research-2026-10-24-0640.md)。

2026-10-24 06:10台灣時間批次：11組候選，新增合格0；UC023補替換要求與網站局部漏改對照、UC073補驗證失敗停止發布、UC293補引文可開不等於主張查證。2組既有或重疊、6組證據或全文去重未完，三類累計未知／未重驗。[來源與範圍](sources/research-2026-10-24-0610.md)。

2026-10-24 05:40台灣時間批次：17組候選，新增合格0；UC071補首次六筆交接匯入的作者自述，UC237補胚料核准後的成形模塊版本交接。4組既有、11組證據或相關全文去重未完，均不另加數；三類累計未知／未重驗。[來源與範圍](sources/research-2026-10-24-0540.md)。

2026-10-24 02:50台灣時間批次：8組候選，新增合格0、UC006補1組15社團只發4卻回報全成的作者失敗自述；2組既有、4組證據或全文去重不足、1組宣傳排除。三類累計未知／未重驗。[來源與範圍](sources/research-2026-10-24-0250.md)。

2026-10-23 23:30台灣時間批次：12組候選，新增合格0；UC056補聯盟影片發布、申請核准與收入分層，UC020補模板文件增頁後的目次／頁碼／輸出同步。6組證據或全文去重不足、4組排除；三類累計未知／未重驗。[來源與範圍](sources/research-2026-10-23-2330.md)。

2026-10-23 22:50台灣時間批次：7組候選，新增合格0；2組作者版本合併UC143，補「官方收件／等支票不等於入帳」與驗證卡關。另5組證據或全文去重不足，不入庫計數；三類累計未知／未重驗。[來源與範圍](sources/research-2026-10-23-2250.md)。

2026-10-23 17:10台灣時間批次：11組候選，新增合格0、UC041補充1組Muse跨代理晨報發現未升級同步故障的作者自述；1組既有、7組證據或去重不足、2組排除。未驗安全詞與修後狀態，不加數；三類累計未重驗。[來源與範圍](sources/research-2026-10-23-1710.md)。

2026-10-23 15:10台灣時間批次：15組候選，新增合格0、合併補充2（379同一原對話讀取路徑對照、368結構與視覺驗收分離），2組已收錄、11組證據或全文去重不足。三類累計未重驗，補充不加數。[來源與範圍](sources/research-2026-10-23-1510.md)。

2026-10-23 10:40台灣時間批次：16組候選，新增合格0、UC030合併1組日文實作，補標準答案／AI解析分離與跨裝置錯題紀錄驗收；7組已收錄、8組證據或全文去重不足。三類累計未重驗，不以網站條目數替代2000目標。[來源與範圍](sources/research-2026-10-23-1040.md)。

2026-10-23 10:10台灣時間批次：16組候選審查，新增合格0、UC208補1組分享模板漏帶技能的作者故障陳述；7組已有、8組證據或去重不足。未重驗全庫累計，不沿用歷史數當現況。[來源與範圍](sources/research-2026-10-23-1010.md)。

2026-10-22 14:40批次：X（英、中、日、韓；Grok Bot流程關鍵詞、Muse／dots各一輪）＋Hacker News（Algolia）、官方說明（Muse通話、x.ai Bot模板頁）集中核對。新增UC-422英文作者@DBurkland讓Bot每班起飛前一小時依航線抓SIGMET／AIRMET／PIREP與Turbli，寄分段亂流表與地圖、飛行中可再問（B，附真實報告截圖與公開模板）、UC-423英文作者@Anniliese_ETH五角色交易小組：各角色只寫自己的檔案交接、只有執行Bot能下單、風控上限寫死、每晚分角色檢討，並記下停損過近被掃的教訓（B，非投資建議）、UC-424英文作者@YifeiZhou讓Bot讀網頁原始碼拆解喜歡的橫幅構成與寓意，Bot提醒館藏畫作商用授權後改用NASA公有領域影像重做（B，附成品圖）、UC-425英文作者@SravanVadige讓Muse清點取消行程後閒置的航空抵用金、部分退款與忘了買過的保險並代申請理賠（B，單則自述）；072併入@kylemissionai讓Muse代打停車退款電話、第一通資料不足失敗後問本人再打成功，391併入@emilyntech用官方頁面功能做16個Bot總覽、抓到重複Bot、每Bot用量拿不到，均不另計。皆未重現。承接363，嚴格合格367／1000，尚差633；主要頁417。[逐組判斷與實閱範圍](sources/research-2026-10-22-1443.md)。

2026-10-22 11:45批次：X（英、中、日；Grok Bot／Muse／dots各一輪＋流程關鍵詞一輪）＋Hacker News（Algolia）、note（公開API）、Qiita與Zenn（API，窗口內無新相關文）、V2EX（sov2ex）、GitHub倉庫搜尋、官方說明頁集中核對。新增UC-418日文作者讓「記錄係」Bot每晚21:30用6欄格式向全隊收當天的事、23:00寫成一日一頁Obsidian筆記且不覆蓋，Mac離線時補寫、可回答「9月做了什麼」（B）、UC-419 HN英文使用者讓Muse每週進餐盒網站依飲食偏好挑下週候選、避免被派預設菜（B，單則留言）、UC-420英文作者用Grok Bot官方新「頁面」功能把每天追的公開數字做成每天早上更新的儀表板並另存公開快照（官方功能＋B）、UC-421英文作者把幕僚長Bot每天的靜態狀態頁改成私人即時看板，待決卡片上按核准／修改／催負責人經webhook回傳（B，截圖）；348併入同一HN作者以Muse每天搜Craigslist／FB Marketplace租屋、只在符合時通知，332併入簡中作者X運營助手每個高頻routine配錯開的「兜底檢查」並把用量從每天20%+壓到約13%，均不另計。皆未重現。承接359，嚴格合格363／1000，尚差637；主要頁413。[逐組判斷與實閱範圍](sources/research-2026-10-22-1145.md)。

2026-10-22 08:46批次：X（英、中、日、韓；Muse／dots一輪）＋note（公開API）、dev.to（公開API）、GitHub模板倉庫、Hacker News（Algolia，本輪請求失敗）集中核對，並接手17:45批次待比對的dev.to線索。新增UC-416日文作者讓LinkedIn專責Bot每天記追蹤者與人脈數、抓不到寫「未取得＋原因」，並把29篇貼文依曝光排名（B）、UC-417英文作者報名通知撞免費寄信上限靜默停發，Bot比對報名數找出缺口並從網站資料庫補回（B，單則自述）；046併入@Scobleizer每小時讀X列表產出新聞文件頁、@JiapeiYang21427 xshelf每天把書籤整理成可搜尋公開網站（附模板），071併入英文作者多Bot共用Obsidian vault（各Bot資料夾、只追加紀錄、共用收件匣）與日文作者dots讀Grok Bot的Notion日報發現行事曆未改先問本人，035併入英文作者Grok Bot每4小時打分、只投高分並以回執為準，均不另計。皆未重現。承接357，嚴格合格359／1000，尚差641；主要頁409。[逐組判斷與實閱範圍](sources/research-2026-10-22-0846.md)。

2026-10-21 20:50批次：X（英、中、日、韓；Muse／dots一輪）＋部落格與note（API）、Velog、PTT／Mobile01／Dcard（搜尋）、官方說明與社群論壇（搜尋）集中核對。新增UC-411日文作者用iPhone捷徑先送現在地址給Bot再接語音、CarPlay上以Siri呼叫成功，另讓Bot經Home Assistant要一次最新位置並記下往返位置更新表（B）、UC-412日文作者把Podcast逐字稿交給dots，由它找縮圖、編成note文章發布並發宣傳貼文（B，公開產出可讀）、UC-413英文作者讓Bot登入UniFi每晚定時斷掉電視網路、傳一句話臨時延長（B，單則自述）、UC-414日文作者活動點數發放：報名者寄信到Bot＋別名信箱，比對名單每人只回一次（待定，不計數）、UC-415 Bot自寫的24小時零預算推廣網頁遊戲紀錄與公開記分板（待定，不計數）；067併入英文作者每晚把多Bot共用電腦加密備份到Mac mini SSD並抽回比對1,696／1,696檔，不另計。皆未重現。承接354，嚴格合格357／1000，尚差643；主要頁407。[逐組判斷與實閱範圍](sources/research-2026-10-21-2050.md)。

2026-10-21 17:45批次：X（英、中、日、韓；Muse／dots一輪）＋Substack／Medium類長文與dev.to（公開API）、Naver部落格（搜尋）、YouTube與Product Hunt（搜尋）、note（API）集中核對。新增UC-408英文作者每天站會前30分鐘由Bot讀行事曆、Notion、Slack、Linear交一頁會前準備（待定，只有提示詞卡，不計數）、UC-409英文作者Substack短文三流程：每日提示＋語音回答保留原話整理、每週拆解熱門短文結構、批次起草核准後排程（B）、UC-410波蘭文作者建Bot團隊第一天範圍失控後的煞車：盤點、7份規則檔、把握度<90%就停下提問、凍結14天（B）；049併入日文作者只讀晨報連跑一週（起點用上次實際送出時刻、誤判驗證信、報過的期限消失），066併入英文作者郵件Bot寫一次分類腳本只讀摘要，048併入英文作者每週優惠清單看到收據就移出已買品項，均不另計。皆未重現。承接352，嚴格合格354／1000，尚差646；主要頁402。[逐組判斷與實閱範圍](sources/research-2026-10-21-1745.md)。

2026-10-21 14:40批次：X（英、中、日、韓）＋note／Zenn／Qiita（API）、Hacker News（Algolia）、V2EX（sov2ex）、Reddit（搜尋）、官方模板頁集中核對。新增UC-405日文作者把自己的6分鐘影片交Grok Bot剪成直式短片，只准剪不准生成、每輪附雜湊與規格、本人逐秒看片修正（B）、UC-406日文作者的Bot團隊做M5Stack用量表，VPS有人問才查並快取、Tunnel＋標頭密語、登入資訊不進裝置（B；取數走非官方介面）、UC-407英文作者只讀資安看守模板，盤點自身資產後比對漏洞／憑證／外洩並分級示警（待定，不計數）；028併入英文作者讀PDF帳單、本人登入後Bot在線上客服代談並先確認新總額，067併入日文作者讓dots定期把設定匯出到私有倉庫再重建，351併入日文作者在自家Mac輪用兩個Claude Code帳號與Codex並把用量寫進Bot標籤，均不另計。皆未重現。承接350，嚴格合格352／1000，尚差648；主要頁399。[逐組判斷與實閱範圍](sources/research-2026-10-21-1440.md)。

2026-10-21 11:47批次：X（英、中、日、韓）＋GitHub模板／配方倉庫、V2EX、知乎（搜尋）、note／Zenn、Velog、HN、PTT／Dcard（搜尋）集中核對。新增UC-402韓文作者讓Bot只用最小權限SSH帳號經Tailscale連回家用伺服器、每天報告車況並把建置對話整理成文件（B）、UC-403中文作者的公開精選清單由Grok Bot每天找料、本機Claude Code依收錄門檻核實並逐輪公開回執（B，公開倉庫紀錄）、UC-404日文作者追星Bot早晚兩段摘要與日曆去重（待驗，不計數）；351併入英文作者外部CLI以webhook回報與每日routine稽核、066併入中文教學站routine指令「何時停＋上限」自檢腳本，均不另計。皆未重現。承接348，嚴格合格350／1000，尚差650；主要頁396。[逐組判斷與實閱範圍](sources/research-2026-10-21-1147.md)。

2026-10-21 08:43批次：X（英文為主，另掃日、中、韓文）＋官方News、GitHub、Hacker News、dev.to、Qiita候選集中核對。新增UC-398官方客服團隊用兩個Bot隊友偵測工單尖峰、事後依工程師核准批次回覆（官方自述）、UC-399開源作者把ESP32小螢幕分享給朋友的Bot並以額度限次、簽章收據對帳（B，附公開驗收紀錄）、UC-400創作者六支只讀X分析Bot與按量API成本預估對帳（B）、UC-401每週家人菜單問卷依行事曆排菜與採買清單（B）；015併入每天看官方更新紀錄並轉成個人化建議、未經同意不設定，不另計。皆未重現。承接344，嚴格合格348／1000，尚差652；主要頁393。[逐組判斷與實閱範圍](sources/research-2026-10-21-0843.md)。

2026-10-20 22:30批次：32組來源／問題候選集中核對，新增UC-397規格與倉庫脈絡轉工程待辦結構，B級作者自述，無公開看板、未獨立重現。21組既有流程中12組來源實際補9頁，另10組不納入。預測凍結不當準確度、模型格式失敗不當算術錯誤。嚴格合格344／1000，尚差656；主要頁389。[逐組判斷與實閱範圍](sources/research-2026-10-20-2230.md)。

2026-10-20 21:30批次：41組來源／問題候選集中審核，新增UC-395舊音樂專案缺失的已授權素材恢復、UC-396 Page留言保存與代理自動受理分層驗收，均為B級作者具體實作／失敗回報，未獨立重現。27組既有流程中實際補005、049、368，12組證據不足不計。承接341，嚴格合格343／1000，尚差657；主要頁388。[逐組來源、淘汰及查閱界線](sources/research-2026-10-20-2130.md)。

2026-10-20 21:00批次：三路公開研究共審核26組來源候選，新增UC-392統計模型同規格對照與多起點驗收、UC-393同一提案的外部材料與會後筆記對帳、UC-394跨套件Wasm移植及雙向RPC驗收，均為B級作者實作與公開產物，未獨立重現。227、077、389補充既有流程不加數；其餘去重及證據不足逐項保留。承接協作者338，嚴格合格341／1000，尚差659，主要頁386。[來源、淘汰與驗證範圍](sources/research-2026-10-20-2100.md)。

2026-10-20 20:40批次：新增UC-390中文作者讓Linear每天開一張「核對新開源模型」循環工單，Grok Bot開發群（Lead／Dev／QA／Ops）依倉庫規範查官方設定檔、由Cursor Cloud Agent開PR，沒有新模型就只刷新時間戳並列出「看過但不收」的理由（V2EX＋公開逐日PR，納入B）、UC-391英文作者請幕僚長Bot交建置Bot、再交Cloudflare Bot，約25分鐘上線只限本人的51個Bot總覽並每天重建，推送前腳本掃描金額、密鑰、電郵與健康用語（X＋公開規格與截圖倉庫，納入B）；381併入中文作者用Grok Bot團隊自建新聞閱讀器、簡報經API推入，067併入日文作者隊長Bot彙整全隊職責成復原手冊並每月更新，089併入PCMag作者讓dots／Muse／Spark同題清理行銷信（只有dots跟著退訂連結走），076併入Sawyer Merritt政治垃圾訊息模板與使用者每天8點複查回報，均不另計。皆未重現。嚴格合格336→338／1000，尚差662；主要頁383。[原文、去重與覆蓋](sources/research-2026-10-20-2040.md)。

2026-10-20 20:00批次：新增UC-389已成功任務在接續後失去工具的回歸驗收，保留暫時成功後復發反例，B級作者實作自述；嚴格合格336／1000，尚差664。未獨立重現。[研究範圍](sources/research-2026-10-20-2000.md)。

2026-10-20 19:00批次：新增UC-388贊助貼文到齡後跨後台建立可追溯成效包，B級作者實作自述；原報表未公開、未重現。承接協作者334，嚴格合格335／1000，尚差665。舊批次數字保留為歷史。[研究範圍](sources/research-2026-10-20-1900.md)。

2026-10-20 18:00批次：UC-365加入Grok Bot同名試算表替換反例，按原位更新與同一識別驗收流程合併，不加新案；嚴格合格332不變。[來源、去重與範圍](sources/research-2026-10-20-1800.md)。

2026-10-20 17:40批次：新增385英文作者一人經營謎題書副業，Grok Bot寫題目產生器並以獨立SAT解題器逐題證明唯一解與難度、交手機上架清單，15本做好6本上架0訂單（Substack長文＋公開書籍倉庫與驗證報告，納入B）、386同作者約5美元交易程式一夜虧損，Bot唯讀讀日誌把損益拆四桶、抓出繞過帳本的市價單並寫附驗收條件與小額上線門檻的修正規格（長文＋公開規格檔，納入B）、387同作者每小時偵察銀行開戶獎金與有償研究，只報新變化、每條標可信度、偵察與規劃分開、本人才開戶（長文無產物，待定不計）；017併入繁中作者把n8n客戶開發流程搬到多Bot分工並實際寄出14封，034併入日文作者每天9點以雲端瀏覽器比對信用卡明細，均不另計。皆未重現。嚴格合格332→334／1000，尚差666；主要頁379。[原文、去重與覆蓋](sources/research-2026-10-20-1740.md)。

2026-10-20 17:00批次：新增384付費文章修訂後的免費／付費界線與正文讀回，只有AI第一人稱敘述，列待驗、不計數；嚴格合格332不變。[來源與範圍](sources/research-2026-10-20-1700.md)。

2026-10-20 16:00批次：新增383外部QA觀察員把CI權限失敗整理成可追溯問題單，修復PR及角色規範可核；承接協作者331，嚴格合格332／1000。[來源、去重與缺口](sources/research-2026-10-20-1600.md)。

2026-10-20 14:44批次（開PR時原編379–381，因15:00批次先合併UC-379而改編為380–382；於15:00批次之後合併）：新增380替非營利客戶管網站的Bot把收信換成內建信箱後，回信一週卡在草稿與核准框、Bot還在待核准時回報已寄出，最後退回AgentMail並以來回測試信驗收（英文，長文＋自製摘要圖，納入B）、381 dots每日AI新聞簡報三版迭代到可回看、可對單則提問的新聞頁，提示詞寫明驗證後才換新期、失敗保留上一期（英文，串文＋公開三段提示詞，影片未播放，納入B）、382一人經營付費note週報與Discord，Bot團隊每天研究、編寫、法務初審，公開／收費／發文只等本人核准，並修正「是否已核准」不一致與群組叫醒所有Bot的用量問題（日文，note長文＋體制圖，納入B）；054併入單一角色參考圖生成15景與Blender雲端算圖1,420格兩支MV，002併入中文作者全程用手機依產品倉庫做宣傳片並存成Skill，076併入Bot不用第三方技能、以專屬信箱自行處理仲介站退出，均不另計。皆未重現。另把376–378三列移回主表、補上15:00批次379的索引列，表格保持連續。[原文、去重與覆蓋](sources/research-2026-10-20-1444.md)。

2026-10-20 15:00批次：新增379既有專案委派前解析失敗，分開連接、專案存取與任務建立；嚴格合格328。[來源、去重與範圍](sources/research-2026-10-20-1500.md)。

2026-10-20 14:00批次：新增378日文相機架標準介面重用，保留從零建模失敗與尚未列印界線；嚴格合格327。[來源、去重與範圍](sources/research-2026-10-20-1400.md)。

2026-10-20 13:00批次：承接協作者325，新增376跨平台音訊測試失敗邊界，合格326；377行曆工時到FreshBooks待定不計。[來源與限制](sources/research-2026-10-20-1300.md)。

2026-10-20 11:48批次（原編371–374，因UC-371已被12:00批次使用改編為372–375）：新增372新事務機掃描到資料夾SMB認證排障並實掃驗證（英文，單則文字，待定）、373同晚讓Grok Bot與dots查選民登記並申請郵寄選票、Amazon回購，記錄驗證碼接手與誰停在送出前（英文，單則長文，待定）、374續約合約由Bot取雲端硬碟簽名圖貼上並存回信草稿（繁中，附截圖，納入B）、375工作坊備課讓Bot在雲端瀏覽器以學員身分跑網頁版Copilot練習指令（繁中，附截圖，納入B）；359併入繁中作者追蹤名單CSV三分類、確認後每3小時代退追40個（726→362），096併入V2EX銷售半夜來信、Bot以只讀權限跨程式碼／資料庫／日誌／工單先初判，均不另計。皆未重現。[原文、去重與覆蓋](sources/research-2026-10-20-1148.md)。

2026-10-20 12:00批次：新增371 Library搜尋命中與內容授權拒絕分層排障；362補日文dots多專案回報缺失／重工，不另計。[來源、去重與缺口](sources/research-2026-10-20-1200.md)。

2026-10-20 11:00批次：新增370電子報逐期音訊、受理與產物狀態分開及缺件補製；005補日文多Bot圖表依賴排障，不另計。[來源、去重與缺口](sources/research-2026-10-20-1100.md)。

2026-10-20 10:00批次：新增369既有任務跨閱讀入口對照；110補V2EX中文網頁遊戲公開專案、076補Reddit隱私模板建立失敗，兩者不另計。[來源、去重與缺口](sources/research-2026-10-20-1000.md)。

2026-10-20 08:48批次（09:30合併）：新增366請Grok Bot把OpenRGB的顯示卡燈效協定移植成Armoury Crate外掛、先唯讀探測再寫入（英文，公開原碼＋Bot回報截圖，納入B）、367清奈高等法院律師每天由Bot送晨報、晚間比對庭期表、白天盯叫號看板並整理逐案開庭資料夾（英文，單則文字，待定）、368 dots在雲端量產建築到街區的3D素材、交Claude在桌機實作進Unreal Engine，另附3,000個低多邊形物件卡在配置規格的實驗（日文，影片未播放，納入B）；286併入在Bot雲端電腦登入個人微信每天搶醫院專家號而被判違規的失敗（V2EX中文），056併入Zenn「あうとき」Bot依四條規則獨自營運網站並公開上線初期錯誤，066併入每週看用量、合併早晨排程後自動化只占5%，均不另計。皆未重現。[原文、去重與覆蓋](sources/research-2026-10-20-0848.md)。

2026-10-20 09:00批次：新增365排程原位修訂失敗與不變欄位回讀驗收；030補每週課程錄影／教材轉Anki版本不另計。原作者自述均未重現。[查閱範圍、去重與缺口](sources/research-2026-10-20-0900.md)。

2026-10-20 08:00批次：新增363語音事件與心率時間序列對齊、364人工決策接力與外部狀態看板驗收，皆為日文原作者實作自述，保留失敗與未驗項目；239併入Beeper連接前歷史未回填的缺口，不另計。[查閱範圍、去重與缺口](sources/research-2026-10-20-0800.md)。

2026-10-20 07:00批次：新增360住宅圖面／配色到分階段油漆用量及待審購物車、361多帳戶路由的合成歧義拒絕測試、362 Muse代理建立與最終交付對帳；分別為作者實作自述、固定版本合成測試、原作者一次性實驗，皆未獨立重現。087加入文字正常而即時通話卡住反例，255補日文記憶差分整理，234／225補dots請款附件換版及分錄不等於交易，均不另計。[查閱範圍、去重與缺口](sources/research-2026-10-20-0700.md)。

2026-10-17 23:44台灣時間起，目標提高為1,000案。14:45協作者曾列296；16:00去重將322／324保留為既有流程版本，323／325原文未重新取得、維持前批自述但不併入核定數；315／326仍待定。下方歷史批次保留當時口徑，不回改舊報告。

2026-10-19 20:40批次（21:50覆核）：新增357每天早上6點由Bot印出一頁加密貨幣晨報、逐則標「已確認／僅報導」並點名被翻炒的舊聞（英文，附當日晨報全頁截圖，納入B）、358 dots先把YouTube訂閱頻道整理成試算表學口味、每天傍晚挑10支放進非公開播放清單（日文，附清單截圖，納入B）、359 Grok Bot依自訂條件篩粉絲回關與關注名單取關、作者逐一回饋理由（中文，文字自述無截圖，列待定）；082併入單一教練Bot每天5點喚醒、平日催交訓練截圖、週日量體重的版本，178併入掃描PDF轉可重排EPUB並附「改了什麼／還拿不準」校對紀錄的成功自述，067併入雲端電腦自行回到數週前快照、外部備份同時失效的二手轉述（待驗證），均不另計。皆未重現；嚴格數更新為312，尚差688。[原文、去重與覆蓋](sources/research-2026-10-19-2040.md)。

2026-10-19 17:40批次：新增353雲端Grok Bot與本機代理只經私有Git任務檔雙向交接、雲端不對本機下命令（中文作者＋公開參考實作，作者自列公開版未完成端到端驗證）、354每天從X書籤挑一則做成互動網頁demo、瀏覽器檢查後上線（英文，作品集21個demo）、355只負責督促X原創發文的教練Bot每日盤點與兩週數據（英文，附截圖）、356付費Substack文章用非官方瀏覽器側欄送給研究Bot摘要並對照持股（中文，附截圖）；351併入同作者grokbot-local-agent（工作編號、webhook叫醒、漏通知補報），314併入常駐程式只在Bot呼叫工具時在線、Bot卻回報正常的失敗，均不另計。皆作者自述、未重現；嚴格數維持299，待下次逐案覆核。[原文、去重與覆蓋](sources/research-2026-10-19-1740.md)。

2026-10-19 14:40批次：新增351 Grok Bot只負責調度、重活交給雲端電腦上的OpenCode免費模型，做不好再降級到Pi Agent＋DeepSeek（中文四則串）、352每天讓Bot讀flomo筆記並輪換洞察角度推送一則回顧（中文，附單日截圖）；066併入匯出用量CSV請主Bot分析（附分析截圖）與日文10個角色Bot的排程／通知精簡規則，037併入Muse找到義大利網站特價、計入運費與美國進口稅仍較便宜的跨境版本，054併入中文饒舌講解影片五步提示（Suno配樂、VPN連線排障），076併入CNET記者讓Muse處理回收門號、電信客服機器人與仲介站表單皆被擋的失敗實測，均不另計。皆作者自述、未重現；嚴格數維持299，待下次逐案覆核。[原文、去重與覆蓋](sources/research-2026-10-19-1440.md)。

2026-10-19 11:46批次：新增346出遠門前讓Bot把特斯拉設成出發時剛好充滿、出發後自動還原（公開技能全文）、347每天只讀孩子YouTube頻道公開留言挑出可疑內容（公開模板）、348買房物件分兩關過濾並經Slack交房仲調揭露文件（單則文字）、349 dots詢問信→Notion受理表→行事曆候選日→Gmail草稿、350主管平日晨報依資料分級拆給dots與Grok Bot（含失敗紀錄）；286併入上輪待處理的Hetzner雲主機售完後每30分鐘查貨並自動購買，不另計。五頁皆作者自述、未重現；嚴格數維持299，待下次逐案覆核。[原文、去重與覆蓋](sources/research-2026-10-19-1146.md)。

2026-10-19 08:41批次：新增342每天6:30替兩個孩子各印一張著色頁、343國外拋錨語言不通改由Bot找保險救援表單代填（單則文字，待定）、344程式代理工作階段結束／卡住時以webhook叫醒Grok Bot通知（公開原碼）、345 Muse抓孩子成績與缺交作業顯示在自製電視首頁；028併入Grok Bot兩則線上客服議價／漲價抵免自述，072併入電話訂位模板（撥號前複誦核准、回報引用原話），均不另計。四頁皆作者自述、未重現；嚴格數維持299，待下次逐案覆核。[原文、去重與覆蓋](sources/research-2026-10-19-0841.md)。

21:00批次：339跨產品舊交辦重送、340工具實際回應分存驗收、341新交辦後封存與執行狀態矛盾。334–338原頁與066補充保留，協作者20:43自報300不直接採作核定數。[原文、去重與實閱缺口](sources/research-2026-10-18-2100.md)。

20:43批次：新增334自架ADS-B接收站雙頻輪收、解碼改寫與加裝放大器前後量測，335手動重新開啟的排程被Bot依舊約定關回（失敗），336掌上圓屏裝置經Mac轉文字與MCP的語音入口，337每日隨機不重複參考照換臉送達；338司機每日工時與薪資單核對為單則文字、待定。066併入13 Bot集中窗口兩天破綻、每月盤點例行任務與公開盤點外掛，不另計。[原文、去重與覆蓋](sources/research-2026-10-18-2043.md)。

19:00批次：314補公開可訪／持續採集的分項驗收；148補時數與先修查核後零門課程的結果。新日文排障與影音、英文域名遷移、西文體驗等來源經去重或因缺完成驗收，未新增案例。[原文、實閱範圍與缺口](sources/research-2026-10-18-1900.md)。

18:00批次：331保留待核，催退流程與088有重疊；332的內容準備／人工發布與006重疊；333跨代理共用外部記憶與071重疊。原頁均保留，不因新作者、平台或儲存媒介另計。日文發布驗收、韓文文件時序核對及Muse手機橋接等新來源未形成可核的新流程。[覆核、原文與實閱缺口](sources/research-2026-10-18-1800.md)。

17:45批次：331網購未送達催退入帳、332 X營運半自動發文前人工關卡、333 Notion跨代理外聯記憶；046併入jestonlu書籤主動提取不另計。今野X Article正文未取得；UberSKILLS／grill-me等工具向來源未收。[原文、實查範圍與限制](sources/research-2026-10-18-1745.md)。

17:00批次：330未支援智慧開關的分層排障與實體驗收；保留配對／識別成功仍不能動作的失敗，以及隱藏協定模式不受原廠支援的限制。Lightroom→NAS隔離、韓文ERP並行登入等線索證據不足，不加數。[原文、實查範圍與限制](sources/research-2026-10-18-1700.md)。

16:00批次：327 CAD材料物性庫、328付費資料查詢報價偏差核准、329多段代理對話重啟恢復；099及239補交付驗收，不另計。322–325補來源與去重界線。[原文、實查範圍與限制](sources/research-2026-10-18-1600.md)。

15:00研究草稿於16:00保留，材料庫改編327避免與協作者新增頁撞號；[當輪來源與覆蓋](sources/research-2026-10-18-1500.md)。

14:45批次：新增322多平台創作者數據每日零token採集、323每日AI新聞逐則回饋與偏好筆記、324每日公開障礙消息查核入庫PR、325每晚語音日記確認後同步，326多家訂單匯整已擁有清單（待定）。皆為作者自述，324另有公開PR可核；未重現。[原文、去重與覆蓋](sources/research-2026-10-18-1445.md)。

14:00批次：新增320雙向待辦狀態同步、321專家自有內容轉互動決策工具。皆為原作者完成自述；未核同步衝突處理、成本或工具決策品質。[原文、去重與覆蓋](sources/research-2026-10-18-1400.md)。

13:00批次：新增319家居照片逐物盤點與人工認領交接；有清單交付自述，無公開表格、估值驗證或清空成果。181補選郵資、購標列印曾成功後失效的作者觀察，不另計。[原文、去重與覆蓋](sources/research-2026-10-18-1300.md)。

12:00批次：新增318新帳戶申請經核准後建立Shopify顧客；原作者隔夜修通自述，無執行日誌或顧客回讀。316補官方原說明核對；317補固定公開程式與本輪403缺口；273補一般訊息被誤當持久Goal的失敗。補證均不另計。[原文、去重與覆蓋](sources/research-2026-10-18-1200.md)。

11:50掃描：新增315工作／私人dots互調報稅文件交會計師（待定）、316官方工作坊Slack串分流＋重現Bot修到合併、317夜巡四Bot自主原型與獨立驗收；041補「成功六天卻沒寫入」的巡檢自述，054補MV Forge模板實際改用程式逐格繪製，235補跟單排行榜滾動回測與偏誤揭露，均不另計。[原文、去重與覆蓋](sources/research-2026-10-18-1150.md)。

11:00批次：新增314代理雲機外接服務的長駐失敗；部署能連線不等於全天候可用。049、067、214補既有流程證據，不另計。Muse Code的VR移植有公開實作，但產品範圍待定，不納入嚴格數。[原文、去重與限制](sources/research-2026-10-18-1100.md)。

10:00批次：補核308–311原作者全文與附圖；新增313外部操作換人前的停止／完成對帳失敗。310修正不同統計母體的解讀，311保留本輪展示站403；020、045、283補既有流程證據不另計。[原文、去重與限制](sources/research-2026-10-18-1000.md)。

09:00批次：新增312環境播放內容誤建本人待辦，283補同名試算表重建風險。先前逐案核對279＋1＝280／1,000，尚差720；協作者08:46另列4案保留但本輪未重核原文。沿用發布口徑297、主要頁304。[原文、去重與限制](sources/research-2026-10-18-0900.md)。

08:46批次：新增308公開醫療資訊更新監看、309購物平台體驗團每日兩次代申請、310雲端代理錯誤原因歸因儀表板、311新模型測試批次與公開展示頁，保守279＋4＝283／1,000，尚差717；發布口徑296、主要頁303。067補重置後Tailscale身分恢復與每週三處備份、049補dots「每次詢問」仍讀信反例，均不另計。全為作者自述，醫療、中選與模型優劣未核。[原文、去重與覆蓋](sources/research-2026-10-18-0846.md)。

08:00批次：新增307雲端PDF上傳內容完整性失敗，保守278＋1＝279／1,000，尚差721；發布口徑292、主要頁299。目的檔大小異常與小檔控制測試有作者自述，修復未核。[原文、候選與限制](sources/research-2026-10-18-0800.md)。

07:00批次：新增305本機影片最後階段交付失敗、306素材圖批次與中繼資料提交，保守276＋2＝278／1,000，尚差722；發布口徑291、主要頁298。前者根因及修復未核；後者上傳自述不代表審核通過。[原文、去重與覆蓋](sources/research-2026-10-18-0700.md)。

06:00批次：新增0案，保守276／1,000不變。049補已寄信被誤列待回覆的反例；066補長工作而非排程占主要用量的作者分析，比例不是帳單驗證。[原文、候選與限制](sources/research-2026-10-18-0600.md)。

05:00批次：新增304有來源更正經審核後限定範圍回讀，保守275＋1＝276／1,000，尚差724；發布口徑289、主要頁296。保留共用紀錄漏記失敗；066補約300→140次週喚醒自述，不另計。[原文、去重與限制](sources/research-2026-10-18-0500.md)。

04:00批次：新增303漏看召回通知到補救申請，保守274＋1＝275／1,000，尚差725；發布口徑288、主要頁295。僅作者完成申請自述，未核廠商受理、換修或安全結果。[原文、去重與候選](sources/research-2026-10-18-0400.md)。

03:00批次：新增302以人工標註校準郵件分流模型並切換，保守273＋1＝274／1,000，尚差726；發布口徑287、主要頁294。作者引用代理回報22／25，不是獨立準確率或成本驗證。[原文、去重與候選](sources/research-2026-10-18-0300.md)。

02:00批次：新增300合資格服務紀錄到補助申請包、301技師群組完工回報到線索表，保守271＋2＝273／1,000，尚差727；發布口徑286、主要頁293。均為作者已使用自述，無補助核准或資料正確率證據。[原文、去重與候選](sources/research-2026-10-18-0200.md)。

01:00批次：新增299口述現場尺寸到師傅複量前圖稿交接，保守270＋1＝271／1,000，尚差729；發布口徑284、主要頁291。限作者完成自述，無尺寸精度或施工驗收。[原文、去重與候選](sources/research-2026-10-18-0100.md)。

00:00批次：保守270／1,000不變。030補隔夜遊戲教材實作及StudyStudio版本更正；042補圖片審查漏錯與整批發布關卡。均為既有流程補充。[原文、去重與缺口](sources/research-2026-10-18-0000.md)。

23:44擴大批次：新增297知識庫附件內容檢索、298承諾提前量與任務期限校正兩案，119補德文實作驗收。發布口徑283、主要頁290；保守268＋2＝270。[原文、去重與覆蓋](sources/research-2026-10-17-2344.md)。

本批搜尋（2026-10-17 23:00台灣時間）：新增0案，**保守268／500，尚差232**。保留預約截止後配置空檔候選，尚缺單次完成紀錄；多語新來源不因作者或工具變更另計。[候選、原文缺口與覆蓋](sources/research-2026-10-17-2300.md)。

上批搜尋（2026-10-17 22:00台灣時間）：新增UC-296跨廠牌設備顯示互通，**保守268／500，尚差232**。原留言已讀，僅作者完成自述，無實車安全驗證。沿用發布口徑281、主要頁288；另保留「到貨通知到網店可售庫存」未計數候選。[候選、去重與跨語言覆蓋](sources/research-2026-10-17-2200.md)。

上次補核（2026-10-17 21:00 台灣時間）：**267／500 個保守核對案例，尚差233**。以先前已核265為基準，補核既有291及295兩案；292長文未完整取得，290仍待定；293內容修訂及294上架監看保留為既有流程變體，暫不另計。保留協作者六頁及發布口徑280、主要頁287。[原文核對、去重與限制](sources/research-2026-10-17-2100.md)。

歷史發布快照（2026-10-17 20:40 台灣時間，保守計數已由上方補核取代）：新增 UC-290–295 共6個不同流程（選舉定時簡報、暫定賽程校正、新模型 API 開通試用、雙 AI 報告查核、絕版品跨站上架監看、家庭日曆智慧螢幕提醒），均以原帖或公開頁直接讀到作者全文；未獨立重現。發布口徑 274＋6＝280，主要頁 281＋6＝287。保守口徑：291–295 讀到具體完成自述（291、292、294 附截圖），計入後為 **270／500，尚差230**；290 只有提示詞、無報告輸出，暫列待定。[本批來源、去重與限制](sources/research-2026-10-17-2040.md)。

上次補核（2026-10-17 20:00 台灣時間，已由上方取代）：**265／500 個保守核對案例，尚差235**，本批新增0案。073補缺欄位導致漏頁的盤點反例，001補付款重試未完成的作者報告；兩者均為既有流程補充。發布口徑274、主要頁281及舊待定判斷不變。[本批來源、去重與限制](sources/research-2026-10-17-2000.md)。

上次補核（2026-10-17 19:00 台灣時間，已由上方取代）：**265／500 個保守核對案例，尚差235**。先前已核264加UC-289第三方貼文逐項證據處置一案；025活動規定衝突與005真機競用修復為既有流程補充，不另計。沿用發布口徑274，主要頁281；舊待定與不另計判斷保留。[本批來源、去重與限制](sources/research-2026-10-17-1900.md)。

上次補核（2026-10-17 18:06 台灣時間，已由上方取代）：**264／500 個保守核對案例，尚差236**。以先前已核263為基準，補核既有UC-287一案；285的回信偏好更新閉環尚未完整取得，286與既有監看重疊、每日執行仍為意圖，288與既有手機今日看板重疊，均暫不另計。四頁及前次來源完整保留，發布口徑273不變。[本批原文與去重理由](sources/research-2026-10-17-1800.md)。

歷史發布快照（2026-10-17 17:45 台灣時間，保守計數已由上方補核取代）：新增 UC-285–288 共4個不同流程，並補充 UC-182（Grok Bot 想讀清單選書）與 UC-028（待查 P-002 三則原帖，Muse 代查帳戶／客服議價）2項既有頁，補充不另計數。發布口徑 269＋4＝273。保守口徑：285、287、288 有原帖附圖產物可核，計入後為 **266／500，尚差234**；286 僅單則文字自述，暫列待定。[逐案理由與掃描範圍](sources/research-2026-10-17-1745.md)。

上次補核（2026-10-17 14:58 台灣時間，已由上方取代）：**263／500 個保守核對案例，尚差237**。以上次已核261為基準，本次讀原文補核UC-282（既有頁）1案，另新增UC-284行李延誤到費用申請1案。UC-272、275仍待定；UC-280原始長文未取得；UC-279、281、283保留為來源／驗證補頁，暫不另計不同流程。上方269為沿用發布268加UC-284的口徑，不等於本次保守結果。[逐案理由與候選](sources/research-2026-10-17-1458.md)。

歷史發布快照（2026-10-17 14:43 台灣時間，計數已由上方補核取代）：**266／500 個保守核對案例，另 2 個暫保留待定（UC-272、275）**。上方 268 是沿用已發布總數加本次 UC-279–283；本批新增 5 個不同實作流程，並補充 UC-067 備份變體（不另計數）。兩種口徑不可相加。

## 2026-10-23 04:40研究補充

[本輪14候選審查與三個待完整去重流程](sources/research-2026-10-23-0440.md)：UC127事件類型／重建讀回，UC382選題與稿件品質關卡。2項補充，不新增合格數；成果物hub、機構解釋圖與固定DNA座標動畫保留候選，不因跨工具或題材改寫湊數。現有累計未重驗，2000目標計數口徑仍待確認。


## 2026-10-23 04:50研究批次

[6候選審查與三個承接流程去重結論](sources/research-2026-10-23-0450.md)：首次收錄UC426固定科學座標鏡頭敘事、UC427機構說明場景、UC428固定版成果接收。新增B級作者實作3，非獨立重現；補充0、證據不足2、既有同源1。承接三候選不重算新發現；現全庫三類累計未知，歷史357@2026-10-21 20:50未重驗，2000口徑待確認。


## 2026-10-23 05:20研究批次

[14候選審查與證據界線](sources/research-2026-10-23-0520.md)：新增合格0、合併3（UC045觀察污染與hook、UC083迷宮返工、UC216挑片交接）、既有不再改8、證據不足2、另1待完整去重。全庫三類累計未重驗，不將工具變體或補充計入2000。


## 2026-10-23 05:40研究批次

[13候選審查與流程去重](sources/research-2026-10-23-0540.md)：新增合格1（UC429，B作者自述，未重現）；合併3（UC043邀請預覽、UC045連接與會話界線、UC002付費媒體選版與續跑）；既有不改5、證據不足3、純比較宣傳排除1。前批暫定日曆候選已併043、不重算新發現。新增來源待補0、獨立AI構想0；全庫三類累計未知，歷史357@2026-10-21 20:50未重驗，2000計數口徑待確認。


## 2026-10-23 06:00研究批次

[22候選審查與來源界線](sources/research-2026-10-23-0600.md)：新增合格1（UC430，B作者自述，未重現）；合併2（006草稿保存與本人發布、013 MCP會話復用）；既有同流程10、證據不足／去重未完成6、基本摘要草稿3。新增來源待補及AI構想獨立條目各0。三類全庫累計未重驗；歷史357@2026-10-21 20:50未重驗，2000計數口徑待確認。


## 2026-10-23 06:20研究批次

[20候選審查（含8項延伸初篩）](sources/research-2026-10-23-0620.md)：新增合格1（UC431，公開事件地理篩選與紀錄申請台帳，B作者自述未重現）；合併3（113模型渲染與背景合成、239語音格式橋接、389列檔恢復的界線）、既有9、證據／完整去重不足6、基本用途1。新增來源待補及AI構想獨立條目各0。三類全庫累計未知；歷史357@2026-10-21 20:50未重驗，2000計數口徑待確認。


## 2026-10-23 06:40研究批次

[19候選審查與閱讀界線](sources/research-2026-10-23-0640.md)：新增B級作者實作1（UC432，公開網站有限證據分級原型）；合併5（049合成郵件狀態、060文件問答LINE、110遊戲雙時鐘、276訊息路由、368模型交付清單）、既有4、證據／範圍不足6、基本用途或未實作3。未獨立重現；新增來源待補與AI構想獨立條目各0。全庫三類累計未重驗；歷史357@2026-10-21 20:50未重驗，2000計數口徑待確認。


## 2026-10-23 07:20研究批次

[本輪候選審查與來源界線](sources/research-2026-10-23-0720.md)：新增合格1（UC433，供應商自述已實施的郵件／ERP狀態約束流程，未獨立重現）；合併1（UC056建站與收入分階段）。新增來源待補與AI構想獨立條目各0；全庫三類累計未知，歷史357@2026-10-21 20:50未重驗，2000計數口徑仍待確認。


## 2026-10-23 08:00研究批次

[14候選與證據界線](sources/research-2026-10-23-0800.md)：新增1（UC434，售出物品與保單狀態核對，B作者自述未重現）；合併2（034人工對帳、005實際diff審查）、既有／變體3、證據／去重不足6、排除2。新增來源待補及AI構想獨立條目各0；三類全庫累計未知，歷史357@2026-10-21 20:50未重驗，2000口徑待確認。


## 2026-10-23 08:45研究批次

[候選審查與來源界線](sources/research-2026-10-23-0845.md)：X（英、中日韓）＋Hacker News（Algolia）、價值投資論壇、note、Zenn／Qiita集中核對。新增5（皆B作者自述、未重現）：UC436英文空調技師把舊Schneider變頻器換成ABB新機，Bot依型號序號與接線照片排出端子對照、補原廠圖後對上；UC437英文跑者連Strava與報名信做三個Pages頁面每晚更新；UC438論壇會員讓Muse重建權證試算表、依SEC資料更新企業價值並提醒幣別混用；UC439宮崎公司每天清晨多Bot編輯部（品管抓舊文重複18字、只存下書、核准台帳）；UC440日文作者依官方說明評估Notion AI點數制影響並在既有訂閱找備援。合併0。全庫累計未重驗。


## 2026-10-23 08:50研究批次

[13候選與閱讀界線](sources/research-2026-10-23-0850.md)：新增合格1（UC435，跨年度公開統計可比性，B作者自述未重現）；合併0、已收錄3、證據／去重不足8、排除1。新增來源待補與AI構想獨立條目各0；全庫三類累計未知，歷史357@2026-10-21 20:50未重驗，2000計數口徑待確認。


## 2026-10-23 09:10研究批次

[19組候選與實閱範圍](sources/research-2026-10-23-0910.md)：新增合格1（UC441，合成GIS轉檔識別欄位保真，B作者自述未重現）、合併1（037報價與接手購物車）、既有8、證據／去重不足7、排除2。來源待補及AI構想新增各0。全庫三類累計未重驗；歷史357@2026-10-21 20:50未重驗，2000口徑待確認。



## 2026-10-23 09:40研究批次

[20組候選與閱讀界線](sources/research-2026-10-23-0940.md)：新增合格0；1組來源合併補充2頁（396保存與啟動、421派工與產物回寫），既有7、證據／去重不足9、排除3。來源待補及AI構想獨立條目新增各0。全庫三類累計未重驗；歷史357@2026-10-21 20:50未重驗，2000計數口徑待確認。


## 2026-10-23 11:20研究批次

[12組候選與閱讀界線](sources/research-2026-10-23-1120.md)：新增合格0，合併1（067備份完成標籤與失敗計數分開驗收）、既有同源1、證據／全文去重不足9、排除1。來源待補與AI構想獨立條目新增各0。僅靜態讀原碼，未實跑；全庫三類累計未重驗，歷史357＠2026-10-21 20:50未重驗，2000口徑待確認。


## 2026-10-23 11:50 台灣時間補充

[8組候選與查閱範圍](sources/research-2026-10-23-1150.md)：新增合格0、UC015補1組第三方once轉年度cron的停止語意限制；既有2、證據／範圍或去重不足5。文件風險不是已發生事故，未執行SDK。新增來源待補及AI構想獨立條目各0；全庫累計未重驗，2000計數口徑待確認。


## 2026-10-23 12:10 台灣時間研究批次

[10組核心候選與實閱範圍](sources/research-2026-10-23-1210.md)：新增合格1（UC442，B作者合成聊天與金流沙盒實作、未重現），合併1（160相機傳輸／顯示／保存分開驗收）、既有4、證據／全文去重不足4。來源待補及AI構想獨立條目新增各0；全庫三類累計未重驗，2000口徑待確認。



## 2026-10-23 13:10 台灣時間研究補充

[13組候選與閱讀界線](sources/research-2026-10-23-1310.md)：新增合格0、合併1（013客戶端註冊、授權與實際小工具呼叫分開驗收）、既有同源2、證據／全文去重不足6、排除4。來源待補與AI構想獨立新增各0；全庫累計未重驗，2000計數口徑待確認。


## 2026-10-23 13:50 台灣時間研究批次

[12組候選與實閱範圍](sources/research-2026-10-23-1350.md)：新增合格1（UC443，B作者研究實作自述、未重現），合併0、既有3、證據／全文去重不足6、排除2。來源待補與AI構想獨立新增各0；全庫三類累計未知，歷史357＠2026-10-21 20:50未重驗，2000口徑待確認。



## 2026-10-23 14:20 台灣時間研究補充

[11組候選與實閱範圍](sources/research-2026-10-23-1420.md)：新增合格0、合併1（067內建自檢與實際命令／備份分開驗收）、既有流程3、證據／全文去重不足6、範圍排除1。來源待補與AI構想獨立新增各0；全庫累計未重驗，2000計數口徑待確認。


## 2026-10-23 14:50 台灣時間研究批次

[12組候選與實閱範圍](sources/research-2026-10-23-1450.md)：新增B級作者實作1（UC444，歷史功能需求配對已發布版本、人工核准個別通知，未重現）；合併1（005空摘要與工作成功分開驗收）、既有3、證據／全文去重不足4、排除3。來源待補與AI構想獨立新增各0；全庫三類累計未重驗，2000計數口徑待確認。



### 2026-10-23 15:50 批次

[12組候選與證據界線](sources/research-2026-10-23-1550.md)：新增合格0、合併1（UC376雲端終端誤診訂正）、既有4、不足6、排除1。日文作者以原始輸出對比顯示路徑撤回舊原因，未獨立重現；不把工具變體另計。來源待補與AI構想獨立新增各0，全庫三類累計未重驗，2000計數口徑仍待確認。


[16:40多語11候選核對](sources/research-2026-10-23-1640.md)：新增合格0、合併1（UC013郵件標籤操作與篩選規則scope分層）、既有3、證據不足5、排除2。新增來源待補及AI構想獨立條目各0；三類全庫累計未知，歷史核實時間保留未重驗，2000計數口徑待確認。


## 2026-10-23 17:30 台灣時間研究批次

[18組候選與閱讀界線](sources/research-2026-10-23-1730.md)：新增合格1（UC445，B具名操作者訪談自述、未重現），合併0、已有流程5、證據／全文去重不足9、排除3。來源待補與AI構想獨立新增各0；全庫三類累計未重驗，2000計數口徑仍待確認。



## 2026-10-23 17:50 台灣時間研究補充

[12組候選與查閱界線](sources/research-2026-10-23-1750.md)：新增合格0、UC045合併1（共同終稿、舊送達不確定與隔離測試分層），已有2、證據／全文去重不足7、排除2。新增來源待補及AI構想獨立條目各0；三類全庫累計未重驗，2000計數口徑仍待確認。


## 2026-10-23 18:30 台灣時間研究候選

[15組候選與查閱界線](sources/research-2026-10-23-1830.md)：新增合格0、合併0、既有5、證據／全文去重不足7、排除3。保留Luci螢幕歷史回查的作者成功與Muse無可見畫面反例，全文去重未完成，不計合格、不誤標來源待補或AI構想。來源待補與AI構想獨立新增各0；全庫三類累計未重驗，2000計數口徑仍待確認。


## 2026-10-23 19:00 台灣時間研究補充

[15組候選與閱讀界線](sources/research-2026-10-23-1900.md)：新增合格0、合併2（214 Published與released引用版本、351故障分流與修碼後測試回報）、既有／承接2、證據／全文去重不足8、排除3。來源待補與AI構想獨立新增各0；全庫三類累計未重驗，2000計數口徑仍待確認。


## 2026-10-23 20:00 台灣時間研究補充

[13組候選與實閱範圍](sources/research-2026-10-23-2000.md)：新增合格0、合併2（008郵件資料新鮮度、041等待決策與故障恢復分離）、既有／重疊4、證據或完整去重不足4、排除3。來源待補及AI構想獨立新增各0；全庫三類累計未知，2000計數口徑仍待確認。


## 2026-10-23 20:50 台灣時間研究補充

[12組候選與實閱範圍](sources/research-2026-10-23-2050.md)：新增合格0、合併1（243字幕時間碼解析與文字驗收）、既有2、證據或全文去重不足6、排除3。來源待補及AI構想獨立新增各0；全庫三類累計未知，2000計數口徑仍待確認。


## 2026-10-23 21:20 台灣時間研究補充

[10組候選與閱讀界線](sources/research-2026-10-23-2120.md)：新增合格0、合併1（067保存的啟動設定與重置後復發）、已有1、證據或全文去重不足6、排除2。支援複測不等於作者恢復成功；來源待補及AI構想獨立新增各0，全庫三類累計未知，2000計數口徑仍待確認。


2026-10-23 21:50台灣時間批次：12組候選，新增合格0、合併補充1組（045主案及344交叉更新）：Reason喚醒由提案到維護者實測，命名匣需要逐次指定。已有3、證據／去重不足5、排除3；累計未重驗。[來源與限制](sources/research-2026-10-23-2150.md)。


## 2026-10-24 01:50多語補證

[14組候選與查閱限制](sources/research-2026-10-24-0150.md)：新增合格0，合併2（283新Canvas可建可定位但不可修改；349泰文作者全年會期逐筆核對後交回信草稿）。既有3、證據或去重不足7、排除2；來源待補及AI構想獨立新增各0，全庫三類累計未重驗，2000計數口徑仍待確認。


## 2026-10-24 05:10 批次

多平台、多語言候選核對後，UC319補衣物盤點的品號／材質證據與缺圖留白；同流程變體不另算。新增合格0、合併補充1、來源待補及AI構想新增各0。全庫三類累計未重驗，2000目標計數口徑仍待確認。[實閱範圍與去重判斷](sources/research-2026-10-24-0510.md)。


## 2026-10-24 08:00 多語補證

[12組候選與閱讀界線](sources/research-2026-10-24-0800.md)：新增合格0、合併2（042韓文HTML交接包與設定復原限制；073日文草稿保存不等於QA通過），其餘8組保留證據／去重限制、2組排除。來源待補及AI構想獨立新增各0；三類全庫累計未重驗，2000目標計數口徑仍待確認。


## 2026-10-24 10:40 多語補證

[12組候選與查閱限制](sources/research-2026-10-24-1040.md)：新增合格0、合併2（015大批次公開公告的正文覆蓋；116報價條件跨檔不同步）。既有2、證據或去重不足6、排除2；來源待補及AI構想獨立新增各0，三類全庫累計未重驗，2000計數口徑仍待確認。


[2026-10-24 11:30多平台研究](sources/research-2026-10-24-1130.md)：14組候選，新增合格1（UC449，B作者自述未重現）、補充0、既有2、不足8、排除3。來源待補與AI構想獨立新增各0；全庫三類累計未知／未重驗，2000口徑仍待確認。


[2026-10-24 12:00多語研究](sources/research-2026-10-24-1200.md)：12組候選，新增合格0、合併1（041六條工作原指示／過程／結果對照，預約不當生效）、既有1、不足6、排除4。來源待補與AI構想獨立新增各0；全庫三類累計未重驗，2000計數口徑仍待確認。


[2026-10-24 14:00多平台研究](sources/research-2026-10-24-1400.md)：12組候選，新增合格0、合併1（059車商庫存到詢問單，提交不當成交）；已有1、不足6、排除4。來源待補與AI構想獨立新增各0；全庫三類累計未知／未重驗，2000口徑仍待確認。


[2026-10-24 14:40 多平台補證](sources/research-2026-10-24-1440.md)：11組候選，新增合格0、合併1（012實驗紀錄轉文章的人類檢查點與代理歸屬），不足6、排除4。來源待補與AI構想獨立新增各0；全庫三類累計未重驗，2000計數口徑仍待確認。


2026-10-25 02:40台灣時間批次：8組候選（含1組接續），新增合格0、UC239補充1：Muse SDK分清轉錄／非空答案／播放與忙碌晚答，PR110有有限板上測試自述，不泛化已修復。既有3、證據不足2、排除2；來源待補及AI構想獨立新增0，全庫三類累計未知、2000計數口徑仍待確認。[實閱來源與範圍](sources/research-2026-10-25-0240.md)。


### 2026-10-25 03:50 多平台增量審查

- [本輪來源與審查範圍](sources/research-2026-10-25-0350.md)：14組（含2組承接），新增合格0、合併補充1、已收錄重複3、證據不足／全文去重未完成7、範圍外或模板3。
- [UC207](cases/207-trigger-gate-nonexecution-retrospective.md)補充GitHub指派存在但routine無run的失敗反例，區分事件接收、by-user、匹配與起跑；不是新案例或已修復證明。
- 本輪來源待補及AI構想新增各0；歷史累計未重驗，不以網站條目數代替真實案例數。2000目標計數口徑仍待確認。


## 2026-10-25 06:40：排程逐時槽驗收與前批接續

[13組新候選與查閱界線](sources/research-2026-10-25-0640.md)：新增合格0、UC006補1項Pinterest每小時任務只跑數小時的作者後續自述。接續05:00的12候選不重算；本輪既有2、範圍或門檻排除3、證據／全文去重不足8。來源待補及AI構想獨立新增各0；全庫三類累計未知、未重驗，2000計數口徑仍待確認。

## 2026-10-25 08:51：每日多語研究

[來源與範圍](sources/research-2026-10-25-0851.md)：新增2（UC450 dots協助Supabase降回Free前的帳單盤點與備份還原驗收、UC451單一Skills原本經唯讀MCP供多家AI共用）、合併1（UC183補Grok Bot暫停建立Meta廣告、核准後上線與每日報告）。既有2、證據不足或宣傳9；全為作者自述、未重現。


## 2026-10-25 17:10：跨語言行政與裝置接入驗收

[10組候選與查閱界線](sources/research-2026-10-25-1710.md)：新增合格1（UC452，作者自述僅到購買申請、非成交）、合併1（UC010，Muse Linux雙向接入與sudo邊界）；既有3、證據不足5。來源待補與AI構想獨立新增各0；全庫三類累計未重驗，2000計數口徑仍待確認。

## 2026-10-25 18:10：回合與日結的狀態驗收

[16組候選與查閱範圍](sources/research-2026-10-25-1810.md)：新增合格2（UC453狼人殺結局展示、UC454示範日結寫回圖），合併1（UC013文件理解不等於stdio工具可呼叫）；既有7、不足6。作者自述／示範，未獨立重現。來源待補與AI構想獨立新增各0；全庫三類累計未重驗，2000口徑待確認。

## 2026-10-26 08:52：每日批次（X＋Qiita／Zenn／Hacker News）

[約20組候選與查閱範圍](sources/research-2026-10-26-0852.md)：新增合格2（UC455 Muse隨身對講裝置記憶體診斷、UC456 Muse維護Markdown靜態網站），合併補充3（UC412 Muse版三平台草稿、UC411「Hey Grok」語音捷徑喚醒與不穩反例、UC353同作者寫文發布接力）；其餘為清單、宣傳、比較或證據不足。均為作者自述／示範，未獨立重現。

## 2026-10-27 08:53：每日批次（X＋GitHub／Velog・Tistory／PTT・Dcard）

[約45組候選與查閱範圍](sources/research-2026-10-27-0853.md)：新增合格3（UC462 dots定時發版並抓回公開檔案核對、UC463 Grok Bot整理YouTube欄位後私人上傳待核准、UC464專欄延後轉Substack與信箱驗證碼自行登入警示），合併補充2（UC420電子報成效頁、UC067開源腳本匯出Bot／routine／技能）；其餘為清單、宣傳、交易獲利故事、比較或證據不足。均為作者自述／示範，未獨立重現。

## 2026-10-28 08:40：每日批次（X＋Qiita／Zenn／Hacker News）

[約60組候選與查閱範圍](sources/research-2026-10-28-0840.md)：新增4（UC465每週對照官方更新提出routine替換提案〔未測提示詞〕、UC466本機程式代理經GitHub issue指派請Grok Bot查X、UC467 Muse雲端電腦以畫面操作讀LINE與收發WeChat、UC468 dots信封預覽篩信與托育帳單歸檔），合併補充2（UC351 Grok Bot只抓取寫JSON、整理交本機代理；UC076唯讀盤點收件匣到雙Bot退出仲介站）；其餘為宣傳、清單、比較或證據不足。除UC465為未測提示詞外均為作者自述，未獨立重現。

## 2026-10-29 08:51：每日批次（X＋Qiita／Zenn＋範本頁）

[約90組候選與查閱範圍](sources/research-2026-10-29-0851.md)：新增4（UC469 Muse技能把ANA Pay通知信逐筆記進Money Forward並讀回餘額、UC470多Bot寫入前須確認版本化流程技能、UC471用Google Voice簡訊／語音留言加密語與三級權限指揮Bot、UC472 WHOOP每日身體晨報範本），合併補充1（UC082 dots依課表寫每日訓練到Craft並以RPE回饋調整）；其餘為宣傳、清單、比較或證據不足。均為作者自述，未獨立重現。

## 2026-10-30 08:52：每日批次（X＋Qiita＋X長文）

[約110組候選與查閱範圍](sources/research-2026-10-30-0852.md)：新增4（UC473自架BTCPay安全更新看守，高危自動備份更新、一般待決定；UC474歐洲銀行經Enable Banking唯讀直連，每日入表＋每週教練頁；UC475 dots以失敗案例回歸測試驗收Gemini寫的GAS新聞信並經核准上線；UC476把10條routine的做法抽成技能、重複第二次就提議技能），合併補充1（UC005 Sentry webhook→維運Bot→開發Bot修正PR）；其餘為宣傳、清單、比較、轉述或證據不足。均為作者自述，未獨立重現。

## 2026-10-31 08:55：每日批次（X＋Qiita／Zenn＋GitHub技能倉庫）

[約75組候選與查閱範圍](sources/research-2026-10-31-0855.md)：新增4（UC477 Muse雲端VM反向通道SSH、UC478經codex app-server讓Muse／Claude Code借用Codex的Computer Use、UC479 ChatGPT廣告以Ads Manager外掛設定與出價試算及dots回客服、UC480通話後跟進信voice.md＋逐封核准〔未測提示詞〕），合併補充2（UC066 Muse常駐檔壓縮、UC465 Bot市集每月人事考核〔未測提示詞〕）；其餘為宣傳、清單、交易獲利故事、比較或證據不足。除標示未測提示詞者外均為作者自述，未獨立重現。

## 2026-11-01 08:51：每日批次（X＋Qiita／Zenn＋Hacker News）

[約90組候選與查閱範圍](sources/research-2026-11-01-0851.md)：新增3（UC481先訂可退火車票再每天跨業者比價改訂、UC482窗口Bot分派五個生活職責Bot、UC483 Muse VM離線Gradle建置Android App並模擬器驗收），合併補充2（UC293每天查核ChatGPT每日簡報的事實與觀點標示、UC332四Bot群組存X草稿＋六欄選題庫）；其餘為宣傳、清單、範本推廣、二手轉述或證據不足。均為作者自述，未獨立重現。

## 2026-11-02 08:58：每日批次（X＋dev.to＋GitHub新倉庫）

[約75組候選與查閱範圍](sources/research-2026-11-02-0858.md)：新增2（UC484九個Bot一週後收斂回一個並保留「重複請求才開Bot」等七條規則、UC485開源技能讓Bot點美團外送、勾最大券、提交即停由本人付款），合併補充2（UC091每週五件事：Siri共用清單→超市取貨單、自架YNAB連接器逐筆分類核准；UC476跨Bot唯讀稽核重複與過頻routine）；其餘為清單、教學導流、交易宣傳、產業新聞或證據不足。均為作者自述，未獨立重現。

## 2026-11-03 09:00：每日批次（X＋Hacker News＋Qiita／Zenn＋V2EX＋GitHub新倉庫）

[約95組候選與查閱範圍](sources/research-2026-11-03-0900.md)：新增4（UC486 Muse Gadget SDK Linux版以專用帳號操作本機Blender、UC487 Muse VM以Git Data API把含二進位的成果存進GitHub、UC488 Muse一天四次查證去重的新聞JSON接iPhone小工具、UC489雲端與自家DMZ VM逐站三層到達性清單），合併補充2（UC050 ESP32螢幕板由Muse推圖、UC322在雲端電腦手動登入後台再交回Bot抓數據）；其餘為宣傳、比較、清單、範本倉庫或證據不足。均為作者自述，未獨立重現。

## 2026-11-04 08:55：每日批次（X＋Qiita＋Zenn＋Hacker News）

[約60組候選與查閱範圍](sources/research-2026-11-04-0855.md)：新增4（UC490 iOS捷徑每晚把Apple健康資料寄到Grok Bot信箱、UC491自建育兒紀錄App讓Bot經同一API讀寫、UC492 Muse畫圖＋Claude Code做骨架的App角色動畫、UC493閱讀端審閱摘要技能），合併補充2（UC066 Muse內部紀錄逐則加總與百分比跳格校正、UC332素材到審稿後兩道人工閘門）；其餘為宣傳、範本導流、清單、價格討論或證據不足。均為作者自述，未獨立重現。

## 2026-11-05 08:53：每日批次（X＋Qiita＋Zenn）

[約55組候選與查閱範圍](sources/research-2026-11-05-0853.md)：新增4（UC494 Grok Bot從FPGA邏輯到6層板做出XVC轉接板並實機點亮、UC495 Muse實測自己工作VM的CPU／記憶體／磁碟／網路並寫成設計規則、UC496幕僚長Bot用9項唯讀檢查技能〔自設提示〕、UC497 iPhone背面點三下語音記帳），合併補充2（UC066工具選擇稽核與三組同輸入對照〔自設提示〕、UC026孩子比賽報名每天早上檢查一開放就寄連結）；其餘為宣傳、範本導流、比較文、新聞或證據不足。均未獨立重現。

## 2026-11-06 08:51：每日批次（X＋Reddit＋Hacker News＋Substack）

[約70組候選與查閱範圍](sources/research-2026-11-06-0851.md)：新增5（UC498 Muse排程抓球隊隊表／TeamSnap／超市週刊、UC499 Notion看板讓Muse當ChatGPT沙盒外子代理、UC500 Grok Bot採訪式X長文包、UC501 LimaCharlie EDR保護Grok Bot電腦、UC502 Muse經webhook叫Grok Bot並以郵件標頭取回結果），合併補充1（UC066每週五交接筆記＋單一用量儀表板）；其餘為宣傳、邀請碼、比較文、官方功能廣告、已被官方標假的電話梗、證據不足或與既有案同題。均未獨立重現。

## 2026-11-07 08:53：每日批次（X＋note＋Zenn／Qiita對照＋V2EX／知乎／PTT／Dcard搜尋）

[約65組候選與查閱範圍](sources/research-2026-11-07-0853.md)：新增5（UC503 Muse裝Grok Build搜X找note題材並人工開鏈驗摘要、UC504 Grok Bot評論四類分流與只寫不發草稿例程、UC505 Muse讀56篇note＋NotebookLM日記單檔共編、UC506司令塔／秘書依研討會目標分派LP與導流、UC507 Dot重述歷史協助做成Sites演講簡報），合併補充1（UC072 Grok Bot光纖研究通話不簽約）；其餘為比較文、邀請碼、產品導流、體感討論、過薄單則或與既有案同題。均未獨立重現。

## 2026-11-08 08:52：每日批次（X＋Reddit＋Hacker News＋GitHub／官方模板市集＋Product Hunt）

[約70組候選與查閱範圍](sources/research-2026-11-08-0852.md)：新增4（UC508 Grok Bot額度用完後與ChatGPT Dot共用Notion與Slack交接草稿、UC509用Grok Bot把一日一題投票做成Toss迷你應用並過審上架、UC510 Muse對照freee與Gmail列出訂閱更新日並每週清理未處理明細、UC511 Grok Bot聽寫加入視訊會議並交出決定與下一步表），合併補充1（UC502用Grok Bot加號郵件別名當Muse觸發條件）；其餘為清單、邀請碼、比較文、市集模板、過薄單則或與既有案同題。均未獨立重現。

## 2026-11-09 08:53：每日批次（X＋Reddit＋note／Zenn＋X文章）

[約45組候選與查閱範圍](sources/research-2026-11-09-0853.md)：新增3（UC512 Grok Bot每天自建Pixeltable應用做探索式QA並開單、UC513 Grok Bot讀273位創作者X數據交Claude Code接進頁面並分角色寫稿、UC514 Muse Spaces年末送禮預算畫面），合併補充2（UC502繁中作者以郵件做Grok Bot統籌／Muse社群發布交接、UC134 ChatGPT dot依估料表建供應商購物車）；其餘為比較文、行銷導流、邀請碼、清單或過薄單則。均未獨立重現。

## 2026-11-10 08:52：每日批次（X＋note＋Hacker News＋dev.to）

[約40組候選與查閱範圍](sources/research-2026-11-10-0852.md)：新增2（UC515 iMessage關鍵字經iPhone捷徑觸發Grok Bot webhook Routine、UC516 Muse郵件摘要全文存Spaces＋聊天一行提醒），合併補充2（UC066 每週一由一個Bot檢查其他Bot、UC316 個人開發者回饋信到發版變體）。

## 2026-11-11 08:53：每日批次（X＋Qiita＋Zenn＋Hacker News＋個人部落格）

[約45組候選與查閱範圍](sources/research-2026-11-11-0853.md)：新增3（UC517 紙本郵件掃描交Grok Bot團隊命名歸檔、碎紙前驗收；UC518 把Muse交給不熟科技的母親十天再請助理自我回顧使用型態；UC519 dots一個月作業檔消失、Space存入不穩與高頻排程撞防濫用上限的失敗紀錄）；其餘為比較文、新聞、行銷導流、範本清單或過薄單則。均未獨立重現。

## 2026-11-12 08:55：每日批次（X＋GitHub＋個人部落格＋Reddit／Hacker News 嘗試）

[約40組候選與查閱範圍](sources/research-2026-11-12-0855.md)：新增2（UC520 用轉接Bot＋webhook Routine＋回呼讓程式派工給Grok Bot並讀回答案；UC521 Muse與Grok Bot以Tailscale三層限制連Home Assistant並比較分工），合併補充2（UC351 開源GAP：Bot寫任務書派給同機Pi、等待＋webhook兜底、親自驗收；UC066 稽核Bot把只在檢查的routine改寫成cron腳本、有發現才喚醒）；其餘為交易導流、範本清單、比較文、新聞或過薄單則。均未獨立重現。

## 2026-11-13 09:00：每日批次（X＋Reddit／Hacker News 嘗試）

[約35組候選與查閱範圍](sources/research-2026-11-13-0900.md)：新增4（UC522 Grok Bot與Muse以唯讀快照＋單頁Notion收件匣＋免費輪詢搭橋；UC523 多客戶外展的幕僚長＋一客戶一Bot＋webhook回覆Bot；UC524 服務業CRM預約每日清晨規則體檢；UC525 Grok Bot群組三Bot分工接ChatCut剪影片），合併補充2（UC336 Apple Watch＋Ray-Ban即時語音App；UC359 每晚只讀退追通知）；其餘為行銷導流、新聞、空泛心得與listicle

## 2026-11-14 09:00：每日批次（X＋Qiita＋GitHub倉庫＋Reddit／Hacker News 嘗試）

[約40組候選與查閱範圍](sources/research-2026-11-14-0900.md)：新增3（UC526 Muse每日軟體盤點對照弱點公告並把自身環境納入；UC527 依manifest把開源投資組合追蹤器照抄進Muse Spaces、更新保留資料；UC528 兩個代理從不同網路以無金鑰／假金鑰對照診斷API 403），合併補充2（UC066 用量管家Bot依可省量排序建議；UC336 舊Echo Dot改成Grok Bot幕僚長按鍵通話入口）；其餘為行銷導流、新聞、比較文、邀請碼與過薄單則。均未獨立重現。

## 2026-11-15 08:30：每日批次（X＋Qiita＋Hacker News 嘗試）

[約30組候選與查閱範圍](sources/research-2026-11-15-0830.md)：新增2（UC529 錄影示範讓Grok Bot做成技能、同題對照用量；UC530 集團每家公司一個Grok Bot帳號、共用看板與軟體、閒置額度跨公司支援），合併補充3（UC065 Muse法則化清理大批釣魚信、刪除前核准；UC066 Bot團隊15條精簡規則；UC071 Grok Bot以index.md先讀索引的第二大腦提示詞）；其餘為行銷導流、新聞、邀請碼、清單文與過薄單則。均未獨立重現。

## 2026-11-16 08:27：每日批次（X＋Zenn＋V2EX／Reddit 嘗試）

[約45組候選與查閱範圍](sources/research-2026-11-16-0827.md)：新增3（UC531 每天看學校頁面抓考試日、查重寫入行事曆與倒數提醒、接練習卷；UC532 Muse唯一窗口分派5個命令列代理、啟動前機械檢查與對外動作意圖紀錄；UC533 Grok Bot與Claude Code分工做短影音並經Buffer排程），合併補充1（UC066 重routine依本週用量80%門檻跳過、每日彙整等待事項）。

## 2026-11-17 08:30：每日批次（X＋Qiita＋教學站／Substack／Hacker News 嘗試）

[約70組候選與查閱範圍](sources/research-2026-11-17-0830.md)：新增2（UC534 從信箱盤點帳號並整理身後存取交接文件；UC535 Muse改用Chrome擴充借本人瀏覽器部署Cloudflare Pages），合併補充2（UC405 長直播剪精華先交時間碼清單；UC527 待辦清單Space以規格Gist重建）。

## 2026-11-18 08:30：每日批次（X＋Qiita API）

[約75組候選與查閱範圍](sources/research-2026-11-18-0830.md)：新增4（UC538 Muse執行崩字專用OCR再交AI處理文字並實測CER；UC539 程式庫工程Bot先寫架構文件並定期更新；UC540 Bot團隊守門與每日卡關回報設定提示詞；UC541 經雲端運動App讓Bot讀手機健康資料），合併補充1（UC477 同作者改以Google Drive當Muse VM交接中樞）。

## 2026-11-19 08:30：每日批次（X＋Qiita API＋Zenn API＋Hacker News）

[約60組候選與查閱範圍](sources/research-2026-11-19-0830.md)：新增3（UC542 Muse Spaces讀Drive跳核准卡改快照架構；UC543 Muse經PixAI API批次生圖、LoRA與四格漫畫分開驗收；UC544 三個分權Bot做個人曝險盤點並每週重跑），合併補充2（UC017 寄信前推演對方回覆並把勝出開場存成技能；UC522 夫妻兩個Muse帳號以Drive門鈴檔＋台帳互相委託）。全部未獨立重現。

## 2026-11-20 08:25：每日批次（X＋Qiita API＋Zenn API＋Hacker News）

[約55組候選與查閱範圍](sources/research-2026-11-20-0825.md)：新增4（UC587 Muse VM約每2小時換新的實測與可續跑工作設計；UC588 Muse參加ISUCON量測驅動調校；UC589 Muse三層×三路徑分派出iOS App與事故規則；UC590 Muse加入家中自架代理訊息伺服器並按需喚醒），合併補充0。全為作者自述，本庫未重現。

## 2026-11-21 08:30：每日批次（X＋Qiita／Zenn API）

[約45組候選與查閱範圍](sources/research-2026-11-21-0830.md)：新增4（UC643 Muse每日技術新聞＋Notion回饋選題、PoC交Claude Code；UC644 Muse Spaces三層：排程寫入、口說錯題練習、按鈕估營養；UC645 Muse能力台帳Space三種驗證狀態；UC646 Grok Bot每日個別學習單＋錯題照片調整）；合併補充0。

## 2026-11-22 08:50：每日批次（X＋Zenn API＋Hacker News）

[約50組候選與查閱範圍](sources/research-2026-11-22-0850.md)：新增3（UC673 手機抵達／離開事件叫醒Grok Bot、靜默預設；UC674 講師Bot團隊從邀約信到互動簡報的兩道審查備課；UC675 Muse經JSON bridge調度家中三台機器的Claude Code／Codex、做與驗分離），合併補充1（UC332 十Bot分工經營X）。皆未重現。

## 2026-11-23 08:26：每日批次（X＋Qiita／Zenn API＋Hacker News）

[約40組候選與查閱範圍](sources/research-2026-11-23-0826.md)：新增4（UC676 Muse Space衣裝目錄＋每日依標籤換裝；UC677 Muse經SSH主導驗證、互動登入改「人只跑一次」腳本；UC678 Muse營運小網站的最小權限token與驗證關卡；UC679 夫妻各自的Muse共用自架家族腦MCP）。皆未重現。

## 2026-11-26 08:35：每日批次（X＋Hacker News＋官方部落格＋個人部落格＋Zenn／Qiita API＋dev.to）

[約55組候選與查閱範圍](sources/research-2026-11-26-0835.md)：新增4（UC709 SpaceXSI 五個會計 Grok Bot 的手冊治理與三週帶教；UC710 Grok Bot 整理數據與草稿、本人手寫回覆衝 X 前1,000追蹤；UC711 多代理共用 Notion 記憶的讀寫小評測；UC712 Muse 當生活總窗口的單一台帳與核准線）。皆未重現。

## 2026-11-25 08:31：每日批次（X＋Qiita API＋Zenn＋Reddit＋HN）

[約60組候選與查閱範圍](sources/research-2026-11-25-0831.md)：新增3（UC706 無API的Muse以共享資料夾、唯讀正本與PR限定接進多AI開發團隊；UC707 Muse分批「只新增」整理約1,900則Instagram收藏；UC708 Muse每小時巡檢、每天apt更新且無事不通知），合併補充1（UC678 同作者每週只做檢查與計畫案的迴圈）。皆未重現。

## 2026-11-26 實體零售補貨

[來源與逐案判定](sources/research-2026-11-26-store-replenishment.md)。新增 UC-713–717 共五頁，其中四筆合格。UC-717 的解釋代理已在門市試點，代理行動證據待補。

## 2026-11-24 08:34：每日批次（X＋Hacker News＋Reddit＋note／V2EX搜尋＋Qiita留待）

[約45組候選與查閱範圍](sources/research-2026-11-24-0834.md)：新增1（UC686 Grok Bot當外圈替快速遊戲代理建戰術目錄與評測迴圈），合併補充2（UC673 同作者以位置租約與0 token gate省Grok Bot額度；UC678 同作者遊戲公開前的分層驗證與卡死模擬）。皆未重現。

## 2026-11-24：工廠營運專題

新增 UC-700–705。逐案核對與排除理由見[工廠營運研究紀錄](sources/research-2026-11-24-factory-operations.md)。

## 2026-11-27 08:31：每日批次（X＋Zenn API＋Hacker News）

[約40組候選與查閱範圍](sources/research-2026-11-27-0831.md)：新增2（UC718 Grok Bot首席設計工程師的數據→三案→核准→14天驗收迴圈；UC719 Grok Bot每週用量油表頁、不設輪詢），合併補充2（UC035 Grok Bot分級投遞32份；UC351 Tailscale外掛把Grok Bot接到自有VPS上的Hermes）

## 2026-11-27 公用事業營運專題

[來源與逐案判定](sources/research-2026-11-27-utility-operations.md)。新增 UC-720–726，六筆合格。Welsh Water 仍待試點量測。

## 2026-11-28 08:28：每日批次（X＋網頁搜尋＋Zenn API＋GitHub＋官方說明頁）

[候選與查閱範圍](sources/research-2026-11-28-0828.md)：新增1（UC727 草莓溫室早晨鐘，Grok Bot只收集、Claude Code決策），合併補充2（UC071 Obsidian官方Connectors；UC678 Zenn不同作者的Muse交辦型）

## 2026-11-29 08:35：每日批次（X＋X文章＋GitHub新倉庫＋Medium／V2EX搜尋）

[候選與查閱範圍](sources/research-2026-11-29-0835.md)：新增4（UC728 Grok Bot小店前台：語音留言分級＋核准後回覆；UC729 Meta Portal改成Muse客廳螢幕；UC730 Muse雲端電腦上常駐服務的看門狗復原；UC731 Grok Bot機隊總表＋共用技能庫），合併補充2（UC487 Muse經自有伺服器中繼寫GitHub、不持金鑰；UC351 本機Hermes讀原始資料只交每日摘要）

## 2026-11-30 貨運營運專題

[來源、逐案判定與成長雷達](sources/research-2026-11-30-freight-operations.md)。新增 UC-732–737，六筆合格，均為部署方或供應商報告。

## 2026-12-02 保險理賠營運專題

[來源、逐案判定與成長雷達](sources/research-2026-12-02-insurance-claims.md)。新增 UC-738–743，六筆合格，均為部署方或供應商報告。

## 2026-12-03 公共交通營運專題

[來源、逐案判定與成長雷達](sources/research-2026-12-03-public-transit.md)。新增 UC-744–749，六筆合格，均為部署方或導入方報告。

## 2026-12-05 冷鏈營運專題

[來源與逐案判定](sources/research-2026-12-05-cold-chain-operations.md)。新增 UC-750–752，三筆供應商或導入方報告，未獨立重現。

## 2026-12-10 設備維修與物料

[來源與逐案判定](sources/research-2026-12-10-maintenance-operations.md)。新增 UC-758–760，均為企業或供應商自報，未獨立重現。

## 2026-12-11：家族檔案申請路線

[來源與逐案判定](sources/research-2026-12-11-archive-request-map.md)；新增 UC-763，作者自述，未獨立重現。

## 2026-12-12：手機來源背景讀取

[來源與逐案判定](sources/research-2026-12-12-mobile-reminders.md)；新增 UC-764，作者失敗自述，未獨立重現。

## 2026-12-12：品牌點名與公開來源對照

[研究、附件核對與逐案判定](sources/research-2026-12-12-brand-citation-audit.md)；新增 UC-765，作者實測，非獨立服務重現。


## 2026-12-12：夜間開發跨工具接手

[來源與去重](sources/research-2026-12-12-overnight-agent-relay.md)；補充 UC-273，無新合格案。

## 2026-12-12：獨立健康檢查與手機告警

[來源與逐案判定](sources/research-2026-12-12-independent-host-check.md)；新增 UC-766，作者自述，未獨立重現。

## 2026-12-12：車機語音能力與事實壓力驗收

[來源與逐案判定](sources/research-2026-12-12-voice-and-evaluation.md)；新增 UC-767–768，補充 UC-730，均未獨立重現。

## 2026-12-12：正式文章排版驗收

[來源與逐案判定](sources/research-2026-12-12-rendered-article-qa.md)；新增 UC-769、補 UC-351／533，未獨立重現。

## 2026-12-13：住宿營運與公開刊登驗收

[來源與逐案判定](sources/research-2026-12-13-external-operations.md)；新增 UC-770–771，均為公開作者自述，未獨立重現。

## 2026-12-13：個人閱讀交付與代理交接

[來源與逐案判定](sources/research-2026-12-13-rollout-handoff.md)；新增 UC-772、補 UC-067／589，均未獨立重現。

## 2026-12-13：PR 留言與回存證據

[來源與逐案判定](sources/research-2026-12-13-pr-evidence.md)；新增 UC-773、補 UC-362／710，未獨立重現。

## 2026-12-13：編輯交接與模擬營運驗收

[來源與逐案判定](sources/research-2026-12-13-editorial-sandbox.md)；新增 UC-774–775，均為作者自述，未獨立重現。

### 2026-12-13｜必讀來源覆蓋與定時寫入讀回

新增 UC-776–777；均為作者實跑自述，未獨立重現。不將網站案例頁數當成合格累計。

### 2026-12-14｜新信事件與定向喚醒驗收

新增 UC-778、補 UC-522；皆為公開作者自述，未獨立重現。補充不計新案例。

### 2026-12-14 23:00（台灣）｜社群覆蓋、批次收件與警示來源

新增 UC-779–781，補充 UC-777；均為公開作者實作或觀察自述、未獨立重現。補充不列為新案；站內頁數不是重驗後的合格累計。

### 2026-12-15 11:00（台灣）｜逐欄回歸、排程交付和歷史主文盤點

新增 UC-782–784；皆為公開作者自述，未獨立重現。網站案例頁數不等於獨立重驗的合格累計。

### 2026-12-15 23:00（台灣）｜錄音筆記寫入前的內容分流

新增 UC-785，補 UC-783；均為公開作者自述，未獨立重現。補充不另計新案，網站頁數不是全庫核實累計。

### 2026-12-16 11:00（台灣）｜品牌評論與廣告報表的交付驗收

新增 UC-786–787，補 UC-015。作者及官方客戶來源未獨立重現；補充不另計。

### 2026-12-16 23:00（台灣）｜貨損案件復原與代理交付

新增 UC-788，補 UC-061；作者自述，未獨立重現，補充不另計。

### 2026-12-17 11:00（台灣）｜受限搜尋不是全域證明

補 UC-064，既有研究流程補充證據，不新增計數。


### 2026-12-17 23:00（台灣）｜用產物讀回驗收

補 UC-706、UC-782；兩則作者自述，未獨立重現，不另增案例計數。


### 2026-12-18 11:00（台灣）｜跨來源對帳與跨工具讀回

新增 UC-789、UC-790，補 UC-783；作者自述，未獨立重現，補充不另計。


### 2026-12-18 23:00（台灣）｜同題驗收與人工審批交接

新增 UC-791，補 UC-522；兩項均為作者公開自述，未獨立重現。補充不另計；本批不重算全庫合格數。


### 2026-12-19 11:00（台灣）｜分開驗收聊天與播放器

新增 UC-792（作者記錄局部成功與失敗，未獨立重現），補 UC-218 的技能讀取／安裝／使用三種狀態。補充不另計，本批不重算全庫嚴格合格數。


### 2026-12-19 23:00（台灣）｜詢價修訂及回覆承諾分開驗收

新增 UC-793（公開合成試驗，作者公布測試材料與核對表；本庫未重現）。不重算全庫嚴格合格數。


### 2026-12-20 11:00（台灣）｜運輸營運例外與人工簽核

新增 UC-794（作者自述，未獨立重現）；不重算全庫合格數。


### 2026-12-20 23:00（台灣）｜分開驗收 Slack 投遞、喚醒和回覆

補 UC-508：日文第一手實測的「訊息可見但未喚醒」、單次同串回覆及後續監聽不穩定。是同類交接流程補充，不另計新案例；未獨立重現，不重算全庫嚴格合格數。

### 2026-12-21 23:00 台灣批次｜既有案例補充

補 UC-508：來源 C 分開核對 Slack 回覆計數、附件畫面可讀、真人提及與自動回覆。不新增案例、不重算嚴格合格累計。
