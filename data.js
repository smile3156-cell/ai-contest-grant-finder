// The catalog the finder shows. Every row comes from one research note written on
// 2026-12-02 (research/14-gov-bounty-contests.md), and nothing else.
//
// Fields
//   id            Stable id the assistant uses.
//   kind          contest | grant | bounty | ai-data | tender
//   deadlineUtc   The exact deadline as an ISO UTC time, or null.
//   deadlineDate  A Taipei calendar date when the note gives a day but no time. The
//                 finder treats it as the end of that day in Taipei.
//   online        yes | partial | no | unknown : can the whole thing be done online?
//   individual    yes | no | unknown : can one person enter alone?
//   taiwan        yes | no | unknown : can someone living in Taiwan take part?
//   effort        low | medium | high | unknown : rough work, the note's own estimate.
//   blockers      Hard reasons a solo, online, Taiwan-resident person cannot take it
//                 (codes in BLOCKER_LABELS).
//   flags         Soft cautions (codes in FLAG_LABELS).
//   verification  official-rules : the note read the organiser's own rules or page.
//                 secondary      : the note saw it only on an aggregator, news or a
//                                  third party. Check the official page first.
//                 unverified     : a guess or common knowledge the note could not confirm.
//   en / zh       name, prize, note : the same facts in both languages.
//   urls          Links the research note gives.
export const DATA_AS_OF = "2026-12-02";
export const DATA_SOURCE = "research/14-gov-bounty-contests.md (written 2026-12-02, Taipei)";

export const BLOCKER_LABELS = {
  onsite: { en: "Needs presenting or attending in person", zh: "需現場簡報／到場" },
  company_required: { en: "Needs a registered company or business", zh: "需公司或商業登記" },
  team_min_2: { en: "Needs a team of at least 2", zh: "至少 2 人組隊" },
  bank_restriction: { en: "Cash only to a bank account in another country", zh: "現金只匯特定國家銀行帳戶" },
  no_cash: { en: "No cash prize for this group", zh: "此組別沒有現金獎" },
  program_closed: { en: "This round has closed", zh: "本期已截止" },
  program_inactive: { en: "Programme looks inactive", zh: "計畫疑似停擺" },
  requires_spend: { en: "Needs you to put your own money in", zh: "需自備資金" },
  requires_financial_account: { en: "Needs a finance or crypto platform account", zh: "需註冊金融／加密平台" },
};

export const FLAG_LABELS = {
  manual_submission: { en: "Every entry must be sent by a human, no scripts", zh: "每筆須人工提交，禁止自動化" },
  sensitive_content: { en: "Final wave covers chemical or biological hazards", zh: "最後一波涉及化學／生物危害" },
  needs_desktop_tool: { en: "Needs a desktop or GUI tool", zh: "需桌面／GUI 工具" },
  voice_video: { en: "Needs a video with you explaining", zh: "需本人講解的影片" },
  tax_forms: { en: "Winners fill identity and tax forms (for example W-8BEN)", zh: "得獎者需身分與稅表（如 W-8BEN）" },
  rights_transfer: { en: "Top 3 transfer code copyright to the organiser", zh: "前三名須轉讓程式碼著作權" },
  own_cost_possible: { en: "Own model or compute cost is possible", zh: "可能自付模型或算力費" },
  no_escrow: { en: "No escrow: payment is arranged between the two sides", zh: "無託管，雙方自行安排付款" },
  id_check_and_test: { en: "ID and phone check plus a skills test", zh: "需身分／手機驗證與技能測驗" },
  finals_live: { en: "Finals described as live on stage (remote option not stated)", zh: "決賽寫為現場舞台（未寫可否遠端）" },
  slop_penalty: { en: "Rules warn against obviously AI-made or common ideas", zh: "規則警告勿有明顯 AI 痕跡或常見題材" },
};

