# UC-729：把停產的 Meta Portal 改成 Muse 的客廳螢幕：喚醒詞在裝置端、代理呼叫螢幕指令顯示地圖與晨報，客廳的「核准」鍵只准小事

- 情境：生活
- 標籤：智慧家庭、語音、裝置、人工審批、開源
- 網站標題：抽屜裡的舊 Portal 變成 Muse 的家：說「Hey Muse」就通話，代理自己把地圖、提醒、照片推上螢幕，花錢與寄信仍回手機核准
- 一句話用途：法國作者（X：@ipeach_media，倉庫 THATMUCH/Muse_portal）自述把 10 吋 Meta Portal 改成 Muse 的家用終端：以 Kotlin 移植部分 Muse Gadget SDK，裝置端跑「Hey Muse」喚醒詞，可語音或視訊通話（不傳出 Portal 鏡頭畫面）；螢幕宣告一組指令讓代理自己呼叫（顯示圖片／網頁、推播橫幅、兩鍵核准、相框照片、自建資訊流、計時器、夜間模式），並訂下家規：客廳任何人都按得到的「核准」只用於小事，金錢、傳訊與刪除仍要手機確認。Apache-2.0 開源、非官方。
- 核心目標：讓個人代理從手機聊天視窗變成家中可直接說話、會主動顯示資訊的螢幕，同時把共用螢幕的核准風險限縮。
- 分類／標籤：代理專用家用螢幕／裝置指令當工具／共用裝置的權限分級
- 目標使用者：有閒置 Meta Portal、會用 Android Studio 與 ADB 的 Muse 使用者
- 實作門檻：進階開發
- 工具：Meta Muse（Gadget SDK、手機 App 藍牙配對、SDK token）／Meta Portal 10"（Android 10、ADB）／Android Studio、JDK 17、NDK
- 首次收錄／最近查證：2026-11-29 08:50（台灣時間）
- 證據狀態：`author-demo`（作者 X 文章自述＋公開倉庫 README 已讀、未安裝；作者自評核心功能在實機測過，部分螢幕指令仍用示範資料，藍牙等只做單元測試）
- 是否獨立重現：否

## 輸入與預期輸出

- 輸入：一台 Meta Portal 10"（開 ADB）、Muse 帳號與 SDK token（在裝置上輸入、以 Android Keystore 加密保存）、本人的照片或資料來源。
- 輸出：常駐首頁（時鐘、天氣、Muse 頭像、最多四個快捷鍵、計時器）；代理推上來的地圖、橫幅、資訊流卡片、相框照片與兩鍵核准問題。

## 來源版本

### 來源A：@ipeach_media／X 文章（英文）＋GitHub 倉庫

