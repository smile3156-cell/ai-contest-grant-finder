// The page: a filterable list of AI contests, grants and bounties, a shortlist, and a
// language switch. The assistant works through the same methods as App.page, so the
// page and the assistant follow one set of rules. The rules for filtering are in
// finder-core.js, and the data is in data.js.
import { FinderCore } from "./finder-core.js";
import { BLOCKER_LABELS, FLAG_LABELS, ITEMS } from "./data.js";

/**
 * The page's words in each language. The keys of TEXT map to element ids.
 */
class Words {
  static LANGUAGES = ["en", "zh-Hant"];

  static TEXT = {
    "site-title": {
      en: "AI contests and grants a single person can enter",
      "zh-Hant": "個人也能報名的 AI 競賽與補助",
    },
    "site-lead": {
      en: "Online contests, grants, bounties and AI data jobs, checked for one person living in Taiwan with no budget. Deadlines are in Taipei time.",
      "zh-Hant": "線上競賽、補助、賞金與 AI 資料任務，以「住在台灣、零預算的一個人」為標準整理。截止時間皆為台北時間。",
    },
    "data-note": {
      en: "Data from one research note dated 2026-12-02. Check the organiser's page before you act. Nothing here promises a prize.",
      "zh-Hant": "資料來自 2026-12-02 的一份研究筆記。行動前請先看主辦方頁面。這裡不保證任何獎金。",
    },
    "nav-results": { en: "Finder", "zh-Hant": "查詢" },
    "nav-shortlist": { en: "Shortlist", "zh-Hant": "候選清單" },
    "nav-assistant": { en: "Assistant", "zh-Hant": "助理" },
    "finder-heading": { en: "Find an opportunity", "zh-Hant": "找機會" },
    "filters-help": {
      en: "The filters narrow the list below. By default the list hides what a solo person in Taiwan cannot do, or that has closed.",
      "zh-Hant": "篩選會縮小下方清單。預設會隱藏「台灣的一個人做不到」或「已截止」的項目。",
    },
    "label-query": { en: "Search", "zh-Hant": "搜尋" },
    "label-kind": { en: "Kind", "zh-Hant": "類型" },
    "label-online": { en: "Online", "zh-Hant": "線上" },
    "label-effort": { en: "Effort at most", "zh-Hant": "工作量上限" },
    "label-verification": { en: "Checked against", "zh-Hant": "查證程度" },
    "label-feasible": { en: "Only what I could still do alone", "zh-Hant": "只看我一個人還做得到的" },
    "filters-reset": { en: "Reset filters", "zh-Hant": "重設篩選" },
    "shortlist-heading": { en: "Your shortlist", "zh-Hant": "你的候選清單" },
    "shortlist-empty": {
      en: "Nothing saved yet. Use \"Save\" on a card. The shortlist lives only in this tab.",
      "zh-Hant": "尚未儲存。請在卡片按「加入候選」。清單只存在這個分頁。",
    },
    "clear-shortlist": { en: "Clear shortlist", "zh-Hant": "清空候選清單" },
    "legend-heading": { en: "How to read the labels", "zh-Hant": "標籤怎麼看" },
    "legend-official": {
      en: "Official rules: the research note read the organiser's own rules or page.",
      "zh-Hant": "官方規則：研究筆記讀過主辦方的規則或官方頁。",
    },
    "legend-secondary": {
      en: "Second-hand: seen only on an aggregator, news or a third party. Check the official page first.",
      "zh-Hant": "二手：只在聚合站、新聞或第三方看到。請先看官方頁複核。",
    },
    "legend-blocker": {
      en: "Blocker: a hard reason a solo person in Taiwan cannot take it, such as needing a company or a live presentation.",
      "zh-Hant": "阻礙：台灣的一個人無法參加的硬性原因，例如需要公司登記或現場簡報。",
    },
    "legend-effort": {
      en: "Effort is the research note's rough guess, not a promise.",
      "zh-Hant": "工作量是研究筆記的粗估，不是保證。",
    },
    "assistant-heading": { en: "Ask the finder", "zh-Hant": "問問助理" },
    "assistant-intro": {
      en: "The assistant can look through the list, change the filters, save items to your shortlist and explain what each fact rests on. It cannot register you anywhere, send anything or promise a win.",
      "zh-Hant": "助理可以瀏覽清單、調整篩選、把項目加入候選清單，並說明每項資訊的依據。它不能幫你註冊、不能寄送任何東西，也不能保證得獎。",
    },
    "assistant-privacy": {
      en: "Your messages and this page's data go to the LLM provider you choose in the settings below. You pay that provider with your own key; this site has none. You confirm anything that cannot be undone before it happens.",
      "zh-Hant": "你的訊息與本頁資料會送到你在下方設定中選擇的 LLM 供應商。費用由你的金鑰支付，本站沒有任何金鑰。無法復原的動作會先請你確認。",
    },
    "footer-text": {
      en: "Open source under Apache-2.0. Built for the Open Agentic Web Challenge. Not legal, tax or financial advice.",
      "zh-Hant": "以 Apache-2.0 開源。為 Open Agentic Web Challenge 製作。不構成法律、稅務或財務建議。",
    },
  };

