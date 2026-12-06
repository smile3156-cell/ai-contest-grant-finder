# AI Contest & Grant Finder for Individuals 個人可報的 AI 競賽與補助 Finder

A small static website, in English and Traditional Chinese, that lists online AI
contests, grants, bounties, AI data jobs and government tenders, and says for each one
whether a single person living in Taiwan, with no budget, could really take part. It has
an assistant built into the page that runs in the visitor's browser with the visitor's
own LLM key.

Made for the [Open Agentic Web Challenge](https://cognizant-agenticweb.devpost.com/)
with the `agentify-website` skill from
[cognizant-ai-labs/agentic-web](https://github.com/cognizant-ai-labs/agentic-web).
Plain HTML, CSS and JavaScript modules, no dependencies and no build step for the page.

**Status:** built and tested locally. Live site: https://smile3156-cell.github.io/ai-contest-grant-finder/

## What it does

- **28 items** from one research note (`data.js`), each with: kind, prize, deadline in
  Taipei time (UTC+8), days left, whether it is fully online, whether one person can
  enter, whether Taiwan is allowed, a rough effort level, hard blockers (company needed,
  team of 2, live presentation, bank restriction, closed ...) and cautions.
- **Every item says how well its facts were checked:** `official-rules` (the note read
  the organiser's own page or rules) or `secondary` (seen only on an aggregator or a
  third party, check the official page first). Nothing is shown as confirmed unless the
  note confirmed it.
- Filters: search, kind, fully online, most effort allowed, official sources only, and
  "only what I could still do alone" (on by default). A shortlist that lives in the tab.
  A language switch.
- **The assistant** reads the list, narrows it, saves items to the shortlist, switches
  the language, and explains each fact. It cannot register anyone, send anything, look
  anything up live or promise a win, and it says so.

## Run it

Needs Node 22 or newer. From this folder:

```shell
node /path/to/agentic-web/skills/agentify-website/scripts/serve_site.mjs . --port 8080
```

(`serve_site.mjs` is in the official repository. It serves this folder and sends the CORS
header on the public files.) Open http://127.0.0.1:8080/. Do not open `index.html` from
disk: browsers do not run JavaScript modules from `file://` pages.

The page works without the assistant. To use the assistant, open **⚙ AI model settings**
under "Ask the finder", paste your own LLM API key (hosted Otari is the default router;
other providers work too) and select **Save and start**. When you have finished trying a
key, select **Delete setup** under **Advanced settings (optional)** and close the tab:
the tab keeps using the key until it is closed. The assistant sends your messages, and the
page data it reads, to the LLM provider you choose. This site keeps no key and pays for
no model calls.

## Test

```shell
node --test "tests/*.test.mjs"
```

The tests use the real runtime and the real page code with a scripted model, so they
make no call to any LLM provider. They check that the network is valid, that each action
works and refuses what it should, that the page's own controls and the assistant follow
the same rules, that the confirmation dialog for the one irreversible action
(`clear_shortlist`) shows the real call and changes nothing when declined, that the
catalog is complete, and that one model call stays under 16,000 characters.

## Rebuild the network

`contest_finder.hocon` is the source of truth. After editing it or `agent-manifest.json`:

```shell
node /path/to/agentic-web/skills/agentify-website/scripts/build_network.mjs contest_finder.hocon --manifest agent-manifest.json
```

This writes `contest_finder.network.json`, `agent-mcp.json`, `.well-known/*` and
`bridge/*`. Do not edit those by hand, and do not edit `runtime/`.

## Files

| File | What it is |
| --- | --- |
| `index.html`, `styles.css`, `favicon.svg` | The page |
| `script.js` | The page's code. `App.page` holds the state; every operation checks its whole input |
| `finder-core.js` | The filtering and deadline rules, with no page code |
| `data.js` | The catalog, with `verification` on every row |
| `site-actions.js` | Registers the six assistant actions (`website_*` tools): `get_finder_state`, `get_item`, `set_filters`, `set_shortlisted`, `set_language` and `clear_shortlist` (the one that asks first) |
| `site.js` | Mounts the assistant and writes the confirmation dialog |
| `contest_finder.hocon` | The agent network source (one front agent, `finder_assistant`) |
| `contest_finder.network.json` | The published, resolved network. Generated |
| `agent-manifest.json`, `links.json` | The site's manifest and linking metadata |
| `agent-mcp.json`, `.well-known/`, `bridge/` | Discovery files and the action bridge. Generated |
| `runtime/` | The browser runtime, copied unchanged from the official repository |
| `tests/` | Node tests |
| `VIDEO_SCRIPT.zh-Hant.md`, `SUBMISSION_DRAFT.md` | Drafts for the contest submission |

## Network URL and other agent sites

Once hosted, the network is at `https://<host>/<path>/contest_finder.network.json`, and
the manifest at `agent-manifest.json` beside it. The hosting must send the CORS header
on these public files. Other agent sites that call this network get no site tools,
because the bridge shares no actions, so their assistant points visitors to this site's
page. The assistant calls no partner sites.

## Limits to know about

- Facts come from one research note dated 2026-12-02. Deadlines, prizes and rules can
  change. The organiser's page decides.
- The assistant has not yet been run against a live LLM in a browser. The tests use a
  scripted model.
- Not legal, tax or financial advice. No prize is promised.

## Licence

Apache-2.0. See `LICENSE` and `NOTICE`.