- 原始網址：[I turned a discontinued Meta Portal into a home for my AI agent](https://x.com/ipeach_media/status/2126591213700583713)（X 文章〈I gave my AI agent a screen, a voice, and a place in my living room〉），2026-11-28 08:17 UTC（台灣時間 16:17）；原文語言：英文（作者稱介面與程式註解為法文）。倉庫 [github.com/THATMUCH/Muse_portal](https://github.com/THATMUCH/Muse_portal)，建立於 2026-11-27 23:16 UTC，Apache-2.0。本庫讀了文章全文與倉庫說明，以下摘要（翻譯改寫）。
- 取得內容（翻譯摘要，非全文）：
  1. 背景：作者讓 Muse 管一個月的數位生活（每天早上整理信件、看兩份行事曆、準備日報、追出差與截止日、協助剪片），但它只活在聊天視窗裡。
  2. 首頁與通話：一鍵或說「Hey Muse」開始語音／視訊通話，Muse 的頭像顯示在螢幕上，靜默或說再見自動結束；回覆同時以文字顯示並朗讀，可傳照片給 Muse 看。
  3. 螢幕是代理可用的工具：`display.show_images`／`display.show_page`（全螢幕圖片、地圖、網頁、圖表）、`display.notify`（橫幅：交通中斷、截止日、提醒）、`display.ask`（「核准／拒絕」兩個大按鈕）、`frame.set_photos`、`feed.set`、`home.set_shortcuts`、`apps.*`（沙箱小應用）、`timer.*`、`audio.volume`、`display.night_mode`；`camera.capture` 與藍牙預設關閉，每次使用都要在螢幕上點核准。
  4. 實際一晚：點「Morning brief」顯示隔天天氣與地鐵週日停駛警告；通話中問附近餐廳，地圖與路線出現在螢幕；請它從旅行相簿挑十張放進相框輪播。
  5. 技術：純 Kotlin 核心（配對、工作階段、聊天、通話、裝置指令）＋Android 外殼；喚醒詞偵測是 SDK 原生碼、在裝置上跑，聽到喚醒詞前不送出音訊；從 Muse 手機 App 以藍牙配對、加密工作階段，前景服務自動重連並更新 token；視訊通話不傳 Portal 鏡頭畫面。Gadget 讀不到 Muse App 內的資訊流，所以由 Muse 自己組資訊流再用 `feed.set` 推送。
  6. 安全規則：客廳螢幕是共用的，「核准」按鈕任何人都點得到且未驗證身分，所以 Portal 只核准小事，金錢、傳訊與刪除仍要在手機確認；Muse 寫的頁面與小應用跑在無網路的 WebView，不開放 shell、檔案或麥克風控制給代理；不需解鎖 bootloader、不移除系統 App。
- 作者報告結果：配對、通話、喚醒詞、文字與語音回覆、重開機或當機後的 kiosk 重啟已在實機測過；部分螢幕指令仍用示範資料；其他 Portal 型號未知；若 Meta 改服務可能失效。
- 缺口：Gadget SDK 的官方授權條件與 SDK token 取得方式本庫未核；倉庫星數很少、無第三方回報。

## 建議操作流程（依來源A整理；本庫未實測）

1. 確認裝置型號與系統版本符合倉庫說明，開啟 ADB（Portal 每次重開機會關閉）。
2. 依 README 以 Android Studio 建置安裝；在裝置上輸入 SDK token，不寫進程式或倉庫。
3. 用 Muse 手機 App 以藍牙配對，先測喚醒詞與語音通話。
4. 再開放螢幕指令；鏡頭與藍牙維持關閉，必要時才逐次核准。
5. 先寫好家規：共用螢幕上的「核准」只限哪些小事，其餘一律回手機確認。

## 可複製提示詞（本庫原創，未實跑）

> 你可以使用客廳螢幕的指令。每天早上 7:00 用 `display.notify` 推一則橫幅：今天天氣與通勤異常；有截止日在 48 小時內也推。需要我決定的小事（例如要不要延後提醒）可以用 `display.ask`；凡是付款、傳訊給別人、刪除資料，只能在我的手機上問，不要用螢幕上的核准鍵。不要開啟鏡頭或藍牙。

## 所需連接、權限與限制

- 非官方專案：依賴 Muse Gadget SDK 與 Portal 現況，服務變更可能失效。
- 共用螢幕的核准不驗證身分，家中其他人或訪客都按得到；高風險動作必須另走手機確認。
- 喚醒詞在裝置端偵測，但喚醒後的音訊仍會送往服務端。
- 不推定 Grok Bot 或 ChatGPT dots 有相同的硬體 SDK。

## 驗收與可重現性

- 可驗收：未說喚醒詞前沒有音訊外送（可觀察網路流量）；視訊通話不傳鏡頭畫面；高風險請求不出現在螢幕核准而是手機；重開機後 kiosk 自動回來。
- 本庫未重現。

## 去重與版本紀錄

- 2026-11-29 08:50（台灣時間）新增。UC-486 是用 Muse Gadget SDK 的 Linux 版以專用帳號操作本機 Blender；本案是把舊家用螢幕改成代理的常駐顯示與語音終端，並處理共用螢幕的核准分級，另立案。