  static OPTIONS = {
    kind: {
      any: { en: "Any kind", "zh-Hant": "全部類型" },
      contest: { en: "Contest or hackathon", "zh-Hant": "競賽／黑客松" },
      grant: { en: "Grant or subsidy", "zh-Hant": "補助／grant" },
      bounty: { en: "Bounty", "zh-Hant": "賞金" },
      "ai-data": { en: "AI data job", "zh-Hant": "AI 資料任務" },
      tender: { en: "Government tender", "zh-Hant": "政府標案" },
    },
    online: {
      any: { en: "Any", "zh-Hant": "不限" },
      yes: { en: "Fully online only", "zh-Hant": "僅限全程線上" },
    },
    effort: {
      any: { en: "Any effort", "zh-Hant": "不限" },
      low: { en: "Low", "zh-Hant": "低" },
      medium: { en: "Medium or less", "zh-Hant": "中以下" },
      high: { en: "High or less", "zh-Hant": "高以下" },
    },
    verification: {
      any: { en: "Any source", "zh-Hant": "不限" },
      "official-rules": { en: "Official rules only", "zh-Hant": "僅官方規則" },
    },
  };

  static STATUS = {
    closed: { en: "Closed", "zh-Hant": "已截止" },
    closing_soon: { en: "Closing soon", "zh-Hant": "即將截止" },
    open: { en: "Open", "zh-Hant": "進行中" },
    no_deadline_recorded: { en: "No deadline recorded", "zh-Hant": "未記錄截止日" },
  };

  static VERIFICATION = {
    "official-rules": { en: "Official rules", "zh-Hant": "官方規則" },
    secondary: { en: "Second-hand, check first", "zh-Hant": "二手，請先複核" },
    unverified: { en: "Unverified", "zh-Hant": "未驗證" },
  };

  static UI = {
    noneToClear: { en: "The shortlist is already empty.", "zh-Hant": "候選清單已經是空的。" },
    save: { en: "Save", "zh-Hant": "加入候選" },
    saved: { en: "Saved", "zh-Hant": "已加入（點擊移除）" },
    remove: { en: "Remove", "zh-Hant": "移除" },
    deadline: { en: "Deadline", "zh-Hant": "截止" },
    prize: { en: "Prize", "zh-Hant": "獎金" },
    daysLeft: { en: "days left", "zh-Hant": "天" },
    blockers: { en: "Blockers", "zh-Hant": "阻礙" },
    cautions: { en: "Watch out", "zh-Hant": "注意" },
    online: { en: "Online", "zh-Hant": "線上" },
    effort: { en: "Effort", "zh-Hant": "工作量" },
    source: { en: "Official page", "zh-Hant": "官方頁" },
    noLink: { en: "No link in the research note", "zh-Hant": "研究筆記沒有附連結" },
    onlineValue: {
      yes: { en: "yes", "zh-Hant": "是" },
      partial: { en: "partly", "zh-Hant": "部分" },
      no: { en: "no", "zh-Hant": "否" },
      unknown: { en: "unknown", "zh-Hant": "未明" },
    },
    effortValue: {
      low: { en: "low", "zh-Hant": "低" },
      medium: { en: "medium", "zh-Hant": "中" },
      high: { en: "high", "zh-Hant": "高" },
      unknown: { en: "unknown", "zh-Hant": "未明" },
    },
    kindValue: {
      contest: { en: "Contest", "zh-Hant": "競賽" },
      grant: { en: "Grant", "zh-Hant": "補助" },
      bounty: { en: "Bounty", "zh-Hant": "賞金" },
      "ai-data": { en: "AI data job", "zh-Hant": "AI 資料任務" },
      tender: { en: "Tender", "zh-Hant": "標案" },
    },
  };

