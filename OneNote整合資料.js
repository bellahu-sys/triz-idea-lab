/* TRIZ 創意設計資料庫：OneNote 知識庫整合資料（v3.4）
   整理自使用者 2026-12-13 匯出之 OneNote 筆記本目錄（100% 依實際目錄分類，無編造內文）。
   包含兩大區塊：
   1. window.KB_ONENOTE_TOOLS：設計工具包、配色寶典、平面構成、AI 工具包、TRIZ 模板索引（對應階段 ①～⑥）。
   2. window.ONENOTE_IMPORT_BUNDLE：一鍵安全匯入至 TRIZ 資料庫的「2 個主力設計專案＋2 個分類點子池（含 50+ 產品題目與靈感）」。
   部署時請與 TRIZ創意設計資料庫.html 置於同一層資料夾。 */

window.KB_ONENOTE_TOOLS = {
  cats: [
    {id: 'triz', name: 'TRIZ 與發想模板（階段 ①～④）', stage: '階段 ①～④', desc: '收錄自 OneNote《【空白表單】/ TRIZ表格模板》與《【林永禎工作室】》的發想工具、系統分析與解題方法。'},
    {id: 'color', name: '配色寶典與色彩計畫（階段 ⑤）', stage: '階段 ⑤ 色彩', desc: '收錄自 OneNote《【設計工具包】/【配色寶典】》與海報色票參考，供產品 CMF 與平面配色對照。'},
    {id: 'layout', name: '平面構成、版型與字體（階段 ⑥）', stage: '階段 ⑥ 排版', desc: '收錄自 OneNote《【設計工具包】/【設計概念.基本構成】【版型】【字體】【構圖 意境】》。'},
    {id: 'brand', name: '品牌 CIS、包裝與印刷完稿（階段 ⑥）', stage: '階段 ⑥ 包裝印刷', desc: '收錄自 OneNote《【設計工具包】/【CIS企業識別系統】【00 Adobe系列】【01 BH設計作品及筆記】》。'},
    {id: 'ai', name: 'AI 簡報、生圖與 3D 工具（階段 ⑤～⑥）', stage: '階段 ⑤～⑥ AI素材', desc: '收錄自 OneNote《【AI工具包】》的簡報風格咒語、Gem 小助手、生圖／去背／向量／影片與 3D 工具。'}
  ],
  items: [
    /* === 1. TRIZ 與發想模板 === */
    {cat: 'triz', title: 'CDIO 專案全流程範本（構思→設計→實施→營運）', source: '【空白表單】→ TRIZ表格模板',
     tags: 'CDIO,流程,顧客體驗,商業模式',
     summary: '涵蓋 C 構思（相關商品、理想性、九宮格+VIP、典型人物、顧客體驗旅程、同理心地圖）→ D 設計（六感+SCAMPER、六大資源、40 發明原則、衝突分析、演化趨勢、質場+76 標準解）→ I 實施（材料/工具清單、組裝、操作影片）→ O 營運（商業模式、心理程序、行銷影音）。'},
    {cat: 'triz', title: '多元創意發想工具包（形態分析／六頂帽子／635／5W2H）', source: '【空白表單】→ TRIZ表格模板',
     tags: '發想,形態分析,心智圖,六頂帽子,奔馳法,六三五',
     summary: '包含：形態分析法、心智圖、5W2H 正反合、九宮格（宋／林版）、六頂思考帽、奔馳法（SCAMPER）、635 默寫法、六感設計、產品洞察設計法、傾聽顧客聲音（VOC）、問題階層分析。'},
    {cat: 'triz', title: 'TRIZ 進階系統工具（37 條演進線／S 曲線／質場與 76 標準解／ARIZ）', source: '【空白表單】→ TRIZ表格模板｜【林永禎工作室】→ 01 MARTIZ課程',
     tags: '演進線,S曲線,標準解,物場模型,ARIZ,特性轉移',
     summary: '包含：37 條演進線、S 曲線與產品生命曲線、理想結果路徑圖、質場分析＋76 標準解（第 1～5 級物場模型建立／增強／巨微觀／檢測）、特性轉移與裁剪、日本 F-term 專利分析、ARIZ 演算法。'},
    {cat: 'triz', title: '顧客心理與商業轉換工具（銀髮族心理程序／AIDAS）', source: '【空白表單】→ TRIZ表格模板｜【產品設計】→ 00 銀髮設計',
     tags: 'AIDAS,銀髮族,心理程序,商業模式,退場機制',
     summary: '包含：銀髮族顧客心理程序、顧客心理程序 AIDAS、商品優缺點分析（梁老師）、商業模式與退場機制，適合銜接產品訴求與上市定位。'},
    {cat: 'triz', title: '功能固著破除與 40/77 發明原則長照實戰案例', source: '【林永禎工作室】→ 00 國際萃思_教案',
     tags: '功能固著,盒內思考,40發明原則,77原則,長照案例',
     summary: '包含：林永禎教授「盒內思考創新法」、功能固著破除（不要總認為筷子只能吃飯）、油漆桶功能分析、40 發明原則案例反推整理、浴室與長照場域練習題、問題思考 12 問。'},

    /* === 2. 配色寶典與色彩計畫 === */
    {cat: 'color', title: '基礎配色知識與七大配色技巧', source: '【設計工具包】→【配色寶典】',
     tags: '色相環,對比色,相近色,主味隱味,配色技巧',
     summary: '包含：色相環基礎、7 大配色技巧、色環五大配色技巧、「主味＋隱味」配色法、常見對比與相近配色、馮宇《建立自己的色彩品味資料庫》、101 組配色方案。'},
    {cat: 'color', title: '系統色票圖鑑（基本色 A / 協調色 B / 四季多色 C / 經典 D）', source: '【設計工具包】→【配色寶典】',
     tags: '色票,春夏秋冬,紅橙黃綠藍紫,寧靜藍,櫻花粉',
     summary: '完整分類共 58 頁：單色系（紅／櫻花粉／橘／黃／綠／藍／寧靜灰藍／紫）、A 基本色（A-1～5）、B 協調色（無色彩＋六色）、C 四季多色（春／夏／秋／冬各 6 組）與 D 經典配色。'},
    {cat: 'color', title: '實務取色工具與長照／海報調色參考', source: '【設計工具包】→【設計工具包】＆ 01 BH設計作品及筆記',
     tags: '照片取色,Google Art Palette,海報色票,長照藍色系,原住民配色',
     summary: '包含：照片取色工具包、Google Art Palette 藝術品色調查詢、簡報 9 種好看配色、長照藍色系／橙色海報調色、桌牌調色、原住民配色與文化元素參考。'},

    /* === 3. 平面構成、版型與字體 === */
    {cat: 'layout', title: '形式美法則與黃金比例構圖觀念', source: '【設計工具包】→【設計概念.基本構成】＆【構圖 意境】',
     tags: '形式美,黃金比例,知白守黑,平面構成,立體構成,構圖',
     summary: '包含：形式美筆記整理（153 條法則）、十大審美規律、黃金比例運用、「知白守黑」留白技巧、平面構成與立體構成原理、造型與空間檢核表（BH 設計手冊）、紅牆構圖與打光技巧。'},
    {cat: 'layout', title: '13 種常見版型與多圖排版技巧', source: '【設計工具包】→【版型】＆ BH設計手冊待整理',
     tags: '版型,版式結構,視覺流程,多圖排版,Freestyle',
     summary: '包含：13 種常見海報／簡報版型、廣告設計版式結構圖、視覺流程決定版面資訊傳遞、17 個圖片排版實用技巧、多圖簡報排版方法（BFA 簡報）、《平面設計吸引力》讀書重點。'},
    {cat: 'layout', title: '品牌形象形容詞與設計語彙辭典', source: '【設計工具包】→【設計概念.基本構成】＆ BH設計手冊',
     tags: '形容詞,動詞列表,品牌形象,插畫風格,設計理念',
     summary: '包含：描述品牌形象的 24 個形容詞、告別抽象話的 18 個設計專業術語、10 種常用插畫風格、動詞列表（做功能分析與寫設計理念必查）、如何寫「設計理念」。'},
    {cat: 'layout', title: '商用免費中文字體與書法字型庫', source: '【設計工具包】→【字體】',
     tags: '字體,書法字體,Google Fonts,毛筆字,粉筆字,文字排版',
     summary: '包含：17 個必收藏中文字體、Google Fonts 漢字篇、10 款／25+ 款免費商用書法與毛筆字體、粉筆與蠟筆字體推薦、文字排版的 6 種要素。'},

    /* === 4. 品牌 CIS、包裝與印刷完稿 === */
    {cat: 'brand', title: 'CIS 企業識別與 VIS 視覺規範建立流程', source: '【設計工具包】→【CIS企業識別系統】＆ Logo 設計',
     tags: 'CIS,VIS,Logo,識別手冊,標準字',
     summary: '包含：CIS 與 VIS 設計完整作業流程（奇創形象策略）、長照識別系統手冊範例、Logo 對稱形式運用、AI 零基礎設計 Logo 教學、圓形圖示變化分析、蒙恩設計樹狀圖。'},
    {cat: 'brand', title: '實體製作物尺寸、海報與包裝盒實務筆記', source: '【設計工具包】→ 包裝盒 / 海報設計 / 01 BH設計作品及筆記',
     tags: '包裝盒,海報尺寸,易拉展,桌牌,立牌,證書,胸章',
     summary: '包含：包裝盒結構參考、海報尺寸與價格表、PDF 海報分割列印法、18 個海報常用技巧、易拉展（8 技巧與尺寸價格）、桌牌／A4 立牌／感謝狀／證書／團體服／胸章製作筆記。'},
    {cat: 'brand', title: 'Adobe Illustrator / Photoshop / InDesign 完稿與印刷筆記', source: '【設計工具包】→ 00 Adobe系列',
     tags: 'Illustrator,Photoshop,InDesign,印刷完稿,ibon列印,單位換算',
     summary: '包含：Illustrator 完整 12 步驟（從環境、字型、色票到印刷完稿）、客製化專屬字型、PS 雙色調與一鍵去背／遮色片、InDesign 繪本與精裝書 DIY、7-11 ibon 列印不縮小設定、px 轉 cm 速算公式（×0.0264）。'},

    /* === 5. AI 簡報、生圖與 3D 工具 === */
    {cat: 'ai', title: '簡報視覺風格召喚咒語（32 種風格＋10 大佈局積木）', source: '【AI工具包】→【簡報AI】＆【全局視覺風格規範】',
     tags: '簡報風格,NotebookLM,佈局積木,YAML模板,風格複刻',
     summary: '包含：32 種視覺風格召喚咒語辭典、10 大專業佈局積木、YAML 施工圖與一鍵生成簡報填空模板、NotebookLM 簡報重組與資訊圖表 2.0、複刻圖片視覺風格提示詞（JSON 結構化）。'},
    {cat: 'ai', title: '自訂 Gem 小助手系統指令集（海報工廠／腳本師／風格分析）', source: '【AI工具包】→【Gem提示詞】',
     tags: 'Gem,招生海報AI工廠,簡報風格分析器,NotebookLM腳本師',
     summary: '包含：招生海報 AI 工廠系統指令、用 AI 打造爆款海報神器 Gem、NotebookLM 全能腳本師、圖片風格分析及教案腳本生成器、專業簡報結構與視覺轉錄指令。'},
    {cat: 'ai', title: 'AI 生圖、向量轉檔、去背與免費圖庫百寶箱', source: '【AI工具包】→ AI軟體教學 / 【綜合】＆ Google AI',
     tags: 'Dreamina,Recraft,Whisk,Firefly,SVG,去背,Unsplash,免費Icon',
     summary: '生圖與合成：Dreamina、Google Whisk / Flow、Adobe Firefly；向量與轉檔：Recraft.ai、JPG 轉 SVG；去背去浮水印：Adobe Express、Remove.bg、Magic Eraser；免費圖庫與 Icon：Unsplash、Pexels、Pixabay、Freepik、30 個免費 Icon 站。'},
    {cat: 'ai', title: '3D 建模與 AI 影音發表工具', source: '【設計工具包】→ 3D繪圖｜【BH個人】→ 3D設計｜【AI工具包】→ AI軟體教學',
     tags: '3D生成,Fusion360,SketchUp,Google Vids,Premiere,AI配樂,Canva',
     summary: '3D 與模型：3D 生成 AI、Fusion 360 教學、SketchUp 插件（1001bit／圓角階梯）、操作流程與模型解構；簡報與影片發表：Canva、Gamma、Google Vids、CapCut 數位人、Hedra、AI 音效與配樂生成。'}
  ]
};

