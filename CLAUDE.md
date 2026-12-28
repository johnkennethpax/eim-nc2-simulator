# EIM NC II Competency Simulator — project notes for Claude Code

Owner: Ken (GitHub `johnkennethpax`). BS EE student taking TESDA EIM NC II training (Dec 2026 – Jan 2027).
Goal: a phone-friendly practice site that helps him be judged **Competent** in the EIM NC II assessment, deployed on GitHub Pages.

## What it is
Static site, no build step, no dependencies. Open `index.html` directly or serve the folder.

```
index.html      shell + all CSS (light/dark tokens), loads the scripts below in order
js/engines.js   helpers ($, esc, shuffle, Store=localStorage "eimsim-v1", toast) and drill engines:
                runMCQ, runSeq (order steps), runPick (select set), runExplore (numbered hotspots), runFind (find hazards), subTabs
js/data.js      content: booth/panel/hazard SVG scenes + hotspot text, question banks Q.*, sequences SEQ.*, pick sets PICK.*
js/wiring.js    WL: wiring-lab circuit simulator
                - nets via union-find over wires + closed switch contacts + closed breakers (LBUS)
                - analyze(): short detection per breaker (trips), lamp on/off/dim (series), outlet tester status
                - inspect(): code/workmanship flags (switch on neutral, live shell, missing ground, N-G bond downstream, colours, stacked terminals)
                - check(): runs every switch combination per task goal (truth table) + outlet tests + inspect
                - TASKS t1..t5 with component positions, goals and answer wiring (sol)
                - mount(el, {task, mock, phase:'free'|'wire'|'energize', state, onCheck, onWired})
js/jobs.js    JO: plywood-board job orders J1-J5 (orange pipe, octagonal/utility boxes, panel). Phase 1 rough-in (mark, mount boxes, pipe, strap, pull wires);
                phase 2 wiring (tap a box -> close-up, connect wire ends/terminals, MAIN/CB/switch toggles, function test). Reuses WL.analyze/inspect/check
                via an adapter: pulled conductors are fixed wires `R1~0a`/`R1~0b`, user connections are plain pairs. JO.mount(el,{only:'rough'|'wire'})
js/sets.js    ASM: assessment Set A (FDAS) and Set B (CCTV): redrawn plans (grid units = 100 mm), 3-hour checklist/timer, plan-length BOQ estimate, panel/system notes, written-exam banks
js/labs.js      runBender (PVC offset), runBends (360° counter), runStraps, runSizing (breaker/wire), runGround (rod + 25 Ω rule),
                runPvc (illustrated PVC run: picture tool tray + sticky 2.5D wall scene; STEPS lists tool, zone, plain-language text; Guide on/off)
js/days.js      Day 1–26 notes (DATES, DAYS: key points, code cards, practice links `go`, quick-check `q`, checklist),
                CHART (achievement chart, shown on group pages), calculators (CALCS, sub-tab key "calc"), QUIZ, CARDS, REF;
                pages daysPage, dayPage, calcPage, quizPage, cardsPage, pecPage, chartCard
js/app.js       hash router (#home #about #days #day1..#day26 #basic #common #core #mock #calc #quiz #cards #pec and one id per module),
                MODS registry, home/group/module pages, runMock (timed mock assessment, critical items)
tests/          Playwright smoke tests
```

## Conventions
- Mobile first (Ken studies on his phone). Tap targets ≥ ~26 px; SVG boards use viewBox and scale to width.
- Code values carry a tag. "PEC 2017 scan" (`p` in days.js) = matched to Ken's scan of PEC 2017 Part 1, with the section number. Everything else keeps "verify in PEC" (`V` in data.js, `v` in days.js). Never present a value as confirmed; Ken still checks his own copy.
- A day's practice link `{h, s: "subTabKey:index"}` opens a module sub-tab (keys: calc, rough, panel, term, tools).
- Supply convention: "N/L2" = unswitched side. Many PH homes have both supply wires live (L1/L2, 230 V); the switch always breaks Line 1. The trainer's convention wins.
- Competency names match the TESDA TR / achievement chart (Basic 18 h, Common 24 h, Core 154 h).
- Hash route names must be plain words (no `#/path`).
- Progress lives in localStorage only.

## Test
```
pip install playwright && python -m playwright install chromium
python tests/test_site.py
```
Expected: all five task answers PASS, each planted fault is flagged, every route loads (53), all five job orders pass (engine + UI click-through, J5 fault job fails until fixed), the Day 19 quick check is stored, the Core chart has 14 elements, the breaker calculator gives 25 A / 5.5 mm² for 4 kW continuous and up to 15 A / 2.0 mm² for a 1/2 hp motor, the mock assessment ends "Competent", no page errors.
If the Playwright browser download is blocked, set `CHROME=/path/to/chrome`.

## Deploy to GitHub Pages (first time)
Needs the GitHub CLI signed in (`gh auth login`).
```
gh repo create eim-nc2-simulator --public --source=. --remote=origin --push
gh api -X POST repos/johnkennethpax/eim-nc2-simulator/pages -f "source[branch]=main" -f "source[path]=/"
```
Live at https://johnkennethpax.github.io/eim-nc2-simulator/ after a minute or two.
Later updates: commit and `git push`.

## Related files (not in this repo)
- `EIM_NC2_PEC_Notes.pdf/.tex` — day-by-day PEC-based notes.
- `EIM_NC2_Assessment_Guide.pdf/.tex` — core competency notes, wiring diagrams, tips, oral Q&A.
Ken wants LaTeX delivered complete (`\documentclass` … `\end{document}`) for Overleaf.

## Ideas not built yet
- Real assessment date and schedule once the trainer posts it.
- Insulation-resistance test step in the wiring lab meter.