  /**
   * Choose a language key for one dictionary entry.
   *
   * :param entry: An object with one value per language.
   * :param language: "en" or "zh-Hant".
   * :return: The text.
   */
  static pick(entry, language) {
    return entry[language];
  }
}

/**
 * The finder page. One instance, App.page, exists per page.
 */
export class App {
  static page = null;

  /**
   * A fixed clock for tests, as a date-time string such as "2026-12-02T10:00:00+08:00",
   * or null for the real clock.
   */
  static fixedNow = null;

  /**
   * The current time, or the test clock's.
   *
   * :return: A Date.
   */
  static now() {
    return App.fixedNow === null ? new Date() : new Date(App.fixedNow);
  }

  /**
   * Find the page's elements and set the starting state.
   */
  constructor() {
    this.language = "en";
    this.filters = FinderCore.defaultFilters();
    this.shortlist = [];
    this.form = document.querySelector("#filters");
    this.results = document.querySelector("#results");
    this.count = document.querySelector("#result-count");
    this.shortlistItems = document.querySelector("#shortlist-items");
    this.shortlistEmpty = document.querySelector("#shortlist-empty");
    this.shortlistStatus = document.querySelector("#shortlist-status");
    this.clearButton = document.querySelector("#clear-shortlist");
    this.query = document.querySelector("#filter-query");
    this.kind = document.querySelector("#filter-kind");
    this.online = document.querySelector("#filter-online");
    this.effort = document.querySelector("#filter-effort");
    this.verification = document.querySelector("#filter-verification");
    this.feasible = document.querySelector("#filter-feasible");
  }

  /**
   * Show the page and listen for the visitor's changes.
   */
  start() {
    this.language = App.initialLanguage();
    this.form.addEventListener("submit", (event) => event.preventDefault());
    for (const control of [this.kind, this.online, this.effort, this.verification, this.feasible]) {
      control.addEventListener("change", this.readControls.bind(this));
    }
    this.query.addEventListener("input", this.readControls.bind(this));
    document.querySelector("#filters-reset").addEventListener("click", this.setFilters.bind(this, { reset: true }));
    this.clearButton.addEventListener("click", this.askClear.bind(this));
    document.querySelector("#lang-en").addEventListener("click", this.setLanguage.bind(this, "en"));
    document.querySelector("#lang-zh").addEventListener("click", this.setLanguage.bind(this, "zh-Hant"));
    this.render();
  }

  /**
   * Pick the starting language from the browser's, defaulting to English.
   *
   * :return: "en" or "zh-Hant".
   */
  static initialLanguage() {
    const preferred = typeof navigator !== "undefined" && navigator.language ? navigator.language : "en";
    return preferred.toLowerCase().startsWith("zh") ? "zh-Hant" : "en";
  }

  // ---- Operations. The assistant calls these through site-actions.js. ----

  /**
   * Describe today in Taipei and in UTC.
   *
   * :return: The date and time as text.
   */
  today() {
    const now = App.now().getTime();
    return {
      taipei: FinderCore.taipeiText(now),
      utc: new Date(now).toISOString(),
    };
  }

