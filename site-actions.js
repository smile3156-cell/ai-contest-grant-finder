// Registers this website's operations with the agent runtime.
// agent-manifest.json loads this module through "actions.module". Only the names in
// "actions.agentTools" become model tools, called website_<name>.
//
// Each action wraps a method of App.page, so the page's own controls and the assistant
// follow the same rules. Operations return {ok: false, reason, field} when they refuse
// input, before changing anything.
import { App } from "./script.js";
import { FinderCore } from "./finder-core.js";

/**
 * Describes the finder's operations as actions the agents can call.
 */
class SiteActions {
  /**
   * Register every site action with the runtime.
   *
   * :param actions: The runtime registry facade with a register(definition) method.
   */
  static registerActions(actions) {
    actions.register(SiteActions.readStateAction());
    actions.register(SiteActions.readItemAction());
    actions.register(SiteActions.setFiltersAction());
    actions.register(SiteActions.setShortlistedAction());
    actions.register(SiteActions.setLanguageAction());
    actions.register(SiteActions.clearShortlistAction());
  }

  /**
   * Describe the read of the index and the page state.
   *
   * :return: The action definition.
   */
  static readStateAction() {
    return {
      name: "get_finder_state",
      description: "Read today's date in Taipei, the page's filters and language, which items the list shows, the shortlist, and a short index of every item: id, kind, names in English and Chinese, prize, deadline in Taipei time, status, days left, online, individual, Taiwan, effort, blockers and how well it was checked. Changes nothing. Call it before answering about what is on offer or the page, and again in each turn that needs it: the visitor can also use the page.",
      effect: "read",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: SiteActions.readState,
    };
  }

  /**
   * Return a fresh copy of the page state.
   *
   * :return: The page state as plain JSON data.
   */
  static readState() {
    return App.page.getState();
  }

  /**
   * Describe the read of one item's full record.
   *
   * :return: The action definition.
   */
  static readItemAction() {
    return {
      name: "get_item",
      description: "Read the full record of one item by id from website_get_finder_state: prize, note and eligibility in English and Chinese, the labels of its blockers and cautions, the research note's links, and what its 'verification' means. Changes nothing. Call it before you explain one item's rules, prize or links.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["id"],
        properties: {
          id: {
            type: "string",
            enum: FinderCore.itemIds(),
            description: "The item id from website_get_finder_state.",
          },
        },
      },
      execute: SiteActions.readItem,
    };
  }

  /**
   * Read one item through the page's own method.
   *
   * :param args: The validated arguments with id.
   * :return: The record, or {ok: false, reason}.
   */
  static readItem(args) {
    return App.page.getItem(args.id);
  }

  /**
   * Describe the filter change, a reversible write.
   *
   * :return: The action definition.
   */
  static setFiltersAction() {
    return {
      name: "set_filters",
      description: "Call it only when the visitor asks to narrow, widen or search the list. Changes the filters on the visible list; fields you leave out keep their value, and reset true starts again from the defaults first (feasibleOnly true, everything else 'any', no search). Set feasibleOnly false to show items a solo person in Taiwan cannot do or that have closed. Returns the new filters and the ids now shown, or ok false with a reason. The visitor can change them back on the page.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        properties: {
          reset: { type: "boolean", description: "True to start from the default filters before applying the other fields." },
          kind: { type: "string", enum: ["any", ...FinderCore.KINDS], description: "Kind of opportunity." },
          online: { type: "string", enum: FinderCore.ONLINE_CHOICES, description: "'yes' keeps only items fully online." },
          effort: { type: "string", enum: FinderCore.EFFORT_CHOICES, description: "Most work allowed: low, medium (low or medium) or high (any known effort)." },
          verification: { type: "string", enum: FinderCore.VERIFICATION_CHOICES, description: "'official-rules' keeps only items whose organiser pages the research read." },
          feasibleOnly: { type: "boolean", description: "True hides what has a hard blocker or has closed." },
          query: { type: "string", maxLength: 80, description: "Text to search in names, prizes and notes. Empty text clears the search." },
        },
      },
      execute: SiteActions.setFilters,
    };
  }

  /**
   * Apply the filters through the page's own method.
   *
   * :param args: The validated arguments.
   * :return: The new filters and shown ids, or {ok: false, reason}.
   */
  static setFilters(args) {
    return App.page.setFilters(args);
  }

  /**
   * Describe saving or removing one shortlist item, a reversible write.
   *
   * :return: The action definition.
   */
  static setShortlistedAction() {
    return {
      name: "set_shortlisted",
      description: "Call it only when the visitor asks to save an item to, or remove it from, their shortlist. Use an id from website_get_finder_state. selected true saves it, false removes it. The shortlist lives only in this browser tab. Returns the shortlist, or ok false with a reason. This does not register the visitor anywhere.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["id", "selected"],
        properties: {
          id: { type: "string", enum: FinderCore.itemIds(), description: "The item id." },
          selected: { type: "boolean", description: "True to save, false to remove." },
        },
      },
      execute: SiteActions.setShortlisted,
    };
  }

  /**
   * Save or remove through the page's own method.
   *
   * :param args: The validated arguments with id and selected.
   * :return: The shortlist, or {ok: false, reason}.
   */
  static setShortlisted(args) {
    return App.page.setShortlisted(args.id, args.selected);
  }

  /**
   * Describe the language switch, a reversible write.
   *
   * :return: The action definition.
   */
  static setLanguageAction() {
    return {
      name: "set_language",
      description: "Call it only when the visitor asks to switch the page between English and Traditional Chinese. Returns the language, or ok false with a reason. It changes only the page's words; the assistant answers in the language the visitor writes in.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["language"],
        properties: {
          language: { type: "string", enum: ["en", "zh-Hant"], description: "The page language." },
        },
      },
      execute: SiteActions.setLanguage,
    };
  }

  /**
   * Switch the language through the page's own method.
   *
   * :param args: The validated arguments with language.
   * :return: The language, or {ok: false, reason}.
   */
  static setLanguage(args) {
    return App.page.setLanguage(args.language);
  }

  /**
   * Describe the irreversible clearing of the whole shortlist.
   *
   * :return: The action definition.
   */
  static clearShortlistAction() {
    return {
      name: "clear_shortlist",
      description: "Call it only when the visitor asks to empty the whole shortlist; to drop one item use website_set_shortlisted. In the turn you call it, first call website_get_finder_state and wait for its result: expectedCount must be the number of items in its shortlist now, and results from earlier turns are not kept. The browser asks the visitor to confirm. The site refuses an empty shortlist or a count that no longer matches. Returns how many were cleared.",
      effect: "irreversible",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["expectedCount"],
        properties: {
          expectedCount: {
            type: "integer",
            minimum: 0,
            maximum: 100,
            description: "The number of shortlisted items in the latest website_get_finder_state result of this turn.",
          },
        },
      },
      execute: SiteActions.clearShortlist,
    };
  }

  /**
   * Clear through the same function the page's own button uses.
   *
   * :param args: The validated, visitor-confirmed arguments.
   * :return: {ok: true, cleared}, or {ok: false, reason} when the site refuses.
   */
  static clearShortlist(args) {
    return App.page.clearShortlist(args);
  }
}

// The runtime calls the module's registerActions export.
export const registerActions = SiteActions.registerActions;
