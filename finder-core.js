// The finder's rules, with no page code, so the page, the assistant and the bridge frame
// all use the same ones. Nothing here reads or changes the page.
import { ITEMS, BLOCKER_LABELS, FLAG_LABELS, DATA_AS_OF, DATA_SOURCE } from "./data.js";

/**
 * Rules for filtering, sorting and describing the catalog in data.js.
 */
export class FinderCore {
  static DAY_MS = 24 * 60 * 60 * 1000;
  static TAIPEI_OFFSET_MS = 8 * 60 * 60 * 1000;
  static CLOSING_SOON_DAYS = 7;

  static KINDS = ["contest", "grant", "bounty", "ai-data", "tender"];
  static ONLINE_CHOICES = ["any", "yes"];
  static EFFORT_CHOICES = ["any", "low", "medium", "high"];
  static VERIFICATION_CHOICES = ["any", "official-rules"];
  static EFFORT_RANK = { low: 1, medium: 2, high: 3 };

  /**
   * The filters a visitor starts with: only things a solo person in Taiwan could still
   * do, in any kind.
   */
  static defaultFilters() {
    return {
      kind: "any",
      online: "any",
      effort: "any",
      verification: "any",
      feasibleOnly: true,
      query: "",
    };
  }

  /**
   * All item ids, in the catalog's order.
   */
  static itemIds() {
    return ITEMS.map((item) => item.id);
  }

  /**
   * Find one item.
   *
   * :param id: The item id.
   * :return: The catalog row, or undefined.
   */
  static find(id) {
    return ITEMS.find((item) => item.id === id);
  }

  /**
   * The moment an item ends, in milliseconds since 1970.
   *
   * A date with no time (deadlineDate) ends at the end of that day in Taipei.
   *
   * :param item: A catalog row.
   * :return: The time, or null when the note records no deadline.
   */
  static endMs(item) {
    if (item.deadlineUtc) {
      return Date.parse(item.deadlineUtc);
    }
    if (item.deadlineDate) {
      return Date.parse(`${item.deadlineDate}T23:59:59+08:00`);
    }
    return null;
  }

  /**
   * Write a moment as Taipei time, UTC+8, which has no daylight saving.
   *
   * :param ms: Milliseconds since 1970.
   * :return: Text such as "2027-01-12 00:00 (Taipei, UTC+8)".
   */
  static taipeiText(ms) {
    const shifted = new Date(ms + FinderCore.TAIPEI_OFFSET_MS).toISOString();
    return `${shifted.slice(0, 10)} ${shifted.slice(11, 16)} (Taipei, UTC+8)`;
  }

  /**
   * The deadline as text for the visitor.
   *
   * :param item: A catalog row.
   * :return: Taipei time, a date with "time not stated", or null.
   */
  static deadlineText(item) {
    if (item.deadlineUtc) {
      return FinderCore.taipeiText(Date.parse(item.deadlineUtc));
    }
    if (item.deadlineDate) {
      return `${item.deadlineDate} (Taipei date, time not stated)`;
    }
    return null;
  }

  /**
   * Where an item stands now.
   *
   * :param item: A catalog row.
   * :param nowMs: The current time.
   * :return: "closed", "closing_soon" (within 7 days), "open", or "no_deadline_recorded".
   */
  static status(item, nowMs) {
    if (item.blockers.includes("program_closed")) {
      return "closed";
    }
    const end = FinderCore.endMs(item);
    if (end === null) {
      return "no_deadline_recorded";
    }
    if (end < nowMs) {
      return "closed";
    }
    if (end - nowMs <= FinderCore.CLOSING_SOON_DAYS * FinderCore.DAY_MS) {
      return "closing_soon";
    }
    return "open";
  }

  /**
   * Whole days left, rounded down, or null with no deadline or after it.
   *
   * :param item: A catalog row.
   * :param nowMs: The current time.
   * :return: The days, or null.
   */
  static daysLeft(item, nowMs) {
    const end = FinderCore.endMs(item);
    if (end === null || end < nowMs) {
      return null;
    }
    return Math.floor((end - nowMs) / FinderCore.DAY_MS);
  }

  /**
   * Whether a solo person in Taiwan could still take part: no hard blocker and not closed.
   *
   * :param item: A catalog row.
   * :param nowMs: The current time.
   * :return: True when feasible.
   */
  static isFeasible(item, nowMs) {
    return item.blockers.length === 0 && FinderCore.status(item, nowMs) !== "closed";
  }