  /**
   * The short index of every item plus the page's state: filters, which items the list
   * shows, the shortlist, language and today's date.
   *
   * :return: The state as plain data.
   */
  getState() {
    const nowMs = App.now().getTime();
    const shown = new Set(FinderCore.visible(this.filters, nowMs).map((item) => item.id));
    return {
      today: this.today(),
      language: this.language,
      filters: { ...this.filters },
      shownCount: shown.size,
      shortlist: [...this.shortlist],
      data: FinderCore.dataInfo(),
      items: ITEMS.map((item) => ({
        ...FinderCore.brief(item, nowMs),
        shown: shown.has(item.id),
        shortlisted: this.shortlist.includes(item.id),
      })),
    };
  }

  /**
   * The full record of one item.
   *
   * :param id: The item id.
   * :return: The record, or {ok: false, reason, field}.
   */
  getItem(id) {
    const item = FinderCore.find(id);
    if (item === undefined) {
      return { ok: false, field: "id", reason: `There is no item with id "${id}". Read the list for valid ids.` };
    }
    return { ok: true, item: FinderCore.detail(item, App.now().getTime()) };
  }

  /**
   * Change the filters. Fields left out keep their value, unless reset is true, which
   * starts again from the defaults first.
   *
   * :param args: Any of reset, kind, online, effort, verification, feasibleOnly, query.
   * :return: The new filters and the items now shown, or {ok: false, reason, field}.
   */
  setFilters(args) {
    const options = args;
    const check = FinderCore.checkFilters(options);
    if (!check.ok) {
      return check;
    }
    const base = options.reset === true ? FinderCore.defaultFilters() : this.filters;
    const next = { ...base };
    for (const field of ["kind", "online", "effort", "verification", "feasibleOnly", "query"]) {
      if (options[field] !== undefined) {
        next[field] = options[field];
      }
    }
    this.filters = next;
    this.render();
    const shown = FinderCore.visible(this.filters, App.now().getTime());
    return { ok: true, filters: { ...this.filters }, shownCount: shown.length, shownIds: shown.map((item) => item.id) };
  }

  /**
   * Save an item to the shortlist, or take it off.
   *
   * :param id: The item id.
   * :param selected: True to save, false to remove.
   * :return: The shortlist, or {ok: false, reason, field}.
   */
  setShortlisted(id, selected) {
    if (FinderCore.find(id) === undefined) {
      return { ok: false, field: "id", reason: `There is no item with id "${id}". Read the list for valid ids.` };
    }
    const without = this.shortlist.filter((entry) => entry !== id);
    this.shortlist = selected ? [...without, id] : without;
    this.render();
    return { ok: true, shortlist: [...this.shortlist] };
  }

  /**
   * Check a request to clear the shortlist, without changing anything.
   *
   * :param args: expectedCount, the number of saved items the visitor was told about.
   * :return: {ok: true, count, ids} or {ok: false, reason, field}.
   */
  checkClear(args) {
    if (this.shortlist.length === 0) {
      return { ok: false, field: "expectedCount", reason: "The shortlist is already empty." };
    }
    if (args.expectedCount !== this.shortlist.length) {
      return {
        ok: false,
        field: "expectedCount",
        reason: `The shortlist now has ${this.shortlist.length} items, not ${args.expectedCount}. Read it again before clearing.`,
      };
    }
    return { ok: true, count: this.shortlist.length, ids: [...this.shortlist] };
  }

  /**
   * Empty the shortlist. The visitor has already confirmed.
   *
   * :param args: expectedCount, as for checkClear().
   * :return: {ok: true, cleared} or {ok: false, reason, field}.
   */
  clearShortlist(args) {
    const check = this.checkClear(args);
    if (!check.ok) {
      return check;
    }
    this.shortlist = [];
    this.render();
    return { ok: true, cleared: check.count };
  }

  /**
   * Switch the page's language.
   *
   * :param language: "en" or "zh-Hant", or an event from a button, which has bound its own.
   * :return: The language, or {ok: false, reason, field}.
   */
  setLanguage(language) {
    if (!Words.LANGUAGES.includes(language)) {
      return { ok: false, field: "language", reason: `language must be one of: ${Words.LANGUAGES.join(", ")}.` };
    }
    this.language = language;
    this.render();
    return { ok: true, language: language };
  }

