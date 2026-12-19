# OJT 初版部署懶人包

**適用範圍**　這份初版可用 GitHub Pages 做操作展示。多人正式使用需要完成 Supabase 串接，並驗收後端權限。

| 檔案 | 用途 |
|---|---|
| `github-pages/index.html` | 可直接上架的公開示範版。登入、月曆、名冊、紀錄表與匯出均可操作，異動存於目前瀏覽器。 |
| `github-pages/.nojekyll` | 讓 GitHub Pages 直接提供靜態檔。若檔案選擇器隱藏點開頭的檔案，Mac 可按 **Command + Shift + .** 顯示。 |
| `README.md` | GitHub Pages 上架、Supabase 設定和正式上線驗收步驟。 |

原始完整工作檔已另外封存為初版。公開示範版使用示範名稱及紀錄，並移除內部班表入口和自動回傳。部署包的班表視窗可一鍵複製擷取程式碼，也可直接貼上含欄首的測試班表。上架時只上傳 `github-pages/` 內的檔案。

## 1. 用 GitHub Pages 上架示範版

1. 登入 GitHub → **New repository**，名稱可用 `ojt-demo`。要用 GitHub Free 架設 Pages 時，建立 **Public** 倉庫。
2. 解壓 ZIP，進入 `github-pages` 資料夾。到 GitHub 倉庫選 **Add file → Upload files**，將 `index.html` 和 `.nojekyll` 上傳到倉庫根目錄，提交到 `main`。倉庫最外層應直接看得到 `index.html`。
3. 在倉庫的 **Settings → Pages**，選 **Deploy from a branch → main → / (root) → Save**。
4. 在 **Actions** 等 Pages 部署成功，再回 **Settings → Pages → Visit site**。預設網址格式為 `https://<GitHub帳號>.github.io/ojt-demo/`。
5. 用無痕視窗開啟，測試登入、切換月曆及檢視並匯出一份輔導紀錄。示範頁需連線載入 Tailwind CSS；Google Fonts 只影響字型外觀。

| 角色 | 測試帳號 | 密碼 |
|---|---|---|
| 管理者 | `admin` | `0001` |
| 臺長 | `TW` | `0002` |
| 督導 | `SV` | `0004` |
| 主任管制員 | `CC` | `0003` |
| 指導教官 | `CL` | `0101` |
| 學員 | `YC` | `1001` |

示範帳密包含在 HTML 裡，供任何訪客測試。正式名冊、輔導資料及備份一律留在受控環境。示範版各瀏覽器的資料彼此獨立，清除網站資料後會恢復內建的示範資料。

[GitHub Pages 設定文件](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 2. 建立 Supabase 測試環境

1. 在 Supabase Dashboard 建立 `ojt-staging` 專案。GitHub 使用**另一個私人倉庫**保存正式版程式碼。日後正式環境另建一個 Supabase 專案，和測試資料分開。
2. 在 **Authentication → Providers** 啟用 Email，關閉自助註冊。測試帳號可由專案管理員在 **Authentication → Users** 建立。正式版再接上管理者專用的帳號建立與重設功能。
3. 在 **Authentication → URL Configuration** 設定測試前端的完整 **Site URL**，並將真實使用的邀請、重設密碼回跳網址填入 **Redirect URLs**。只用確切網址，別漏掉網站的子路徑。
4. 在 **Connect** 或專案 **Settings → API Keys** 取得 Project URL 與 **Publishable key**。把這兩項放進正式版前端設定；`sb_secret_...`（或舊版 `service_role`）只能存於受控的伺服器或 Edge Function Secrets。
5. 先建好資料表及 RLS 規則，再將正式版前端接上 Supabase。完成前只用示範資料。**現行 HTML 沒有 Supabase 資料層。填入 URL 和金鑰並不會自動同步資料。**

[Supabase API 金鑰](https://supabase.com/docs/guides/api/api-keys) · [Auth 回跳網址](https://supabase.com/docs/guides/auth/redirect-urls) · [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security)

## 3. 正式版要接上的三個部分

| 部分 | 需要完成的串接 |
|---|---|
| 登入 | 使用 Supabase Auth 儲存密碼、管理工作階段。保留兩碼代字介面時，透過受控的伺服器端流程把大寫代字對應至 Auth 帳號。用 Auth 使用者 UUID 連結學員或教官 ID。正式版首次登入限制由後端執行，完成改密碼前不開放業務資料。 |
| 資料 | 將 `loadState / saveState` 的瀏覽器存取改為分表讀寫。建議資料表為 `profiles`、`trainees`、`instructors`、`assignments`、`counseling_records`、`supervisor_comments`、`events`、`shift_entries`、`settings`。用 UUID 記錄撰寫者。 |
| 權限、備份 | 在每張業務資料表開啟 RLS，對 SELECT、INSERT、UPDATE、DELETE 分別驗收。角色由後端維護。帳號管理、備份還原及資料移轉限定管理者；瀏覽器收到的資料僅限當前角色可讀的範圍。正式匯入只移轉業務資料，舊 HTML 的帳密不匯入。 |

臺長的長官批示獨立於紀錄本文。指導教官寫入時檢查指派、紀錄撰寫者及歸檔狀態。匯出 Word 的按鈕與端點依角色控制；PDF 是瀏覽器列印功能，任何已看得到的資料仍可由使用者自行留存。

[Supabase JavaScript 登入](https://supabase.com/docs/reference/javascript/auth-signinwithpassword) · [Supabase Edge Functions](https://supabase.com/docs/guides/functions)

## 4. 六角色上線驗收

| 角色 | 要登入實測的操作 |
|---|---|
| 管理者 | 帳號與系統設定、名冊批次匯入、備份還原、月曆寫入、紀錄編輯與匯出。 |
| 臺長 | 月曆可寫入，可新增紀錄與填批示，已填紀錄本文只能讀，匯出僅 PDF。系統設定及帳號管理拒絕存取。正式上線前確認紀錄刪除權限，初版將刪除與編輯權限分開。 |
| 督導、主任管制員 | 現役及歷史教官、學員與紀錄可讀，月曆可讀，紀錄僅 PDF。 |
| 指導教官 | 已指派學員可新增紀錄，可改自己撰寫的紀錄。他人紀錄與歷史學員資料僅供檢視，月曆可讀。 |
| 學員 | 可查看自己的在訓紀錄並匯出 PDF，可讀月曆。其他人的紀錄與歷史資料拒絕存取。 |

- 用不同使用者及未登入狀態直接測試 API。介面隱藏按鈕之外，確認直接讀寫不該看到的資料也會被後端拒絕。
- 用兩台裝置登入不同測試角色，確認更新能同步，且雙方看到的範圍符合角色。
- 測試首次改密碼、密碼重設回跳、Word／PDF 及管理者備份還原。完成後，才以正式 Supabase 專案設定部署到單位核准的網站環境。
- 保留一筆已驗收的 Git 提交或發布標籤。前端異常可回退到該版本，資料庫變更則用對應的移轉與備份處理。

這份懶人包提供可部署的示範檔與正式版串接規格。正式版的 Supabase API、RLS 政策與資料移轉尚待實作及驗收。
