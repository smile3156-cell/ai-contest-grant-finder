# Devpost submission draft (English)

> Draft only. Nothing has been submitted, no account has been created, and no site is hosted yet. Fill the `<...>` placeholders after the owner hosts the site and records the video. All materials must be in English (rules: "Language Requirements").

## Project name
AI Contest & Grant Finder for Individuals

## Tagline (one line)
A bilingual finder that tells one person in Taiwan which AI contests and grants they can actually enter, and how well each fact was checked, with an in-browser assistant that uses the visitor's own LLM key.

## Links
- Public site (open agentic website): `<https://HOST/PATH/>`
- Agent network (public, conforming .json): `<https://HOST/PATH/contest_finder.network.json>`
- Manifest: `<https://HOST/PATH/agent-manifest.json>`
- Source code (Apache-2.0): `<public repository URL>`
- Demo video (YouTube, public, under 2 minutes, English subtitles): `<YouTube URL>`

## Inspiration
Contest lists show the prize and the deadline. They rarely say whether a single person, living in one country and spending nothing, can really take part. Many "open" contests turn out to need a registered company, a team of two, a live presentation, or a bank account in another country, and the facts about them are often second-hand. I wanted a small, honest tool for people in that position, starting with my own situation in Taiwan.

## What it does
- Lists 28 online AI contests, grants, bounties, AI data jobs and government tenders from a research note dated 2026-12-02.
- Each card shows the deadline in Taipei time with days left, the prize, whether it is fully online, whether one person can enter, whether Taiwan is allowed, a rough effort level, hard blockers and cautions.
- Every fact carries a verification label. `Official rules` means the note read the organiser's own page. `Second-hand, check first` means it was seen only on an aggregator or a third party. The site never shows a second-hand fact as confirmed.
- Filters (search, kind, fully online, effort, official sources only, "only what I could still do alone"), a shortlist, and an English / Traditional Chinese switch.
- An assistant on the page reads the list through the site's own tools, changes the filters, saves items to the shortlist, switches the language, and explains each item. It states plainly what it cannot do: register anyone, submit entries, look anything up live, give legal or tax advice, estimate odds or promise a prize.

## How it is built (open agentic web)
- Plain HTML, CSS and JavaScript modules. No build step for the page, no server, no dependencies.
- Built with the official `agentify-website` skill from `cognizant-ai-labs/agentic-web`. The browser runtime in `runtime/` is copied unchanged. The network is `contest_finder.hocon`, compiled to `contest_finder.network.json` with the skill's `build_network.mjs`, with the manifest, discovery files and action bridge it generates.
- One front agent, `finder_assistant`. Grounding rules: facts only from `website_*` tool results, an explicit list of what the site cannot do, and decline-by-default for requests outside it.
- Six site actions registered through `site-actions.js`: two reads (`get_finder_state`, `get_item`), three reversible writes (`set_filters`, `set_shortlisted`, `set_language`) and one irreversible action (`clear_shortlist`) that opens the site's own confirmation dialog showing the real call. Each action calls the same method the page's own buttons call, so the page and the assistant follow one set of rules, and operations refuse with a reason before changing anything.
- Bring-your-own-key: the visitor's browser talks to the visitor's chosen LLM provider (hosted Otari is the default router). The site holds no key and pays for no model calls, so it costs nothing to host or to run.
- 20 Node tests run the real runtime and page code with a scripted model: network validity, every action's behaviour and refusals, the confirmation dialog, catalog completeness, and a cap of 16,000 characters per model call.

## Challenges
Keeping the data honest. The finder only helps if it does not overstate what is known, so the catalog stores a verification level for every row, the assistant is told never to present second-hand facts as confirmed, and the tests check that every blocker and caution code has a label in both languages.

## What I learned
Putting every operation behind one page object that both the buttons and the assistant call keeps the assistant from drifting away from the page, and makes the irreversible action's dialog easy to test.

## What's next
Keep the catalog up to date from official pages, add more regions, and let other agentic websites call the finder once the owner decides to share its read-only actions through the bridge.

## Built with
HTML, CSS, JavaScript (ES modules), HOCON, Node.js tests, the Open Agentic Web runtime and the `agentify-website` skill.

## Testing instructions for judges
1. Open `<site URL>`. The page works without the assistant: use the filters and the Save buttons.
2. To try the assistant, open **⚙ AI model settings** under "Ask the finder", enter your own LLM API key (hosted Otari is the default; other providers work), and select **Save and start**. When you finish, select **Delete setup** under **Advanced settings (optional)** and close the tab.
3. Try: "Which contests can I still enter alone from Taiwan, and which close first?", "Show only fully online items with low effort that the research checked against official rules.", "Save the Open Agentic Web Challenge to my shortlist, then clear my whole shortlist." (the browser asks you to confirm), and "Register me for the Open Agentic Web Challenge and guarantee that I win." (it declines).
4. Locally: `node --test "tests/*.test.mjs"` from the repository root.

## "Significantly updated" note
The project was created from scratch on 2026-12-02. `<Confirm on the Devpost page that this is inside the Submission Period before submitting.>`

## Third-party material
The runtime is the official Apache-2.0 runtime, copied unchanged. The catalog is a summary of public information about other organisers' contests; their names are used only to describe them. No copyrighted music or images.