  // ---- Page handlers. They call the operations above. ----

  /**
   * Read the filter controls and apply them.
   */
  readControls() {
    this.setFilters({
      kind: this.kind.value,
      online: this.online.value,
      effort: this.effort.value,
      verification: this.verification.value,
      feasibleOnly: this.feasible.checked,
      query: this.query.value,
    });
  }

  /**
   * The Clear button: ask the visitor, in the browser's own dialog, then clear. The
   * assistant's version goes through the confirmation in site.js instead.
   */
  askClear() {
    const count = this.shortlist.length;
    if (count === 0) {
      this.shortlistStatus.textContent = this.say(Words.UI.noneToClear);
      return;
    }
    const question = this.language === "en"
      ? `Clear all ${count} saved items? This cannot be undone.`
      : `要清空全部 ${count} 筆候選嗎？無法復原。`;
    if (typeof window !== "undefined" && typeof window.confirm === "function" && !window.confirm(question)) {
      return;
    }
    this.clearShortlist({ expectedCount: count });
  }

  // ---- Drawing. ----

  /**
   * Pick the words for the current language.
   *
   * :param entry: An object with one value per language.
   * :return: The text.
   */
  say(entry) {
    return Words.pick(entry, this.language);
  }

  /**
   * Redraw everything from the state.
   */
  render() {
    if (document.documentElement) {
      document.documentElement.lang = this.language === "en" ? "en" : "zh-Hant";
    }
    for (const [id, entry] of Object.entries(Words.TEXT)) {
      const element = document.querySelector(`#${id}`);
      if (element !== null) {
        element.textContent = this.say(entry);
      }
    }
    this.renderControls();
    this.renderResults();
    this.renderShortlist();
    document.querySelector("#lang-en").setAttribute("aria-pressed", String(this.language === "en"));
    document.querySelector("#lang-zh").setAttribute("aria-pressed", String(this.language === "zh-Hant"));
  }

  /**
   * Rebuild the filter controls in the current language and show the current filters.
   */
  renderControls() {
    const controls = { kind: this.kind, online: this.online, effort: this.effort, verification: this.verification };
    for (const [field, select] of Object.entries(controls)) {
      const options = Object.entries(Words.OPTIONS[field]).map(([value, label]) => new Option(this.say(label), value));
      select.replaceChildren(...options);
      select.value = this.filters[field];
    }
    this.feasible.checked = this.filters.feasibleOnly;
    if (this.query.value !== this.filters.query) {
      this.query.value = this.filters.query;
    }
  }

  /**
   * Draw the cards for the items the filters show.
   */
  renderResults() {
    const nowMs = App.now().getTime();
    const shown = FinderCore.visible(this.filters, nowMs);
    this.count.textContent = this.language === "en"
      ? `${shown.length} of ${ITEMS.length} items shown.`
      : `顯示 ${shown.length} / ${ITEMS.length} 筆。`;
    this.results.replaceChildren(...shown.map((item) => this.card(item, nowMs)));
  }

  /**
   * Build one card.
   *
   * :param item: A catalog row.
   * :param nowMs: The current time.
   * :return: A list item element.
   */
  card(item, nowMs) {
    const text = item[this.language === "en" ? "en" : "zh"];
    const li = document.createElement("li");
    li.className = "card";
    li.dataset.id = item.id;
    const title = document.createElement("h3");
    title.textContent = text.name;
    const meta = document.createElement("p");
    meta.className = "meta";
    meta.textContent = [
      this.say(Words.UI.kindValue[item.kind]),
      this.say(Words.STATUS[FinderCore.status(item, nowMs)]),
      this.say(Words.VERIFICATION[item.verification]),
    ].join(" · ");
    const deadline = document.createElement("p");
    deadline.textContent = `${this.say(Words.UI.deadline)}: ${this.deadlineLine(item, nowMs)}`;
    const prize = document.createElement("p");
    prize.textContent = `${this.say(Words.UI.prize)}: ${text.prize}`;
    const facts = document.createElement("p");
    facts.textContent = `${this.say(Words.UI.online)}: ${this.say(Words.UI.onlineValue[item.online])} · ${this.say(Words.UI.effort)}: ${this.say(Words.UI.effortValue[item.effort])}`;
    const note = document.createElement("p");
    note.textContent = text.note;
    li.append(title, meta, deadline, prize, facts, note);
    if (item.blockers.length > 0) {
      li.append(this.labelList(Words.UI.blockers, item.blockers, BLOCKER_LABELS, "blockers"));
    }
    if (item.flags.length > 0) {
      li.append(this.labelList(Words.UI.cautions, item.flags, FLAG_LABELS, "flags"));
    }
    li.append(this.linkLine(item), this.saveButton(item));
    return li;
  }

