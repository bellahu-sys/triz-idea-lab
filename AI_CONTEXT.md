# AI_CONTEXT.md — 多 AI（Claude / Gemini / Meta）協作開發速查卡

> **給接手的 AI**：讀完這份文件（< 1,500 tokens）即可掌握全系統架構，**不需先全文讀取 `TRIZ創意設計資料庫.html` 或任何大型 `.js` 資料檔**，請用搜尋／區段讀取以節省使用者額度。

---

## 1. 不可違反的鐵則（Hard Rules）

0. **個資不進儲存庫**：這是公開儲存庫，不可寫入任何真實個資（含內建名單、預設值、範例、訪談內容）；完整規則見 `AGENTS.md` 最上方。
1. **老師範本 100% 不可破壞**：所有鎖定範本（`locked: true`，`id` 以 `ref-` 開頭）位於 `內建範本資料.js`，不可修改其欄位鍵名或刪除範例內容；`paperOrig` 模板須保持 `PAPER_ORIG_KEYS` 原始順序。
2. **舊專案資料完全相容**：不可更改既有模組的 `key` 或欄位 `k`（使用者資料存在 `localStorage['triz_db_v1']` 與 Supabase `triz_projects`）。
3. **純前端零編譯、同層部署**：維持雙擊 `TRIZ創意設計資料庫.html` 離線與 GitHub Pages 皆可直接開啟；所有 `.js` 必須放在同一層目錄，不可引入需要打包工具（npm/webpack）的相依套件。
4. **語法防呆**：JS 字串內換行一律用 `\n`（不可在單／雙引號內直接斷行）。改完務必做 JS 語法檢查。
5. **不編造資料**：矛盾矩陣（`MATRIX_SEED`）、專利件數、科學效應或老師講義內容不可憑空捏造。
6. **多 AI 輪流協作（Claude／Antigravity 等）**：同一時間只讓一個 AI 改。開工前先 `git pull` 取得最新版；改動放在新分支（例：`feat/簡短說明`），完成後開 Pull Request 由使用者合併，或確認無人同時在改後再推到 `main`。**禁止 force push**，禁止用舊版整份覆蓋檔案。收工前一定要 commit＋push，並在 `TRIZ創意設計資料庫_共用改版指南.md` 版本紀錄補一列（日期、哪個 AI、改了哪些函式與檔案、下一步）。

---

## 2. 檔案分工總覽（v3.0 已瘦身，主檔體積減半）

| 檔案 | 角色 | 是否常改 | 掛載全域變數 |
| :--- | :--- | :---: | :--- |
| `TRIZ創意設計資料庫.html` | 主程式 UI、6 階段流程、48 模組定義、專案多方案版本、AI 接力包、Supabase 同步（~420 KB） | 改功能才動 | 內聯 `<script>` |
| `內建範本資料.js` | 穩步復健鞋範例＋13 份老師鎖定範本（~102 KB） | 新增老師範本才動 | `window.createBuiltinRefs(ctx)` |
| `機構圖鑑索引.js` | 1,700 機械機構索引與辭典（~236 KB） | 幾乎不動 | `window.KB_MECH` |
| `機構圖-第1部.js`～`第3部.js` | 機構圖鑑 Base64 圖檔與英文原文（按需動態載入） | 幾乎不動 | `window.KB_IMG`, `window.KB_EN` |
| `40發明原理資料庫.js` | 40 原理圖文＋中英對照＋6 張商業桌遊卡 | 改原理內容才動 | `window.KB_PRINCIPLES_40`, `window.KB_PRINCIPLES_40_CARDS` |
| `科學效應庫.js` | 牛津創意 168 筆科學效應 | 改效應才動 | `window.KB_EFFECTS` |
| `兒童創意50問資料庫.js` | 10 大類 50 題創意問句 | 改問句才動 | `window.KB_KIDS_50` |
| `OneNote整合資料.js` | OneNote 設計／配色／版型／CIS／AI 工具包（19 筆）＋一鍵匯入 2 主力專案／34 則點子 | 新增 OneNote 索引才動 | `window.KB_ONENOTE_TOOLS`, `window.ONENOTE_IMPORT_BUNDLE` |
| `BH思維整合資料.js` | BH 思維待整合 PDF（208 頁）整理：點子庫匯入（45 則）、13 份鎖定範本（`ref-bh-*`，含七十七發明原則）、參考資料庫「BH 思維工具」17 張卡、思考方法 6 個 | 新增 BH 範本才動 | `window.BH_IMPORT_BUNDLE`, `window.createBhRefs(ctx)`, `window.KB_BH_TOOLS`, `window.BH_THINK_METHODS` |
| `手機速記.html`＋`manifest.webmanifest`＋`sw.js` | 手機版（v4.4）：記錄點子／素材、Android 分享進來、唯讀閱讀專案。只寫雲端 `__mobile__` 列（captures 只增不改），主檔 `pullRemote`→`mergeMobileCaptures`→`applyCapture` 放入並記 `db.mobileSeen`；閱讀時從主檔字串讀 `const MODULES = [`、`const STAGES = [`（請保持這兩個開頭與結尾 `\n];` 的寫法） | 改手機功能才動 | 獨立頁面 |
| 手機顯示設定（在主檔 `function renderPhoneSettings(`） | 存雲端 `__phone__` 列的 `data.phone`（on、capture、hideProjects、hideGroups），由 `手機速記.html` 讀取；手機打開主檔會轉到 `手機速記.html`。`__phone__` 不是專案，讀寫專案時要略過 | 改手機功能才動 | 無 |
| `cloud-login.js`、`lib-supabase.js`、`雲端上鎖.sql` | 雲端登入（v5.11）：完整版和手機速記共用 `Cloud`；`sbFetch`／`sb` 都要帶登入憑證，沒登入丟出 `code: 'login'`。登入狀態用 Supabase 預設名稱存在瀏覽器，同網域的資料庫可共用，不可改名。SQL 只放行 `app_admins` 名單，不可再寫「全部開放」或開放給 `anon`；填好 email 的內容不可存回來 | 改登入才動 | `window.Cloud`、`window.supabase` |
| `materials-pick.js` | 待用素材（v5.11）：讀「素材收藏」（design-db 的 Supabase）裡用途含 TRIZ 的素材，「加入」時先在素材的 `used` 記錄用在哪個專案，再用 `applyCapture` 放進專案。素材格式看 design-db 的 `materials.js` `clean()` | 改待用素材才動 | `window.MatPick` |