  /**
   * Check a set of filter values. Every field is optional.
   *
   * :param candidate: The fields to check.
   * :return: {ok: true} or {ok: false, reason, field}.
   */
  static checkFilters(candidate) {
    const choices = {
      kind: ["any", ...FinderCore.KINDS],
      online: FinderCore.ONLINE_CHOICES,
      effort: FinderCore.EFFORT_CHOICES,
      verification: FinderCore.VERIFICATION_CHOICES,
    };
    for (const [field, allowed] of Object.entries(choices)) {
      if (candidate[field] !== undefined && !allowed.includes(candidate[field])) {
        return { ok: false, field: field, reason: `${field} must be one of: ${allowed.join(", ")}.` };
      }
    }
    if (candidate.feasibleOnly !== undefined && typeof candidate.feasibleOnly !== "boolean") {
      return { ok: false, field: "feasibleOnly", reason: "feasibleOnly must be true or false." };
    }
    if (candidate.query !== undefined) {
      if (typeof candidate.query !== "string" || candidate.query.length > 80) {
        return { ok: false, field: "query", reason: "query must be text of at most 80 characters." };
      }
    }
    return { ok: true };
  }

  /**
   * The items that pass the filters, soonest deadline first. Items with no recorded
   * deadline come last, in catalog order.
   *
   * :param filters: A full set of filter values.
   * :param nowMs: The current time.
   * :return: The catalog rows.
   */
  static visible(filters, nowMs) {
    const needle = filters.query.trim().toLowerCase();
    const rows = ITEMS.filter((item) => FinderCore.matches(item, filters, needle, nowMs));
    return rows
      .map((item, index) => ({ item: item, index: index }))
      .sort((a, b) => FinderCore.compareDeadline(a, b))
      .map((entry) => entry.item);
  }

  /**
   * Order two entries by deadline, open ones before closed ones.
   *
   * :param a: An entry with item and index.
   * :param b: An entry with item and index.
   * :return: A sort result.
   */
  static compareDeadline(a, b) {
    const endA = FinderCore.endMs(a.item);
    const endB = FinderCore.endMs(b.item);
    if (endA === null && endB === null) {
      return a.index - b.index;
    }
    if (endA === null) {
      return 1;
    }
    if (endB === null) {
      return -1;
    }
    return endA - endB;
  }

  /**
   * Whether one item passes the filters.
   *
   * :param item: A catalog row.
   * :param filters: A full set of filter values.
   * :param needle: The lowercase search text, possibly empty.
   * :param nowMs: The current time.
   * :return: True when it passes.
   */
  static matches(item, filters, needle, nowMs) {
    if (filters.feasibleOnly && !FinderCore.isFeasible(item, nowMs)) {
      return false;
    }
    if (filters.kind !== "any" && item.kind !== filters.kind) {
      return false;
    }
    if (filters.online === "yes" && item.online !== "yes") {
      return false;
    }
    if (filters.verification === "official-rules" && item.verification !== "official-rules") {
      return false;
    }
    if (filters.effort !== "any") {
      const rank = FinderCore.EFFORT_RANK[item.effort];
      if (rank === undefined || rank > FinderCore.EFFORT_RANK[filters.effort]) {
        return false;
      }
    }
    if (needle !== "") {
      const haystack = [item.id, item.en.name, item.zh.name, item.en.prize, item.en.note, item.zh.note].join(" ").toLowerCase();
      return haystack.includes(needle);
    }
    return true;
  }

  /**
   * One line per item for the assistant's index: enough to choose, without the long text.
   *
   * :param item: A catalog row.
   * :param nowMs: The current time.
   * :return: The short record.
   */
  static brief(item, nowMs) {
    return {
      id: item.id,
      kind: item.kind,
      name: { en: item.en.name, zh: item.zh.name },
      prize: item.en.prize,
      deadlineTaipei: FinderCore.deadlineText(item),
      status: FinderCore.status(item, nowMs),
      daysLeft: FinderCore.daysLeft(item, nowMs),
      online: item.online,
      individual: item.individual,
      taiwan: item.taiwan,
      effort: item.effort,
      blockers: item.blockers,
      verification: item.verification,
    };
  }

  /**
   * The full record of one item, in both languages, with the labels of its blockers and
   * flags and the research note's links.
   *
   * :param item: A catalog row.
   * :param nowMs: The current time.
   * :return: The full record.
   */
  static detail(item, nowMs) {
    return {
      ...FinderCore.brief(item, nowMs),
      feasibleForSoloPersonInTaiwan: FinderCore.isFeasible(item, nowMs),
      en: item.en,
      zh: item.zh,
      blockerLabels: item.blockers.map((code) => ({ code: code, ...BLOCKER_LABELS[code] })),
      flagLabels: item.flags.map((code) => ({ code: code, ...FLAG_LABELS[code] })),
      links: item.urls,
      verificationMeaning: FinderCore.VERIFICATION_MEANING[item.verification],
    };
  }

  static VERIFICATION_MEANING = {
    "official-rules": "The research note read the organiser's own rules or page.",
    "secondary": "Seen only on an aggregator, news or a third party. Check the official page first.",
    "unverified": "A guess or common knowledge the note could not confirm.",
  };

  /**
   * Facts about the data itself.
   *
   * :return: When it was collected and from what.
   */
  static dataInfo() {
    return {
      dataAsOf: DATA_AS_OF,
      source: DATA_SOURCE,
      note: "Rows come from one research note. Prizes, rules and dates can change; the organiser's page decides. Nothing here is advice to enter, and nobody can promise a win.",
    };
  }
}
