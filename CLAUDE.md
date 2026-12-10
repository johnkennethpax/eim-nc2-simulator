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
js/labs.js      runBender (PVC offset), runBends (360° counter), runStraps, runSizing (breaker/wire), runGround (rod + 25 Ω rule)
js/app.js       hash router (#home #basic #common #core #mock and one id per module), MODS registry, home/group/module pages, runMock (timed mock assessment, critical items)
tests/          Playwright smoke tests
```

## Conventions
- Mobile first (Ken studies on his phone). Tap targets ≥ ~26 px; SVG boards use viewBox and scale to width.
- PEC values are from secondary study sources, not the Code text. Keep the "verify in PEC" tag (`V` in data.js) on any code value. Don't present them as confirmed.
- Supply convention: "N/L2" = unswitched side. Many PH homes have both supply wires live (L1/L2, 230 V); the switch always breaks Line 1. The trainer's convention wins.
- Competency names match the TESDA TR / achievement chart (Basic 18 h, Common 24 h, Core 154 h).
- Hash route names must be plain words (no `#/path`).
- Progress lives in localStorage only.

## Test
```
pip install playwright && python -m playwright install chromium
python tests/test_site.py
```
Expected: all five task answers PASS, each planted fault is flagged, every route loads, the mock assessment ends "Competent", no page errors.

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
- Achievement-chart self-check page (elements with C ticks).
- Insulation-resistance test step in the wiring lab meter.
