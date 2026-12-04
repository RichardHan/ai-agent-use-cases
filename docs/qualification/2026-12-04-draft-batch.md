# 2026-12-04 資格帳本批次產生

策展人逐案核對公開原始來源、實際結果、限制與語意重複後，可用 `qualification-progress.py` 將判定寫成可驗證的增量帳本。資格判定、來源類型、主來源及判定理由由策展人填寫。工具全程離線。

## 操作

先寫好 `sources/` 下的研究紀錄，逐案附直達案例檔的 Markdown 連結。擷取要審閱的版本，在核對這些版本後於暫存 JSON 補齊判定。

```sh
review_dir=$(mktemp -d)
python3 scripts/qualification-progress.py \
  --review-snapshot sources/research-YYYY-MM-DD-topic.md \
  --case UC-750 --case UC-751 > "$review_dir/review.json"
```

- 每筆填 `decision`（`qualified`、`pending` 或 `excluded`）及 `reason`。理由會進入公開倉庫，內容限可公開的證據。
- 合格判定另填 `primary_source`（案例檔所列原始網址）和 `source_type`（`official`、`author_report`、`original_research` 或 `independent_test`）。同一網址出現在多行時，填已核讀的 `source_line`。
- 保留稽核紀錄與案例的雜湊。若核對後修改了案例或研究紀錄，重擷取並覆核變動內容，再填判定。

```sh
python3 scripts/qualification-progress.py \
  --draft-batch "$review_dir/review.json" > "$review_dir/batch.json"
```

成功後將 `batch.json` 放入 `docs/qualification/` 下新的批次檔，再跑 `python3 scripts/qualification-progress.py` 核對入帳狀態。產生器沿用現行帳本檢查，會拒絕重複判定、合格主來源撞鏈、稽核缺直鏈與來源行不符。既有帳本的待定與失效項仍由補審佇列處理。線上可讀性、證據類型與語意重複由人查核。

## 實測

以 634 個案例檔的隔離副本重播 12 月 3 日公共交通批次。輸入六筆原有人工判定，工具擷取七個雜湊並定位六個來源行。生成檔與既有帳本逐位元一致。移除該批次的隔離副本為 28 筆有效合格，放回重建檔後為 34 筆。單次擷取 0.058 秒、產生及驗證 0.066 秒，未計人工審閱時間。回歸測試涵蓋 2,000 檔案例樹、混合判定、來源行歧義、撞鏈、缺直鏈和核閱後內容變動。

## 2,000 筆成長雷達

- **進度**　主要案例頁 634 → 634，增量帳本有效合格 34 → 34，本輪新增 0 筆。全庫合格現值待對帳，距 2,000 至少 1,366 筆。2026-10-22 歷史快照為 370 筆。近三個策展內容批次各新增 6 筆。
- **盲區**　全文命中摘要 260 頁、程式 213 頁、郵件 137 頁，冷鏈與漏損各 0 頁。字面計數可能重疊或漏掉同義詞。優先開拓都市供水漏損告警與維修派工，其次冷鏈運輸異常。
- **下一輪 Mode A**　先找具名供水單位的實際漏損處理紀錄，核對模型訊號、現場確認、修繕派工與所聲稱的結果。冷鏈先查溫度偏離前的預測與調度交接，排除只有固定閾值告警的案例。