---

## 3. 產品設計 6 大階段與 48 模組對照表

- **① 問題與情境**（`s1`）：`why`★、`empathy`★、`chain`★ ｜ 進階：`xy`（v3.6 限制條件分析 X×Y）
- **② 發想與選題**（`s2`）：`nine`★、`pool`★、`select`★ ｜ 進階：`grid`, `screen25`, `cdp`, `senses`（v3.6 六感分析，已接送進點子池）, `swot`, `scan`, `cluster`, `ipc`, `tem`
- **③ 主題定義與盤點**（`s3`）：`opp`★、`isq`★、`competitor`★ ｜ 進階：`isq2`, `standard`, `patent`, `blueprint`, `datamap`, `privacy`
- **④ TRIZ 分析與解題**（`s4`）：`fa`★、`cca`★、`keyprob`★、`tc`★、`pc`★、`solutions`★、`ideal`★（已前移至此收斂！） ｜ 進階：`cem`, `sufield`（v3.6 質場分析與 76 標準解）
- **⑤ 結構造型與模型**（`s5`）：`concept`★、`build`★、`spec`★、`color`★、`proto`★（v3.0 新增） ｜ 進階：`bom`
- **⑥ 平面視覺與發表**（`s6`）：`appeal`★、`graphic`★（v3.0 新增）、`express`★、`conclusion`★
- **⑦ 市場行銷**（`s7`，v5.6 新增）：`stp`★（目標市場與定位）、`mix4p`★（行銷組合 4P）、`launch`★（上市推廣計畫）、`feedback`★（使用者回饋與改版）
- **⑧ 參賽作品**（`s8`，v5.7 新增）：`works`★（參賽作品：作品資料、參賽紀錄、檔案、評審意見） ｜ 進階：`contest`（競賽準備，v5.7 從 ⑥ 移來，key 不變）
- **★ 思路與素材**（`common`）：`insight`★、`media`★ ｜ 進階：`refnote`（v3.6 講義原文照錄）

（標註 `★` 為 `CORE_KEYS` 核心主線模組；其餘為進階選配，可在各階段一鍵增減。）

---

## 4. `TRIZ創意設計資料庫.html` 關鍵函式搜尋關鍵字