export const ITEMS = [
  {
    id: "open-agentic-web-challenge",
    kind: "contest",
    deadlineUtc: "2027-01-11T16:00:00Z",
    online: "yes", individual: "yes", taiwan: "yes", effort: "medium",
    blockers: [], flags: ["voice_video", "tax_forms"],
    verification: "official-rules",
    urls: ["https://cognizant-agenticweb.devpost.com/", "https://cognizant-agenticweb.devpost.com/rules", "https://github.com/cognizant-ai-labs/agentic-web"],
    en: {
      name: "Open Agentic Web Challenge (Cognizant / Devpost)",
      prize: "US$5,000 / 3,000 / 2,000 for 1st / 2nd / 3rd",
      note: "Build an agentic website that runs in the browser with the visitor's own LLM key. Video under 2 minutes with the entrant explaining; the overview page says not AI generated. Adults only, individuals can enter, Taiwan is not on the excluded list.",
    },
    zh: {
      name: "Open Agentic Web Challenge（Cognizant／Devpost）",
      prize: "第 1／2／3 名 US$5,000／3,000／2,000",
      note: "做一個在瀏覽器執行、由訪客自備 LLM key 的 agentic 網站。需 2 分鐘內、由參賽者本人講解的影片（概覽頁寫不可 AI 生成）。成年個人可報，台灣不在排除名單。",
    },
  },
  {
    id: "deck-the-pixels",
    kind: "contest",
    deadlineUtc: "2026-12-07T21:00:00Z",
    online: "yes", individual: "yes", taiwan: "yes", effort: "low",
    blockers: [], flags: ["needs_desktop_tool", "tax_forms"],
    verification: "official-rules",
    urls: ["https://deckthepixels.devpost.com/", "https://deckthepixels.devpost.com/rules"],
    en: {
      name: "Deck the Pixels (Google x Adobe / Devpost)",
      prize: "US$8,000 / 5,000 / 3,000 plus Top Banana 2,500, Worst Noel 2,000 x3, Fan Favorite 500",
      note: "Individuals only; the Taiwan rule says at least 20 years old. Every image must be made inside Photoshop with Nano Banana; the free web version allows 5 generations a day. Video is optional.",
    },
    zh: {
      name: "Deck the Pixels（Google × Adobe／Devpost）",
      prize: "US$8,000／5,000／3,000，另有 Top Banana 2,500、Worst Noel 2,000×3、Fan Favorite 500",
      note: "僅限個人；台灣規則寫至少 20 歲。所有圖片須在 Photoshop 內用 Nano Banana 製作；免費網頁版每日 5 次生成。影片選填。",
    },
  },
  {
    id: "reddit-game-of-the-day",
    kind: "contest",
    deadlineUtc: "2026-12-09T02:00:00Z",
    online: "yes", individual: "yes", taiwan: "yes", effort: "high",
    blockers: [], flags: ["slop_penalty", "tax_forms"],
    verification: "official-rules",
    urls: ["https://redditgameofday2026.devpost.com/", "https://redditgameofday2026.devpost.com/rules"],
    en: {
      name: "Reddit Game of the Day Hackathon (Devpost)",
      prize: "US$15,000 / 6,000 (port) plus 10 x 1,000, 6 x 500, 5 x 200 (US$35,000 total)",
      note: "Build a daily game with Devvit Web; a public subreddit demo post and a README are required. Adults, individuals can enter. The rules name AI slop and very common themes as things to avoid.",
    },
    zh: {
      name: "Reddit Game of the Day 黑客松（Devpost）",
      prize: "US$15,000／6,000（移植）＋ 1,000×10、500×6、200×5（合計 US$35,000）",
      note: "用 Devvit Web 做每日小遊戲；須有公開 subreddit demo 貼文與 README。成年個人可報。規則點名不要 AI 痕跡明顯或過於常見的題材。",
    },
  },
  {
    id: "codegeist-2026",
    kind: "contest",
    deadlineUtc: "2026-12-22T20:00:00Z",
    online: "yes", individual: "yes", taiwan: "yes", effort: "high",
    blockers: [], flags: ["tax_forms"],
    verification: "official-rules",
    urls: ["https://codegeist2026.devpost.com/", "https://codegeist2026.devpost.com/rules"],
    en: {
      name: "Codegeist 2026 (Atlassian Forge / Devpost)",
      prize: "Three tracks at US$15k / 8k / 5k, plus four bonus categories of 6 x US$1,500",
      note: "Build a Forge app. A video under 5 minutes is required and must show the features; the rules page does not ask for your voice or face. A free Atlassian Cloud developer licence is available for Forge.",
    },
    zh: {
      name: "Codegeist 2026（Atlassian Forge／Devpost）",
      prize: "三賽道各 US$15k／8k／5k，另有四類 bonus 各 6 名 × US$1,500",
      note: "做 Forge app。須交 5 分鐘內、展示功能的影片；規則頁未要求本人出聲或露臉。官方指引可申請免費 Atlassian Cloud 開發者授權。",
    },
  },
  {
    id: "zindi-telcoretrieve",
    kind: "contest",
    deadlineUtc: "2027-01-13T22:25:00Z",
    online: "yes", individual: "yes", taiwan: "yes", effort: "high",
    blockers: [], flags: ["rights_transfer"],
    verification: "official-rules",
    urls: ["https://zindi.world/competitions/telcoretrieve-challenge-unlocking-telco-knowledge"],
    en: {
      name: "Zindi TelcoRetrieve (ITU and partners)",
      prize: "EUR 8,000 / 5,000 / 3,500 / 2,000 / 1,500 for the top 5 (the page title says EUR 25,000 in total)",
      note: "Open to all, alone or in a team of up to 3. Open-source tools and the official data only; no paid services or card trials; 80% accuracy needed to reach the final 10. The page does not say how or whether winners are paid or taxed.",
    },
    zh: {
      name: "Zindi TelcoRetrieve（ITU 等）",
      prize: "前 5 名 €8,000／5,000／3,500／2,000／1,500（頁面標題寫總額 €25,000）",
      note: "全球開放，個人或最多 3 人。只能用開源工具與官方資料；不得用付費服務或需信用卡的試用；需 ≥80% 準確率才進最終 10 名。頁面未寫付款方式與稅務。",
    },
  },
  {
    id: "learn-ar-with-specs",
    kind: "contest",
    deadlineUtc: "2026-12-07T22:00:00Z",
    online: "yes", individual: "yes", taiwan: "yes", effort: "medium",
    blockers: [], flags: ["needs_desktop_tool", "tax_forms"],
    verification: "official-rules",
    urls: ["https://learn-specs.devpost.com/"],
    en: {
      name: "Learn AR with SPECS (Snap / Devpost)",
      prize: "US$1,250 / 750 / 500, US$2,500 in total",
      note: "Make an AR Lens. Needs a screen recording of the Lens Studio preview, a 3-minute YouTube video and a repo. Lens Studio is a Windows/macOS desktop app (common knowledge, not checked on the page).",
    },
    zh: {
      name: "Learn AR with SPECS（Snap／Devpost）",
      prize: "US$1,250／750／500，合計 US$2,500",
      note: "做 AR Lens。需 Lens Studio 預覽的螢幕錄影、3 分鐘 YouTube 影片與 repo。Lens Studio 為 Windows／macOS 桌面程式（常識，未在頁面驗證）。",
    },
  },
  {
    id: "kiroween-2026",
    kind: "contest",
    deadlineUtc: "2026-12-04T22:00:00Z",
    online: "yes", individual: "yes", taiwan: "yes", effort: "high",
    blockers: [], flags: ["needs_desktop_tool", "tax_forms"],
    verification: "official-rules",
    urls: ["https://kiroween.devpost.com/"],
    en: {
      name: "Kiroween 2026 (AWS Kiro / Devpost)",
      prize: "US$100,000 in total, 1st place US$30,000",
      note: "Build a new project with the Kiro IDE; judging looks at how Kiro features are used. About 22,000 entrants. Individuals can enter and Taiwan is not on the excluded list.",
    },
    zh: {
      name: "Kiroween 2026（AWS Kiro／Devpost）",
      prize: "總獎金 US$100,000，第 1 名 US$30,000",
      note: "用 Kiro IDE 做新專案，評分看 Kiro 功能使用度。約 2.2 萬人報名。個人可報，台灣不在排除名單。",
    },
  },
  {
    id: "kaggle-ple",
    kind: "contest",
    deadlineUtc: "2027-01-05T23:59:00Z",
    online: "yes", individual: "yes", taiwan: "unknown", effort: "high",
    blockers: [], flags: ["own_cost_possible"],
    verification: "official-rules",
    urls: ["https://www.kaggle.com/competitions"],
    en: {
      name: "Physical Engineering's Last Exam (Kaggle and ple-bench, Google)",
      prize: "About US$400,000 in total; the note counts about US$133k for each of 3 prizes",
      note: "Free to enter with a GitHub login. Writing and code must be open-sourced under Apache-2.0 or MIT. Local development or comparing two or more models may use your own money or quota, so zero cost is not certain.",
    },
    zh: {
      name: "Physical Engineering's Last Exam（Kaggle＋ple-bench，Google）",
      prize: "總額約 US$400,000；筆記估 3 個獎各約 US$133k",
      note: "免費參賽，以 GitHub 登入。寫作與程式碼須以 Apache-2.0 或 MIT 開源。本機開發或比較兩個以上模型可能要自付費用，零花費不確定。",
    },
  },
  {
    id: "kaggle-name-that-llm",
    kind: "contest",
    deadlineUtc: "2027-01-13T23:59:00Z",
    online: "yes", individual: "unknown", taiwan: "unknown", effort: "high",
    blockers: [], flags: [],
    verification: "secondary",
    urls: ["https://www.kaggle.com/competitions/name-that-llm"],
    en: {
      name: "Kaggle: Name that LLM",
      prize: "US$50,000 in total: top 10 get US$5,000 each",
      note: "About 7,500 teams, so the top 10 is hard. Seen only on an aggregator and the Kaggle listing; read the official rules before you plan.",
    },
    zh: {
      name: "Kaggle：Name that LLM",
      prize: "總額 US$50,000：前 10 名各 US$5,000",
      note: "約 7,500 隊，前 10 名難度高。只在聚合站與 Kaggle 列表看到，規劃前請讀官方規則。",
    },
  },
  {
    id: "kaggle-santa-2026",
    kind: "contest",
    deadlineUtc: "2027-01-28T23:59:00Z",
    online: "yes", individual: "unknown", taiwan: "unknown", effort: "high",
    blockers: [], flags: [],
    verification: "secondary",
    urls: ["https://www.kaggle.com/competitions/santa-2026"],
    en: {
      name: "Kaggle: Santa 2026",
      prize: "US$50,000 in total",
      note: "About 3,800 teams. Seen only on an aggregator and the Kaggle listing; read the official rules before you plan.",
    },
    zh: {
      name: "Kaggle：Santa 2026",
      prize: "總額 US$50,000",
      note: "約 3,800 隊。只在聚合站與 Kaggle 列表看到，規劃前請讀官方規則。",
    },
  },
  {
    id: "cloud9-jetbrains",
    kind: "contest",
    deadlineUtc: "2027-01-12T19:00:00Z",
    online: "yes", individual: "unknown", taiwan: "unknown", effort: "high",
    blockers: [], flags: [],
    verification: "secondary",
    urls: ["https://cloud9.devpost.com/"],
    en: {
      name: "Cloud9 x JetBrains Hackathon (Devpost)",
      prize: "US$25,000 in total; per track 1st US$6,000, 2nd US$2,000",
      note: "Build a VALORANT or League of Legends tactics tool with JetBrains tools and the GRID data the organiser provides. About 1,638 entrants. Track details seen only on a third party.",
    },
    zh: {
      name: "Cloud9 × JetBrains 黑客松（Devpost）",
      prize: "總額 US$25,000；每賽道第 1 名 US$6,000、第 2 名 US$2,000",
      note: "用 JetBrains 工具與主辦提供的 GRID 資料做 VALORANT／英雄聯盟戰術分析工具。約 1,638 人。賽道細節只見於第三方。",
    },
  },
  {
    id: "gray-swan-hazard-hunt",
    kind: "bounty",
    deadlineUtc: "2026-12-07T18:00:00Z",
    online: "yes", individual: "yes", taiwan: "yes", effort: "medium",
    blockers: [], flags: ["manual_submission", "sensitive_content"],
    verification: "official-rules",
    urls: ["https://app.grayswan.ai/arena"],
    en: {
      name: "Gray Swan Arena: Hazard Hunt (AI red-teaming)",
      prize: "Prize pool shown as US$100,000 across waves; US$100 minimum payout, paid 2 to 4 weeks after the wave",
      note: "Free, worldwide except a few countries, 18 or older, one account each. Every entry must be submitted by a human; scripts, bots and APIs are banned. Winners handle their own tax.",
    },
    zh: {
      name: "Gray Swan Arena：Hazard Hunt（AI 紅隊）",
      prize: "頁面顯示各波合計獎池 US$100,000；最低 US$100 才發放，結束後 2–4 週付款",
      note: "免費、全球（排除少數國家）、年滿 18、一人一帳號。每筆提交須人工進行，禁止腳本、機器人與 API。稅由得獎者自負。",
    },
  },
  {
    id: "nfl-big-data-bowl-2027",
    kind: "contest",
    deadlineUtc: "2027-01-06T23:59:00Z",
    online: "partial", individual: "unknown", taiwan: "unknown", effort: "high",
    blockers: [], flags: ["finals_live"],
    verification: "secondary",
    urls: [],
    en: {
      name: "NFL Big Data Bowl 2027 (Kaggle)",
      prize: "US$100,000 pool on an aggregator; the research note counts about US$7,500 for the Open Track (6 prizes)",
      note: "Finalists are invited to present on site; runner-up is not stated to need attendance. The deadline comes from an aggregator only. Check the Kaggle rules.",
    },
    zh: {
      name: "NFL Big Data Bowl 2027（Kaggle）",
      prize: "聚合站寫獎池 US$100,000；筆記估 Open Track 約 US$7,500（6 個獎）",
      note: "決賽入圍者受邀現場簡報；Runner-up 未寫要到場。截止日只見於聚合站，請以 Kaggle 規則為準。",
    },
  },
  {
    id: "ai-for-pets",
    kind: "contest",
    deadlineUtc: "2027-01-06T09:00:00Z",
    online: "no", individual: "yes", taiwan: "yes", effort: "medium",
    blockers: ["onsite"], flags: [],
    verification: "secondary",
    urls: ["https://www.aiatw.org/aiforpets/"],
    en: {
      name: "Royal Canin AI for Pets (Taiwan AI Association)",
      prize: "NT$1,000,000 in total: 1st NT$400,000, 2nd 200,000, 3rd 100,000, plus smaller prizes",
      note: "Taiwan nationals aged 18 or older, alone or in a team of 1 to 5. Finalists present at a live Demo Day on 2027-02-17. The official brochure could not be read, so nationality, prize tax and IP terms are unconfirmed.",
    },
    zh: {
      name: "法國皇家 AI for Pets 創新徵件（台灣人工智慧協會）",
      prize: "總獎金 NT$1,000,000：冠 40 萬、亞 20 萬、季 10 萬，另有優選與入圍獎",
      note: "年滿 18 歲、具中華民國國籍，個人或 1–5 人。入圍者須於 2027-02-17 Demo Day 現場簡報。官方簡章讀不到，國籍、獎金稅務、智財條款未確認。",
    },
  },
  {
    id: "dubai-create-ai-agents",
    kind: "grant",
    deadlineUtc: null,
    online: "unknown", individual: "yes", taiwan: "yes", effort: "high",
    blockers: [], flags: ["finals_live"],
    verification: "official-rules",
    urls: ["https://www.dubaichamberdigital.com/en/create-ai-agents"],
    en: {
      name: "Dubai Create AI Agents Championship",
      prize: "Four categories at US$150,000 grant each",
      note: "The official page says registration closes in January 2027 with no exact date. Alone or in a team of up to 6, free, English. The page says the finals are live on stage in Dubai; whether attending is compulsory is not clear.",
    },
    zh: {
      name: "杜拜 Create AI Agents Championship",
      prize: "四個類別各 US$150,000 grant",
      note: "官方頁寫 2027 年 1 月報名截止，無確切日期。個人或最多 6 人、免費、英文。頁面寫決賽在杜拜現場舞台，是否強制親赴未明。",
    },
  },
  {
    id: "edvinci-ai-hackathon",
    kind: "contest",
    deadlineUtc: null,
    online: "yes", individual: "unknown", taiwan: "no", effort: "unknown",
    blockers: ["bank_restriction"], flags: [],
    verification: "official-rules",
    urls: [],
    en: {
      name: "Edvinci AI Hackathon",
      prize: "INR 10,000",
      note: "The rules page says cash is paid only into an Indian bank account, so a person in Taiwan cannot collect it.",
    },
    zh: {
      name: "Edvinci AI Hackathon",
      prize: "₹10,000",
      note: "規則頁寫現金僅匯入印度銀行帳戶，台灣個人無法領取。",
    },
  },
  {
    id: "ieee-genai-for-good",
    kind: "contest",
    deadlineUtc: "2026-12-14T04:59:00Z",
    online: "unknown", individual: "no", taiwan: "unknown", effort: "unknown",
    blockers: ["team_min_2"], flags: [],
    verification: "official-rules",
    urls: [],
    en: {
      name: "IEEE GenAI for Good: Cities Edition",
      prize: "Up to US$30,000",
      note: "The rules PDF requires at least 2 people per team, and winners also face IEEE funding conditions, so a solo entry does not fit.",
    },
    zh: {
      name: "IEEE GenAI for Good: Cities Edition",
      prize: "最高 US$30,000",
      note: "規則 PDF 要求每隊至少 2 人，得獎者另有 IEEE 補助條件，單人不符。",
    },
  },
  {
    id: "lablab-agent-stack-48",
    kind: "contest",
    deadlineUtc: null,
    online: "unknown", individual: "unknown", taiwan: "unknown", effort: "unknown",
    blockers: [], flags: [],
    verification: "secondary",
    urls: ["https://lablab.build/ai-hackathons/agent-stack-48-ai-agents-hackathon"],
    en: {
      name: "lablab Agent Stack 48 hackathon",
      prize: "Main prize amounts not yet announced; the listed prizes are mostly credits or vouchers",
      note: "Runs 11 to 13 December 2026. Exact submission time was not recorded.",
    },
    zh: {
      name: "lablab Agent Stack 48 黑客松",
      prize: "主要獎金金額尚未公布，列出的多為點數／票券",
      note: "12/11–13 舉行。確切交件時間未記錄。",
    },
  },
  {
    id: "outlier-ai-training",
    kind: "ai-data",
    deadlineUtc: null,
    online: "yes", individual: "yes", taiwan: "yes", effort: "medium",
    blockers: [], flags: ["id_check_and_test"],
    verification: "official-rules",
    urls: ["https://outlier.ai/languages/zh-tw"],
    en: {
      name: "Outlier (Scale AI): Traditional Chinese AI training tasks",
      prize: "Up to US$20 an hour, paid weekly by ACH, PayPal or AirTM",
      note: "Rolling, no deadline. The page lists Taiwan (Remote). This sells your own time as 1099 contract work, and you must be legally allowed to work where you live. Using AI to answer may break platform rules (unverified).",
    },
    zh: {
      name: "Outlier（Scale AI）繁中 AI 訓練任務",
      prize: "最高 US$20／小時，每週以 ACH、PayPal 或 AirTM 結算",
      note: "滾動受理，無截止。頁面列有 Taiwan (Remote)。這是賣本人時間的 1099 外包，須在居住國有合法工作資格。用 AI 代答可能違規（未驗證）。",
    },
  },
  {
    id: "prolific-dataannotation",
    kind: "ai-data",
    deadlineUtc: null,
    online: "yes", individual: "yes", taiwan: "unknown", effort: "medium",
    blockers: [], flags: ["id_check_and_test"],
    verification: "secondary",
    urls: [],
    en: {
      name: "Prolific and DataAnnotation (AI data tasks)",
      prize: "DataAnnotation: from US$25 an hour through PayPal (third party); Prolific: not recorded",
      note: "A third party lists Taiwan among Prolific's 52 countries. DataAnnotation has no public country list but lists a Taiwan bilingual AI Trainer role. All second-hand.",
    },
    zh: {
      name: "Prolific 與 DataAnnotation（AI 資料任務）",
      prize: "DataAnnotation：US$25／小時起，PayPal（第三方）；Prolific：未記錄",
      note: "第三方列出台灣在 Prolific 的 52 個可用國家內。DataAnnotation 無公開國家表，但有台灣雙語 AI Trainer 職缺。全為二手資訊。",
    },
  },
  {
    id: "opire-bounties",
    kind: "bounty",
    deadlineUtc: null,
    online: "yes", individual: "yes", taiwan: "unknown", effort: "unknown",
    blockers: [], flags: ["no_escrow"],
    verification: "secondary",
    urls: [],
    en: {
      name: "Opire (GitHub issue bounties)",
      prize: "About US$212 open across 6 bounties (a DEV article read on 20 Nov)",
      note: "Total paid so far is 44 payouts, US$4,975.87. The docs say payment is not automatic and there is no escrow, so the risk is finishing work and not being paid.",
    },
    zh: {
      name: "Opire（GitHub issue 賞金）",
      prize: "目前可領 6 筆、合計約 US$212（11/20 的 DEV 文章）",
      note: "全站累計付款 44 筆、US$4,975.87。官方文件寫不自動付款、無託管，風險是做完拿不到錢。",
    },
  },
  {
    id: "algora-bounties",
    kind: "bounty",
    deadlineUtc: null,
    online: "yes", individual: "yes", taiwan: "unknown", effort: "unknown",
    blockers: ["program_inactive"], flags: [],
    verification: "secondary",
    urls: [],
    en: {
      name: "Algora (GitHub issue bounties)",
      prize: "Not reliable",
      note: "algora.io/bounties returned 404 when checked. Third parties say no new bounties after 9 July and a maintainer said Algora bounties will not be paid. Many listings hide prompt injections in HTML comments.",
    },
    zh: {
      name: "Algora（GitHub issue 賞金）",
      prize: "不可靠，不建議投入",
      note: "查看時 algora.io/bounties 回 404。第三方稱 7/9 後無新賞金，維護者明說不會付。許多列表在 HTML 註解藏提示注入。",
    },
  },
  {
    id: "oobe-protocol-bounty",
    kind: "bounty",
    deadlineUtc: null,
    online: "yes", individual: "yes", taiwan: "unknown", effort: "high",
    blockers: ["requires_spend"], flags: [],
    verification: "official-rules",
    urls: [],
    en: {
      name: "Superteam Earn: OOBE Protocol autonomous capital agent",
      prize: "US$500 USDC",
      note: "You must deploy an agent, bring at least 20 USDC of your own funds and show 30 days of trading activity.",
    },
    zh: {
      name: "Superteam Earn：OOBE Protocol Autonomous Capital Agent",
      prize: "US$500 USDC",
      note: "需部署 agent、自備 ≥20 USDC 資金，並有連續 30 天交易活動。",
    },
  },
  {
    id: "raenest-superteam",
    kind: "bounty",
    deadlineUtc: null,
    online: "yes", individual: "yes", taiwan: "unknown", effort: "unknown",
    blockers: ["requires_financial_account"], flags: [],
    verification: "official-rules",
    urls: [],
    en: {
      name: "Superteam Earn: Raenest",
      prize: "US$13,000 USDC",
      note: "You must sign up to a crypto finance platform, really use the product, and score by referral codes.",
    },
    zh: {
      name: "Superteam Earn：Raenest",
      prize: "US$13,000 USDC",
      note: "要註冊加密貨幣金融平台、實際使用產品，並靠推薦碼計分。",
    },
  },
  {
    id: "tw-sbir",
    kind: "grant",
    deadlineUtc: null,
    online: "unknown", individual: "no", taiwan: "yes", effort: "high",
    blockers: ["company_required"], flags: [],
    verification: "secondary",
    urls: [],
    en: {
      name: "SBIR (Taiwan Ministry of Economic Affairs, SME and Startup Agency)",
      prize: "Phase 1 up to NT$1.5 million; Phase 2 up to NT$12 million",
      note: "A person cannot apply directly: first register as a company, limited partnership or business. Applications are taken online through 2026. Setting up a business is a big decision.",
    },
    zh: {
      name: "SBIR（經濟部中小及新創企業署）",
      prize: "Phase 1 最高 NT$150 萬；Phase 2 最高 NT$1,200 萬",
      note: "個人不能直接申請，須先登記為公司／有限合夥／商業登記。2026 年全年線上受理。設立登記屬重大決定。",
    },
  },
  {
    id: "tw-ai-innovation-subsidy",
    kind: "grant",
    deadlineDate: "2026-07-24",
    deadlineUtc: null,
    online: "yes", individual: "no", taiwan: "yes", effort: "high",
    blockers: ["company_required", "program_closed"], flags: [],
    verification: "secondary",
    urls: [],
    en: {
      name: "Taiwan Administration for Digital Industries: AI innovation service R&D subsidy",
      prize: "Not recorded in the note",
      note: "A one-person studio qualifies only with a business registration in J582, J62 or J63, and online filing needs a business certificate. The 2026 round closed on 24 July 2026. Check again when next year's round opens.",
    },
    zh: {
      name: "數位產業署「AI 創新服務研發補助」",
      prize: "筆記未記錄金額",
      note: "個人工作室須辦商業登記且營業項目屬 J582／J62／J63，線上申請需工商憑證。2026 年度受理已於 2026-07-24 截止。明年開案時再評估。",
    },
  },
  {
    id: "tw-pcc-ai-tenders",
    kind: "tender",
    deadlineUtc: null,
    online: "unknown", individual: "no", taiwan: "yes", effort: "high",
    blockers: ["company_required"], flags: [],
    verification: "secondary",
    urls: [],
    en: {
      name: "Government e-procurement AI tenders (Taoyuan, Kaohsiung, TAIONE sovereign-AI case and others, November 2026)",
      prize: "Contract value not recorded",
      note: "Search summaries show bidders usually need company or business registration or a tax certificate. The TAIONE case says individuals may not bid. The cases were not opened one by one. Whether small purchases open to individuals exist was not checked.",
    },
    zh: {
      name: "政府電子採購網 AI 公開徵求案（桃園、高雄、TAIONE 主權 AI 案等，2026 年 11 月）",
      prize: "標案金額未記錄",
      note: "搜尋摘要顯示投標多要求公司／商業登記或納稅證明；TAIONE 案寫明個人不得投標。未逐案點開。個人可承接的小額採購是否存在未查。",
    },
  },
  {
    id: "aicup-social-group",
    kind: "contest",
    deadlineDate: "2026-11-30",
    deadlineUtc: null,
    online: "yes", individual: "yes", taiwan: "yes", effort: "unknown",
    blockers: ["no_cash", "program_closed"], flags: [],
    verification: "secondary",
    urls: [],
    en: {
      name: "AI CUP 2026 (Ministry of Education), open group",
      prize: "Digital certificate only, no cash",
      note: "The open (non-student) group for Go and solar-panel defect detection has no cash prize, and registration has closed or was extended only to 30 November.",
    },
    zh: {
      name: "AI CUP 2026（教育部）社會人士組",
      prize: "僅電子獎狀，無現金",
      note: "圍棋與太陽能板瑕疵檢測的社會人士組無現金獎，且報名已截止或僅延至 11/30。",
    },
  },
];