window.ONENOTE_IMPORT_BUNDLE = {
  /* 2 個已有 30～45 頁深度的 OneNote 主力設計專案（建為設計專案，保留原章節脈絡供對照補填） */
  projects: [
    {
      id: 'onenote-proj-makeup-pen',
      name: '彩妝取色筆（OneNote 45 頁整併）',
      template: 'product6',
      kind: 'design',
      modules: ['why', 'empathy', 'chain', 'nine', 'pool', 'select', 'opp', 'isq', 'competitor', 'fa', 'cca', 'keyprob', 'tc', 'pc', 'solutions', 'ideal', 'concept', 'build', 'spec', 'color', 'proto', 'appeal', 'graphic', 'express', 'conclusion', 'insight', 'media'],
      m: {
        opp: {
          idea: '運用特性轉移與仿生變色原理（變色龍／魷魚／變色花），開發可即時取色並調色的智慧彩妝取色筆與系列應用',
          target: '愛美人士、日常快速上妝族群、專業彩妝與特殊造型使用者',
          background: '【資料來源】整理自 OneNote《【產品設計】→ 彩妝取色筆》（原共 45 頁，在空白表單／產品設計／銀髮設計重複存了 3 份，建議統一在此專案推進）。\n【原 OneNote 已完成章節對照】：00 摘要與市場趨勢、01 情境選擇與 ISQ、02 運作機制與解題方向、03 關鍵技術（特性轉移）、04 操作流程與元件功能、05 功能模型示意圖（特轉＋裁剪）與競品專利、06 因果鏈、07 理想性與價值分析、11 退場機制／實作測試／意境營造、12 商業合作模式。',
          purpose: '將 OneNote 45 頁分散的研究成果收斂進 6 大階段主線，從 4 個衍生概念中定案 1 個主力產品並完成模型驗證與平面包裝設計。'
        },
        solutions: {
          items: [
            {_id: 'on-mp-1', name: '概念 1：易容粉底＋卸妝＋眼線整合', principle: '', desc: '源自 OneNote《【概念設計1_易容粉底+卸妝+眼線】》：整合上妝、修飾與卸妝功能。'},
            {_id: 'on-mp-2', name: '概念 2：仿生色素細胞變色機制', principle: '', desc: '源自 OneNote《【設計概念2_色素細胞】》：借鏡變色龍、變色花與魷魚變色原理，搭配色彩感測器。'},
            {_id: 'on-mp-3', name: '概念 3：色彩秋波（光學／色彩變化）', principle: '', desc: '源自 OneNote《【概念設計3_色彩秋波】》：以取色筆結合光學與色彩變化展現妝效。'},
            {_id: 'on-mp-4', name: '概念 4：易容口罩', principle: '', desc: '源自 OneNote《【概念設計4】易容口罩》：延伸至穿戴遮覆領域的色彩／造型變化應用。'}
          ]
        },
        media: {
          rows: [
            {_id: 'on-mp-m1', title: 'OneNote 原檔：參_變色龍／變色龍變色原理2', url: '', note: '位於 OneNote《【產品設計】→ 彩妝取色筆》', date: '2026/12/13'},
            {_id: 'on-mp-m2', title: 'OneNote 原檔：參_變色花／原理：魷魚變色', url: '', note: '位於 OneNote《【產品設計】→ 彩妝取色筆》', date: '2026/12/13'},
            {_id: 'on-mp-m3', title: 'OneNote 原檔：參_色彩感測器／參_智能取色筆', url: '', note: '位於 OneNote《【產品設計】→ 彩妝取色筆》', date: '2026/12/13'}
          ]
        },
        insight: {
          items: [
            {_id: 'on-mp-i1', title: '【OneNote 整併提醒】此題目原在 OneNote 重複出現 3 次', date: '2026/12/13', status: '待驗證', method: '',
             trigger: '2026-12-13 OneNote 目錄盤點',
             finding: '「【特性轉移】彩妝取筆」同時存在於【空白表單】、【產品設計】與【產品設計 / 00 銀髮設計】三處（各 45 頁）。',
             decision: '後續修改與推進統一以本網頁專案為主軸，OneNote 只保留 1 份當原始圖文倉庫即可。', extend: ''}
          ]
        }
      }
    },
    {
      id: 'onenote-proj-pm25-mask',
      name: 'PM2.5 森呼吸口罩（OneNote 31 頁整併）',
      template: 'product6',
      kind: 'design',
      modules: ['why', 'empathy', 'chain', 'nine', 'pool', 'select', 'opp', 'isq', 'competitor', 'fa', 'cca', 'keyprob', 'tc', 'pc', 'solutions', 'ideal', 'concept', 'build', 'spec', 'color', 'proto', 'appeal', 'graphic', 'express', 'conclusion', 'insight', 'media'],
      m: {
        opp: {
          idea: '結合仿生呼吸原理與 TRIZ 演進趨勢的「PM2.5 森呼吸口罩」（含生物口罩／強化玻璃景觀概念）',
          target: '空污環境下的通勤族、呼吸道敏感族群與高齡長者',
          background: '【資料來源】整理自 OneNote《【產品設計】→ 01.PM2.5 森呼吸口罩》（原共 31 頁，在產品設計與 03 BH拆分練習各有一份）及《【林永禎工作室】→ 創意設計 / PM2.5_生物口罩》。\n【原 OneNote 已完成章節對照】：00 基本分析（人事時地物）、01 機會辨識與因果鏈、02 口罩系統描述、03 系統分析／功能分析／SWOT、04 競品分析與市售商品優缺點、05 問題求解、06 設計概念（可能性組合、日本 F-term、37 條演進、設計角度、功能導向、科學效應、仿生取代呼吸系統、退場機制）。',
          purpose: '把原本 31 頁的發散分析透過「理想性評估」收斂成具體結構規格，推進至階段 ⑤ 模型驗證與階段 ⑥ 包裝平面設計。'
        },
        solutions: {
          items: [
            {_id: 'on-pm-1', name: '仿生取代呼吸系統過濾概念', principle: '', desc: '源自 OneNote《仿生_取代呼吸系統》與《PM2.5_生物口罩》。'},
            {_id: 'on-pm-2', name: '森呼吸罩：透明強化玻璃景觀視野設計', principle: '', desc: '源自 OneNote《【森呼吸罩】強化玻璃景觀》：兼顧防護、表情溝通與視覺開闊感。'}
          ]
        },
        insight: {
          items: [
            {_id: 'on-pm-i1', title: '【OneNote 整併提醒】原本已做到 06 設計概念，下一步直接進「理想性評估→模型」', date: '2026/12/13', status: '待驗證', method: '',
             trigger: '2026-12-13 OneNote 目錄盤點',
             finding: 'OneNote 中已累積 31 頁完整前段與 TRIZ 分析（注意在 03 BH拆分練習有重複備份），缺乏後段的模型迭代與平面包裝定案。',
             decision: '將關鍵缺點與解法轉入本專案，走完「理想性評估 → 構造與模型驗證 → 平面包裝」。', extend: ''}
          ]
        }
      }
    },
    /* 2 個「總點子池發想專案」，把 OneNote 裡 40+ 個散落產品題目與靈感乾淨收編，不塞爆 Word 專案目錄 */
    {
      id: 'onenote-idea-eldercare',
      name: '【OneNote點子庫】銀髮長照與照護輔具題材',
      template: 'ideaCore',
      kind: 'idea',
      modules: ['why', 'empathy', 'chain', 'nine', 'pool', 'select', 'insight', 'media'],
      m: {
        why: {
          original: '銀髮長者日常生活痛點與照服員／據點實務照護輔具創新',
          problem: '整理自 OneNote《【產品設計】→ 長者痛點(20頁) / 00 銀髮設計(50頁) / 【情境行為問題 解題】(8頁)》，集中收斂高頻痛點再挑題進入設計專案。'
        },
        pool: {
          items: [
            {_id: 'on-ec-1', text: '銀髮蓮蓬頭（亞健康長者省力／香氛安全沐浴）', type: '點子', source: 'OneNote【產品設計】銀髮蓮蓬頭_亞健康', detail: 'OneNote 已有筆記整理、使用情境與未來實驗室香氛蓮蓬頭對照。', tags: '銀髮長照,衛浴', status: '候選', date: '2026/12/13'},
            {_id: 'on-ec-2', text: '床上沐浴洗頭噴霧蓮蓬頭（臥床長者無痛清潔）', type: '點子', source: 'OneNote【產品設計】床上沐浴洗頭噴霧蓮蓬頭', detail: 'OneNote 已有使用情境與系統流程。', tags: '銀髮長照,臥床照護', status: '候選', date: '2026/12/13'},
            {_id: 'on-ec-3', text: '排尿排便與尿布照護創新系統（除臭／提醒／減廢）', type: '點子', source: 'OneNote【產品設計】排尿排便障礙問題（尿布）', detail: 'OneNote 已有體香膏、問題清單、尿布系統 40 原則變化、50 問整理。', tags: '銀髮長照,排泄照護', status: '候選', date: '2026/12/13'},
            {_id: 'on-ec-4', text: '照服員省力護腰與復健腰帶（結合肌內效／特性轉移）', type: '點子', source: 'OneNote【林永禎工作室】護腰／復健腰帶', detail: '針對照服員搬運職業傷害，OneNote 已有肌內效貼紮、全虹蟬特性傳遞與防護鍺 9 吋護腰資料。', tags: '銀髮長照,照服員,穿戴', status: '候選', date: '2026/12/13'},
            {_id: 'on-ec-5', text: '銀髮單人沙發椅／醫院家屬陪伴折疊床', type: '點子', source: 'OneNote【產品設計】銀髮單人沙發椅', detail: '改善長者起身與醫院家屬陪病休息痛點。', tags: '銀髮長照,家具', status: '新點子', date: '2026/12/13'},
            {_id: 'on-ec-6', text: '低耗電居家長者跌倒主動警報硬體', type: '點子', source: 'OneNote【產品設計】01 機會辨識', detail: '簡單硬體放個案家裡、低電力需求、跌倒時主動發出警報。', tags: '銀髮長照,居家安全,IoT', status: '候選', date: '2026/12/13'},
            {_id: 'on-ec-7', text: '便攜式血壓計＋快速測血糖／手機測量生命徵象', type: '點子', source: 'OneNote【產品設計】快速筆記／手機測量生命徵象', detail: '整合晨間血壓、血氧與快速血糖量測與雲端監測。', tags: '銀髮長照,健康監測', status: '新點子', date: '2026/12/13'},
            {_id: 'on-ec-8', text: '打破穩步復健鞋（下一代迭代／大豆環保鞋）', type: '點子', source: 'OneNote【產品設計】打破穩步復健鞋／大豆環保鞋', detail: '以論文復健鞋為基礎的再突破與環保材質結合。', tags: '銀髮長照,鞋類輔具', status: '新點子', date: '2026/12/13'},
            {_id: 'on-ec-9', text: '長者飲食障礙輔助器具與防嗆食具', type: '問題機會', source: 'OneNote【產品設計】情境行為問題 解題', detail: '針對咀嚼吞嚥困難與長照用餐痛點（對應全台 50+ 吃的營養健康）。', tags: '銀髮長照,飲食', status: '新點子', date: '2026/12/13'},
            {_id: 'on-ec-10', text: '長者防漏吃／防誤服智慧用藥輔助器', type: '問題機會', source: 'OneNote【產品設計】常見的用藥問題', detail: '解決獨居與失智長輩用藥混亂與重複服藥問題。', tags: '銀髮長照,用藥', status: '候選', date: '2026/12/13'},
            {_id: 'on-ec-11', text: '失智／亞健康長者單手省力穿衣與洗澡輔具', type: '問題機會', source: 'OneNote【產品設計】常見的穿衣／洗澡問題', detail: '解決長者與居服員協助更衣、沐浴時的抗拒與安全風險。', tags: '銀髮長照,穿衣洗澡', status: '新點子', date: '2026/12/13'},
            {_id: 'on-ec-12', text: '長者皮膚照護與消除「老人味」生活方案', type: '問題機會', source: 'OneNote【產品設計】00 銀髮設計＋快速筆記', detail: '結合清潔、透氣材質與日常除味對策。', tags: '銀髮長照,清潔護理', status: '新點子', date: '2026/12/13'},
            {_id: 'on-ec-13', text: '枴杖與助聽器人因改良（防滑／防丟／不排斥配戴）', type: '問題機會', source: 'OneNote【產品設計】長照輔具產品', detail: '降低長輩對傳統輔具的標籤感與使用不便。', tags: '銀髮長照,輔具', status: '新點子', date: '2026/12/13'},
            {_id: 'on-ec-14', text: '宅長照 VR 遠距實習與居家失智預防訓練工具', type: '點子', source: 'OneNote【產品設計】宅.長照', detail: '讓照服員與家屬透過情境互動訓練照護與失智復能。', tags: '銀髮長照,失智,服務設計', status: '新點子', date: '2026/12/13'}
          ]
        }
      }
    },
    {
      id: 'onenote-idea-lifestyle',
      name: '【OneNote點子庫】居家生活、機構與創意產品題材',
      template: 'ideaCore',
      kind: 'idea',
      modules: ['why', 'empathy', 'chain', 'nine', 'pool', 'select', 'insight', 'media'],
      m: {
        why: {
          original: '生活用品改良、巧思機構、環保包裝與科技新產品點子集中池',
          problem: '彙整自 OneNote《【產品設計】》各單頁題目與《快速筆記（1486頁）》中篩選出的高價值產品靈感，隨時評分選題。'
        },
        pool: {
          items: [
            {_id: 'on-lf-1', text: '防鬆脫床單固定夾（含防呆／使用流程優化）', type: '點子', source: 'OneNote【產品設計】床單固定夾', detail: 'OneNote 已有 5 頁：產品分析、最終理想解、防呆、F-term、使用流程設計。', tags: '居家生活,機構', status: '候選', date: '2026/12/13'},
            {_id: 'on-lf-2', text: '真空收納袋改良（免抽氣泵／不漏氣封口結構）', type: '點子', source: 'OneNote【產品設計】真空收納袋＋快速筆記', detail: '結合真空封口機抽氣原理與壓縮棉被痛點。', tags: '居家生活,收納', status: '新點子', date: '2026/12/13'},
            {_id: 'on-lf-3', text: '嬰幼兒發燒即時測量與 Kirigami 立體剪紙降溫貼／閉口貼', type: '點子', source: 'OneNote【產品設計】發燒／長照輔具', detail: '結合日本立體剪紙（Kirigami）伸縮透氣結構與即時測溫提醒。', tags: '醫療母嬰,結構', status: '候選', date: '2026/12/13'},
            {_id: 'on-lf-4', text: '曲線封口剪（省力／防割手／一次完成開封與密封）', type: '點子', source: 'OneNote【林永禎工作室】40發明原則範例', detail: '結合曲線化與一物多用原則的廚房文具小物。', tags: '廚房文具,工具', status: '新點子', date: '2026/12/13'},
            {_id: 'on-lf-5', text: '加掛於調理機的省空間離心脫水機', type: '點子', source: 'OneNote【產品設計】脫水機／質場需求', detail: '利用現有調理機動力共用（組合＋一物多用），免多買一台機器。', tags: '廚房家電,共用動力', status: '新點子', date: '2026/12/13'},
            {_id: 'on-lf-6', text: '自製烘乾袋／布質摺疊廚具烘乾機與果乾器具', type: '點子', source: 'OneNote【產品設計】自製烘乾袋／廚具烘乾機', detail: '取代笨重烘乾機與烘碗機，不用時可收折不佔空間。', tags: '廚房家電,摺疊收納', status: '新點子', date: '2026/12/13'},
            {_id: 'on-lf-7', text: '浴室與馬桶自動清潔機器人／清潔劑模組', type: '點子', source: 'OneNote【產品設計】浴室清潔機器人／馬桶自動清潔', detail: '解決潮濕死角刷洗費力與衛生痛點。', tags: '居家清潔,機器人', status: '新點子', date: '2026/12/13'},
            {_id: 'on-lf-8', text: '減重背包（行李省空間／重量補償設計）', type: '點子', source: 'OneNote【林永禎工作室】零秒思考＋快速筆記', detail: '結合人體工學重量分散與出國免託運收納概念。', tags: '穿戴包包,機構', status: '新點子', date: '2026/12/13'},
            {_id: 'on-lf-9', text: '耐熱袋抽取盒＆窗簾磁鐵＆多層資料夾標籤（DIY 轉商品化）', type: '點子', source: 'OneNote【BH個人】08 BH DIY', detail: '從自身動手做過的生活痛點出發，升級為可量產的平價收納商品。', tags: '居家生活,收納,DIY轉商品', status: '新點子', date: '2026/12/13'},
            {_id: 'on-lf-10', text: '頂樓加蓋隔熱＋溫差產電裝置', type: '點子', source: 'OneNote【產品設計】產電方法', detail: '「頂樓加蓋熱的像蒸便當」→ 用 TRIZ 轉害為利（#22），把廢熱轉成可用電力或散熱驅動。', tags: '節能環保,轉害為利', status: '候選', date: '2026/12/13'},
            {_id: 'on-lf-11', text: '萬用共用馬達模組（一機驅動多種家電／工具）', type: '點子', source: 'OneNote【產品設計】萬用馬達', detail: '模組化動力核心，搭配不同功能頭減少家中重複馬達浪費。', tags: '模組化,家電', status: '新點子', date: '2026/12/13'},
            {_id: 'on-lf-12', text: '蛋糕旋轉盤結構改良與廚房攪拌器流程優化', type: '點子', source: 'OneNote【產品設計】02 產品結構分析／廚房器具', detail: '拆解旋轉與攪拌機構，改良穩固度與單手操作。', tags: '廚房工具,結構', status: '新點子', date: '2026/12/13'},
            {_id: 'on-lf-13', text: '骨傳聲應用裝置＆大腦 USB／腦波輸入法（前瞻概念）', type: '點子', source: 'OneNote【產品設計】骨傳聲／大腦USB／腦波輸入法', detail: '結合聽覺輔助或無障礙人機介面的未來概念探索。', tags: '前瞻科技,無障礙', status: '新點子', date: '2026/12/13'},
            {_id: 'on-lf-14', text: 'Cosplay 假髮打印機／3D 建築列印機械手臂（盒內思考）', type: '點子', source: 'OneNote【產品設計】概念設計／3D建築列印', detail: '客製化製造與快速成型領域的創新應用。', tags: '3D列印,客製化', status: '新點子', date: '2026/12/13'},
            {_id: 'on-lf-15', text: '防誤開雙手機關抽屜（兒童／失智安全防呆結構）', type: '點子', source: 'OneNote【快速筆記】爺爺抽屜的秘密', detail: '單手打不開、雙手協作才能開啟的純機械安全結構，適合應用於藥盒或危險櫃。', tags: '快速筆記靈感,機構,安全防呆', status: '候選', date: '2026/12/13'},
            {_id: 'on-lf-16', text: '日本外包裝巧思＆「可食用緩衝材」環保包裝設計', type: '點子', source: 'OneNote【快速筆記】日本包裝小心機／可食用緩衝材', detail: '可直接套用到階段 ⑥ 包裝設計：一撕即開、二次利用、零塑膠環保緩衝材。', tags: '快速筆記靈感,包裝設計,環保', status: '候選', date: '2026/12/13'},
            {_id: 'on-lf-17', text: '雙把手省力鏟子＆外骨骼穿戴座椅（人因省力參考）', type: '點子', source: 'OneNote【快速筆記】有2個把手的鏟子／外骨骼座椅', detail: '對照槓桿省力與穿戴支撐的優缺點（反思外骨骼座椅為何變累贅，避免過度設計）。', tags: '快速筆記靈感,人因工程,省力', status: '新點子', date: '2026/12/13'},
            {_id: 'on-lf-18', text: '輕裝潢摺疊紙牆＆卡片筆（超薄／摺疊結構靈感）', type: '點子', source: 'OneNote【快速筆記】紙做的牆／卡片筆', detail: '利用摺紙力學達成極薄收納＋高支撐強度的結構借鏡。', tags: '快速筆記靈感,摺疊結構', status: '新點子', date: '2026/12/13'},
            {_id: 'on-lf-19', text: '太陽能無電烤箱＆水面垃圾自動收集器＆無管道新風機', type: '點子', source: 'OneNote【快速筆記】創意發明收集', detail: '免插電／低耗能的環保與戶外生活裝置靈感。', tags: '快速筆記靈感,節能環保', status: '新點子', date: '2026/12/13'},
            {_id: 'on-lf-20', text: '免打孔旅館門防盜器（反思橡皮筋秒開門鏈的弱點）', type: '問題機會', source: 'OneNote【快速筆記】一根橡皮筋秒開旅館房門', detail: '針對傳統門鏈容易被外部繞過的安全漏洞，設計隨身防盜門擋。', tags: '快速筆記靈感,安全防盜', status: '新點子', date: '2026/12/13'}
          ]
        }
      }
    }
  ]
};