改版時直接 `rg` 以下錨點即可精準定位，不必整檔讀入：
- 樣式區：`/* ---- 6 階段產品設計主線導覽與多 AI 接力包 ---- */`
- 階段與核心定義：`const STAGES =`
- 跨模組帶入按鈕：`const PULLS =`
- 48 個模組 Schema：`const MODULES =`
- 專案範本組合：`const TEMPLATES =`
- 舊專案升級遷移：`function migrate()`（目前最新旗標 `_v23`，自動關聯舊 `designId` 為子方案）
- 專案專屬點子池與多方案版本（v3.5）：`function renderVariantBar(`（頂部母專案＋多方案切換列）、`function spawnVariantDlg(`（從點子池套用模版開新方案）、`function movePoolItems(` / `function movePoolItemDlg(`（點子歸戶搬移）、`function renderPool()`（依專案分組之「點子歸戶總管」）
- 多 AI 接力引擎：`const AI_ROLES =`、`function openAiHandoffDlg(`（單一專案設計接力 4 分頁：討論接力／`buildAiFillPrompt` 跨 AI 自動填表指令／`extractJsonBlockFromAi`＋`buildAiFillPlan`＋`applyAiFillPlan` 預覽與安全寫入／記錄結論）、`function quickCaptureDlg(`＋`function buildCrossDomainPrompt(`（v3.9 跨領域靈感轉譯器：一鍵產生指令＋貼上預覽寫入靈感素材／思路紀錄／點子池）、`function renameProjectDlg(`（側邊欄專案快速改名）、`function openSystemAiHubDlg(`（全域系統改版＋跨專案交接中心）
- 6 階段流程條與目錄：`function renderHome()`（Word 樹狀階層目錄：項次｜獨立分類欄｜專案名稱＋縮排子方案＋主題分類篩選列）、`function importOneNoteBundle()`、`function importBhBundle()`、`function renderStageBar(`、`function openStageToolsDlg(`
- 深度思考閱讀模式（v4.0；v4.8 起可直接編輯；v5.0 起一次只顯示一頁）：`function renderRead()`（v5.0 起專案資訊、方案切換與閱讀選項在主畫面上方 `projPanel`，左側欄 `renderSide` 只放模組目錄；閱讀時左側點哪一頁就只顯示那一頁）、`function readEditable(`（閱讀時點文字就地編輯）、`function modNeedsFullEdit(`（v5.5 起統一在閱讀頁編輯，只有自訂區塊的頁面才進完整編輯頁）、`function renderDigestCard(`（30 秒重點總覽卡）、`function quickThinkNoteDlg(`（邊讀邊記想法存入思路紀錄／點子池）、`function startReadTts(`（中文語音朗讀）、`function exportReadWord(`（好讀排版 Word 閱讀稿）
- HTML 動態簡報（v5.8）：`const DECK_CSS`（版型、風格、動畫）、`function deckPlayer()`（以 toString 寫進產出的簡報檔執行，不可引用主檔其他函式；含翻頁、編輯、錯字檢查 `TYPO`／`SIMP`）、`function deckHtml(`、`DECK_THEMES`、`DECK_MOTIONS`、`deckHtmlCard`；內容來自 `deckOutline(`
- 參考資料庫各分頁：`renderKb()`、`kbEffects()`、`kbPrinciples40()`、`kbKids50()`、`kbOneNoteTools()`、`kbBhTools()`；BH 鎖定範本於 `seedRefs()` 併同 `BH_REF_BUILDERS` 種入

---

## 5. 資料結構 Schema（`localStorage['triz_db_v1']`）

```js
db = {
  projects: [{
    id, name, category?: string, template, kind: 'idea' | 'design',
    parentId?: string, sourcePoolId?: string, verStatus?: '推進中'|'主方案'|'備案'|'現實受限（保留參考）'|'已定案', // v3.5 母專案-多方案版本關聯
    modules: ['why', 'empathy', ...], // 啟用的模組 key 陣列
    m: { [modKey]: { ...fields, [tableKey]: [{ _id, ... }] } },
    locked?: true, example?: true, refGroup?: string, deleted?: boolean,
    createdAt, updatedAt, _v9.._v21: true
  }],
  inbox: [{ text, url, note, at }],
  matrix: { '改善編號|惡化編號': '原則編號清單' },
  thinkMethods: [{ name, q }],
  qbooks: { kids50, teen30 },
  pins: [projId],
  kb: { fav: {}, notes: {}, items: [] },
  devLog: [{ id, date, ai, scope, done, next }], // 系統改版交接日誌（隨 __inbox__ 同步雲端）
  mobileSeen: [captureId], // v4.4 已放入的手機速記紀錄（隨 __inbox__ 同步雲端）
  settings: { sbUrl, sbKey, autoSync, disabled, kbImgUrl }
}
```

---

## 6. 每次改版交接給下一個 AI 前的必做檢查

1. 跑語法檢查（抽出 HTML 內聯 `<script>` 丟 `node --check`，並對有改動的 `.js` 跑 `node --check`）。
2. 在瀏覽器實測：首頁 6 階段地圖、建立新專案、切換 6 階段流程條、開啟「🤖 AI 接力包」、參考資料全部 6 個分頁（含 `兒童創意50問`）、範本庫鎖定狀態。
3. 在 `TRIZ創意設計資料庫_共用改版指南.md` 的版本紀錄表補上一列，簡述改了哪幾個函式與檔案。

> 網頁上的「AI交接紀錄.html」會直接讀取 GitHub 上的 `AGENTS.md`、`AI_CONTEXT.md` 與共用改版指南來顯示；改版紀錄表的欄位名稱請維持不變，新紀錄一律加在表格最後一列。