  /**
   * The deadline and the days left, as a line.
   *
   * :param item: A catalog row.
   * :param nowMs: The current time.
   * :return: Text.
   */
  deadlineLine(item, nowMs) {
    const text = FinderCore.deadlineText(item);
    if (text === null) {
      return this.say(Words.STATUS.no_deadline_recorded);
    }
    const days = FinderCore.daysLeft(item, nowMs);
    return days === null ? text : `${text} · ${days} ${this.say(Words.UI.daysLeft)}`;
  }

  /**
   * A short list of labels under a heading word.
   *
   * :param heading: The heading words.
   * :param codes: The codes to show.
   * :param labels: The label table for these codes.
   * :param className: A class for styling.
   * :return: A paragraph element.
   */
  labelList(heading, codes, labels, className) {
    const paragraph = document.createElement("p");
    paragraph.className = className;
    const key = this.language === "en" ? "en" : "zh";
    paragraph.textContent = `${this.say(heading)}: ${codes.map((code) => labels[code][key]).join("; ")}`;
    return paragraph;
  }

  /**
   * The link line: the research note's links, or a note that it has none.
   *
   * :param item: A catalog row.
   * :return: A paragraph element.
   */
  linkLine(item) {
    const paragraph = document.createElement("p");
    if (item.urls.length === 0) {
      paragraph.textContent = this.say(Words.UI.noLink);
      return paragraph;
    }
    for (const url of item.urls) {
      const link = document.createElement("a");
      link.href = url;
      link.rel = "noopener noreferrer";
      link.textContent = new URL(url).host + new URL(url).pathname.replace(/\/$/, "");
      paragraph.append(link, " ");
    }
    return paragraph;
  }

  /**
   * The Save or Remove button of a card.
   *
   * :param item: A catalog row.
   * :return: A button element.
   */
  saveButton(item) {
    const saved = this.shortlist.includes(item.id);
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = this.say(saved ? Words.UI.saved : Words.UI.save);
    button.setAttribute("aria-pressed", String(saved));
    button.addEventListener("click", this.setShortlisted.bind(this, item.id, !saved));
    return button;
  }

  /**
   * Draw the shortlist.
   */
  renderShortlist() {
    const key = this.language === "en" ? "en" : "zh";
    this.shortlistEmpty.hidden = this.shortlist.length > 0;
    this.clearButton.hidden = this.shortlist.length === 0;
    const rows = this.shortlist.map((id) => {
      const item = FinderCore.find(id);
      const li = document.createElement("li");
      const label = document.createElement("span");
      label.textContent = `${item[key].name} — ${FinderCore.deadlineText(item) || this.say(Words.STATUS.no_deadline_recorded)}`;
      const remove = document.createElement("button");
      remove.type = "button";
      remove.textContent = this.say(Words.UI.remove);
      remove.addEventListener("click", this.setShortlisted.bind(this, id, false));
      li.append(label, " ", remove);
      return li;
    });
    this.shortlistItems.replaceChildren(...rows);
    this.shortlistStatus.textContent = this.shortlist.length === 0
      ? ""
      : (this.language === "en" ? `${this.shortlist.length} saved.` : `已儲存 ${this.shortlist.length} 筆。`);
  }
}

// Start only on the site's page. The action bridge imports this file's logic from
// finder-core.js instead, in a frame that has none of the page's elements.
if (typeof document !== "undefined" && document.querySelector("#results")) {
  App.page = new App();
  App.page.start();
}
