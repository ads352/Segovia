# Build the Aqueduct — handoff

Self-guided web game about trust at work, for anyone who visits the link (GitHub Pages: https://ads352.github.io/Segovia/).
It started as the live game for Group E's 6-minute talk at the IE EMBA Self-Leadership Week in Segovia (Oct 2026);
since Dec 2026 it is self-navigated: no presenter, no Kahoot, no timer.
Topic: acting on team feedback, and closing the loop, builds trust and psychological safety.
Framework: **Ask · Listen · Act · Tell**. Story: everyone says listen; but people don't speak unless you ask;
and they never speak again if you don't act and tell. "Tell" is the keystone.
Presented by Group E: Lina, Omar, Paul, Ariel, Rodrigo, Sultan (first names only on screen; the site is public, so no photos or full names).
Owner: Ariel (engineering director, EMBA student). Audience: anyone with the link, on desktop or phone.

## What exists
- `index.html` — the whole game. One file, vanilla HTML/CSS/JS, no build step, no dependencies.
- Only external call: Google Fonts (Bricolage Grotesque, Atkinson Hyperlegible). Falls back to system sans if offline.
- Open by double-clicking `index.html`, or visit the GitHub Pages site (deploys from `main`).
- A published copy exists as a claude.ai artifact (version 1). This folder is now the source of truth.

## How visitors use it
- On-screen buttons on every screen: `← Back` (disabled at the start) and a primary forward button
  (`Next`, `Start`, `Two weeks later`, `See the arch`, `Play again`). Rounds have no forward button: click an answer.
- Keyboard also works: `1`–`4` choose, `→`/`Space`/`Enter`/`PageDown` next, `←`/`Backspace`/`PageUp` back
  (including undoing a choice; snapshot stack `past`), `R` start again, `F` full screen, `?` show/hide key hints.
  Space/Enter on a focused button just clicks that button.
- Each result screen has a lesson box (`LESSONS`): which of Ask/Listen/Act/Tell that choice covered, and one line on why.
- On phones the page scrolls; after a choice or a scene change it scrolls back to the arch (`toTop`) so stones are seen moving.
- Link previews: `<meta name="description">` and Open Graph title/description in the head.

## Layout follows the window shape
- Wide windows use two columns. Narrow ones (aspect ratio ≤ 5:4, or width ≤ 820px) stack the arch above a short panel,
  hide `.wide-only` lines (including "What do you do?") and, on result screens, show only the chosen card.
- Phones (≤ 600px): 15px type, full-size arch, page scrolls; the footer keyboard hint is hidden.

## Scene flow
`open (3 steps) → setup → round 1 → result → round 2 → result → round 3 → result → close`
- `open`: the framework reveals step by step (`OPEN_STEPS`): Listen → Ask → Act + Tell. Space advances each step.
  Each step shows a supporting line from the week's sessions (`src`, `by`).
  The opening panel is built once with room for all lines, so the framework boxes never move; each step only
  toggles classes: the next box lights up (with a short glow), the new line fades in, earlier lines grey out, the quote cross-fades.
- `setup`: Segovia hook and game rules.
- `close`: arch result plus framework score (how many of 3 rounds each step was done), and the "this week" ask.
## Game rules (in `ROUNDS` and `choose()`)
- Arch has 9 voussoirs. Start at 3 stones (`START`), goal 9 (`TARGET`). Keystone fills last (`FILL_ORDER`).
- Each round: one team member's feedback, four leader reactions:
  1. Defend → −1 stone, character shrinks (failed to listen)
  2. Listen only → 0, character dims
  3. Act, don't tell → +2 on the spot (looks as good as 4), then two weeks later one stone cracks (−1, net +1)
  4. Act and tell → +2, character brightens
- Not obvious on purpose: answers are shown as plain actions with no labels, in a different order each
  round (`order` in `ROUNDS`). Labels are revealed on the result screen. Keys 1–4 pick the shown position.
- Each round starts with what the leader asked (`ask` in `ROUNDS`), so Ask and Listen are shown, and the vote is about Act and Tell.
- Round 3 bonus: closing the loop in round 3 after closing it earlier gives +1 extra and lights up the whole team.
- Arch only completes if the room closes the loop at least twice. This is intentional: "act, don't tell" every round must fail.

## Delayed consequences (the core teaching mechanic, in `next()` and the `later` scene)
- No separate scene: the consequence is one "Two weeks later" line (`st.later`) at the top of the next round, plus the team animation.
- If the round was "act, don't tell", that line is the crack line (`crack` in `ROUNDS`) and a stone falls. After round 3 it shows on the closing screen.
- If round 1 is ignored (delta ≤ 0), Marta goes silent and grey.
- If round 1 closed the loop, Marta disagrees openly in the meeting.
- Before round 3: Priya joins; if any loop was closed, Jonas and Lea also join. If round 2 was ignored, Rui goes silent.

## Links to the Segovia week (Self-Leadership Week, Oct 2026)
- Original brief (Oct 2026): Appreciative Inquiry in a company, 6-minute group presentation, free format.
- Opening step 1 has no quote on purpose: "listen" is the familiar claim the next two steps complicate.
- Opening step 2: "The questions we ask influence what people notice, discuss, and believe is possible" (Appreciative Inquiry, Tania Romero).
- Opening step 3: "Asking without acting erodes trust faster than not asking at all" (Workplace Wellbeing Practices, Juan Luis Ramón).
- Rounds are Clarke's "sliding door moments" from Psychological Safety (Eva Herber): challenging the status quo (Marta),
  sharing an idea (Rui), admitting a mistake (Priya); joining a team appears when Jonas and Lea join.
- Psychological safety is team-level, trust is between people (Eva Herber), hence "Trust builds psychological safety".
- Closing: "Trust is built in very small moments" (Brené Brown, quoted in Psychological Safety);
  arch label "Growth is individual. Success is collective." (Burn On Awareness, Marcos Cajina).
- `Build-the-Aqueduct.pdf`: snapshot of the presentation-day version (Oct 2026), not the current self-guided one.

## Content
- Characters: Marta (senior engineer), Rui (design engineer), Priya (graduate engineer). Generic engineering-team names.
- Copy lives in the `ROUNDS` array and in the `render()` scene templates. Plain English, short sentences.
- Segovia hook: the aqueduct stands with no mortar, stones carry each other.

## Design
- Single dark "dusk" look. Tokens in `:root`: sky blues, granite stones, amber accent, red/green for outcomes.
- Type scales with min(width, height) so desktop windows fit without scrolling; phones scroll.
- Arch has a faint upper tier of small arches (`.tier`), Segovia's two-tier signature.
- Face moods change real size (font-size), never `transform: scale`, so faces never overlap each other or the caption.
- Opening panel is built once with room for every line, so the framework boxes never move.
- Overlap/overflow sweep (every scene, three vote paths): 1920×1080, 1366×768, 1280×720, 1024×768, 960×950, 768×1024,
  and phones 390×844, 360×740 (vertical scroll allowed there). Zero overlaps, no sideways scroll.
- Favicon: inline base64 SVG (stone arch with amber keystone on the dusk background), so it works offline.
- Respects `prefers-reduced-motion`.

## Hard constraints (don't break these)
- Keep 3 rounds; the whole game should take about 5 minutes.
- No backend, no live AI calls, no tracking. One static file that works offline (fonts fall back to system sans).
- Every scene must keep the message legible: leaders must act AND report back.

## Possible next steps (not requested yet, ask Ariel)
- Replace generic scenarios with real stories from the presenters' teams.
- Presenter notes / speaker script per scene (e.g. a hidden notes overlay on `N`).
- Embed the fonts as base64 so it is fully offline.
- Optional sound effects on stone drop/fall (needs a click first to unlock audio).

## Testing
- Open `index.html`, play all three rounds with different vote combos:
  - Keys are display positions. Act and tell is 2, 3, 1. Act, don't tell is 1, 4, 2.
  - 2, 3, 1 (always act and tell) → arch completes, team grows
  - 1, 4, 2 (always act, don't tell) → +2 each round, a stone cracks each time, ends at 6, Tell 0/3
  - 3, 1, 1 (defend, listen only, act and tell) → Marta silent, Rui silent, no bonus, 4 stones
- Check at 1920×1080, at a narrow window and on a phone size.
- `node --check` on the extracted script catches syntax errors.
