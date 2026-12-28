/* Router, module registry, home page and the timed mock assessment */
const done = id => { if (!Store.get("done." + id)) { Store.set("done." + id, true); toast("Module completed ✓", "good"); } };
const rep = id => r => { if (r.pass) done(id); };

const GROUPS = {
  basic: { t: "Basic competencies", h: "18 h", d: "Workplace communication, teamwork, career professionalism, occupational health and safety." },
  common: { t: "Common competencies", h: "24 h", d: "Hand tools, mensuration and calculation, technical drawings, quality standards, terminating and connecting." },
  core: { t: "Core competencies", h: "154 h", d: "Roughing-in and wiring, protective devices and grounding, wiring devices, fixtures and switches. The assessment weighs these most." }
};

const MODS = [
  { id: "hazards", g: "basic", t: "Spot the hazards", d: "Find 6 hazards in a workshop booth", el: "Practice OHS · Identify, evaluate, control hazards", run: el => runFind(el, SCENES.hazards, { onDone: () => done("hazards") }) },
  { id: "loto", g: "basic", t: "Lockout / tagout order", d: "Put the 8 LOTO steps in order", el: "Practice OHS · Control hazards and risks", run: el => runSeq(el, SEQ.loto, { report: rep("loto"), maxMist: 1 }) },
  { id: "ppe", g: "basic", t: "Pick the PPE", d: "Choose the right protective equipment", el: "Practice OHS · Maintain OHS awareness", run: el => runPick(el, PICK.ppe, { report: rep("ppe") }) },
  { id: "ohs", g: "basic", t: "OHS questions", d: "Shock rescue, fire, ladders, housekeeping", el: "Practice occupational health and safety procedures", run: el => runMCQ(el, Q.ohs, { report: rep("ohs") }) },
  { id: "people", g: "basic", t: "Communication, teamwork, professionalism", d: "What to say and do on the job", el: "Workplace communication · Teamwork · Career professionalism", run: el => runMCQ(el, Q.people, { report: rep("people") }) },

  { id: "tools", g: "common", t: "Hand tools", d: "Right tool for each task, plus a toolkit pick", el: "Use hand tools · Identify, request, receive tools", run: el => subTabs(el, [{ t: "Quiz", run: b => runMCQ(b, Q.tools, { report: rep("tools") }) }, { t: "Pack your toolkit", run: b => runPick(b, PICK.tools, { maxExtra: 0, maxMiss: 1 }) }], "tools") },
  { id: "measure", g: "common", t: "Mensuration and meters", d: "Units, quantities, DMM and clamp meter use", el: "Perform mensuration and calculations", run: el => { runMCQ(el, Q.measure, { report: rep("measure") }); } },
  { id: "drawings", g: "common", t: "Plans and symbols", d: "Read symbols, scales, riser and title block", el: "Prepare and interpret technical drawings", run: el => runMCQ(el, Q.drawings, { report: rep("drawings") }) },
  { id: "quality", g: "common", t: "Accept or reject", d: "Spot defective materials and workmanship", el: "Apply quality standards", run: el => runMCQ(el, Q.quality, { report: rep("quality") }) },
  { id: "terminate", g: "common", t: "Splices and terminations", d: "Choose splices, then terminate a device in order", el: "Terminate and connect electrical wiring", run: el => subTabs(el, [{ t: "Quiz", run: b => runMCQ(b, Q.terminate, { report: rep("terminate") }) }, { t: "Device termination order", run: b => runSeq(b, SEQ.device) }], "term") },

  { id: "booth", g: "core", t: "Booth tour", d: "Your booth, drawn from your photos: 12 parts explained", el: "All three core units", run: el => runExplore(el, SCENES.booth, { onDone: () => done("booth") }) },
  { id: "rough", g: "core", t: "Roughing-in lab", d: "Offset bender, bend counter, strap checker, PVC and pulling steps", el: "Core 1 · Install PVC conduit; Prepare for cable pulling; Wiring layout",
    run: el => subTabs(el, [{ t: "Offset bender", run: runBender }, { t: "Bend counter", run: runBends }, { t: "Strap checker", run: runStraps },
      { t: "Board job order", run: b => JO.mount(b, { only: "rough", onRough: () => rep("rough")({ pass: true }) }) }, { t: "PVC run", run: b => runPvc(b, { report: rep("rough") }) }, { t: "Wire pulling steps", run: b => runSeq(b, SEQ.pull) }], "rough") },
  { id: "wiring", g: "core", t: "Wiring lab", d: "Wire S1, two-gang, 3-way, outlets and the full booth; meter and function test", el: "Core 2 · Install lighting fixture and auxiliary outlet; Core 3 · Install wiring devices, switches",
    run: el => subTabs(el, [{ t: "Job orders", run: b => JO.mount(b, { only: "wire", onPass: () => { if (["j1", "j2", "j3", "j4"].every(k => Store.get("jo.pass." + k))) done("wiring"); } }) },
      { t: "Terminal practice", run: b => WL.mount(b, { onCheck: r => { if (r.ok) { const k = Store.get("wl.task", "t1"); Store.set("wlpass." + k, true); if (k === "t5") done("wiring"); } } }) }], "wiring") },
  { id: "sets", g: "core", t: "Assessment sets A and B", d: "The two practical drawings (FDAS and CCTV): plan, 3-hour plan, materials, written exam", el: "All core units · actual wiring (3 hours) and written exam", run: el => ASM.run(el) },
  { id: "panel", g: "core", t: "Panel, protection and grounding", d: "Panel anatomy, breaker sizing, ground rod, panel and testing steps", el: "Core 1 · Install distribution panel; Core 2 · Install protective devices, grounding",
    run: el => subTabs(el, [{ t: "Panel anatomy", run: b => runExplore(b, SCENES.panel, { onDone: () => done("panel") }) }, { t: "Breaker sizing", run: runSizing }, { t: "Ground rod", run: runGround },
      { t: "Panel install steps", run: b => runSeq(b, SEQ.panel) }, { t: "Grounding steps", run: b => runSeq(b, SEQ.ground) }, { t: "Tests before energizing", run: b => runSeq(b, SEQ.tests, { maxMist: 1 }) }], "panel") },
  { id: "oral", g: "core", t: "Oral questioning drill", d: "10 random questions assessors commonly ask", el: "Underpinning knowledge for all core units", run: el => runMCQ(el, Q.oral, { take: 10, report: rep("oral") }) }
];

/* ---------- Mock assessment ---------- */
function runMock(el) {
  const M = { t0: null, stage: -1, res: [], wl: {} };
  let tick = null;
  const ORDER = [
    { k: "brief", t: "Read the job order and confirm instructions", crit: false },
    { k: "ppe", t: "Wear the correct PPE", crit: true },
    { k: "tools", t: "Prepare tools", crit: false },
    { k: "plan", t: "Interpret the plan", crit: false },
    { k: "rough", t: "Roughing-in sequence", crit: false },
    { k: "wire", t: "Wire the booth (MAIN locked out)", crit: false },
    { k: "tests", t: "Tests before energizing", crit: true },
    { k: "energize", t: "Energize with permission and function test", crit: true },
    { k: "notify", t: "Notify completion and housekeeping", crit: false },
    { k: "oral", t: "Oral questioning", crit: false }
  ];
  function fmt(ms) { const s = Math.floor(ms / 1000); return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; }
  function start() {
    const best = Store.get("mock.best", null);
    el.innerHTML = `<div class="card"><h2>Timed mock assessment</h2>
      <p>This runs like a TESDA practical: you get a job order, then you prepare, rough-in, wire, test, energize with permission, notify completion and answer oral questions.</p>
      <ul class="sm"><li><b>Critical items</b> (one miss = not yet competent): correct PPE, tests before energizing, a working installation with no code faults, and zero safety strikes.</li>
      <li>Safety strikes: touching wires while live, energizing without permission, using the ohmmeter on a live circuit.</li>
      <li>Target time: under 30 minutes in the simulator.</li></ul>
      ${best ? `<p class="sm">Your best: ${best.ok ? "Competent" : "Not yet competent"} in ${best.time}.</p>` : ""}
      <button class="btn bgo">Start the mock assessment</button></div>`;
    $(".bgo", el).onclick = () => { M.t0 = Date.now(); M.stage = 0; M.res = []; M.wl = {}; tick = setInterval(() => { const t = $(".timer", el); if (t) t.textContent = fmt(Date.now() - M.t0); }, 1000); stage(); };
  }
  function next(r) { M.res[M.stage] = r; M.stage++; if (M.stage >= ORDER.length) finish(); else stage(); }
  function cont(box, r) { const b = document.createElement("button"); b.className = "btn"; b.textContent = "Continue →"; b.onclick = () => next(r); box.appendChild(b); }
  function stage() {
    const st = ORDER[M.stage];
    el.innerHTML = `<div class="card"><span class="timer">${fmt(Date.now() - M.t0)}</span><p class="sm mute" style="margin:0">Step ${M.stage + 1} of ${ORDER.length}${st.crit ? ' · <b style="color:var(--bad)">critical</b>' : ""}</p>
      <div class="bar"><i style="width:${(M.stage / ORDER.length) * 100}%"></i></div><h2>${esc(st.t)}</h2><div class="box"></div></div>`;
    const box = $(".box", el);
    const after = (pass, detail) => r => { cont(box, { pass: pass(r), detail: detail(r) }); };
    if (st.k === "brief") {
      box.innerHTML = `<div class="note"><b>JOB ORDER · Booth 3</b><br>Install from the plan: <b>CB1 lighting</b>: L1 controlled by single-pole switch S1; L2 controlled from two 3-way switches A and B. <b>CB2 outlets</b>: two duplex convenience outlets CO1 and CO2 with equipment ground. Supply: panelboard already mounted. Follow the PEC and safety procedures.</div><div class="q1"></div>`;
      runMCQ($(".q1", box), [{ q: "Before you touch any tool, what do you do?", o: ["Read the plan, confirm the instructions with the assessor and check the materials", "Start cutting PVC to save time", "Energize the panel to see if it works", "Copy the booth beside you"], a: 0, e: "Communicate and confirm work instructions is a critical item." }], { onDone: after(r => r.score === 1, r => (r.score === 1 ? "Confirmed instructions" : "Skipped confirming instructions")) });
    }
    if (st.k === "ppe") runPick(box, PICK.ppe, { onDone: after(r => r.pass, r => (r.pass ? "Correct PPE" : `${r.miss} missing, ${r.extra} wrong`)) });
    if (st.k === "tools") runPick(box, PICK.tools, { maxMiss: 1, maxExtra: 0, onDone: after(r => r.pass, r => `${r.miss} missing, ${r.extra} unnecessary`) });
    if (st.k === "plan") runMCQ(box, Q.drawings.filter(q => q.fig), { take: 3, passRatio: 0.66, onDone: after(r => r.pass, r => `${r.score}/${r.total} symbols`) });
    if (st.k === "rough") runPvc(box, { mock: true, maxMist: 2, onDone: after(r => r.pass, r => `${r.mist} order mistakes`) });
    if (st.k === "wire") {
      box.innerHTML = `<p class="sm mute">The MAIN is locked out. Wire everything in the job order. Use the meter (Ω) to check continuity if you like. Press “I'm done wiring” when finished.</p><div class="wb"></div>`;
      WL.mount($(".wb", box), { task: "t5", mock: true, phase: "wire", state: M.wl, onWired: S => next({ pass: S.wires.length > 0, detail: `${S.wires.length} conductors installed` }) });
    }
    if (st.k === "tests") runSeq(box, SEQ.tests, { maxMist: 1, onDone: after(r => r.pass, r => `${r.mist} order mistakes`) });
    if (st.k === "energize") {
      box.innerHTML = `<p class="sm mute">Request permission, switch ON the MAIN and breakers, then run the function test. If something fails, switch OFF, fix it and test again. Submit when ready.</p><div class="wb"></div><div class="sb"></div>`;
      let last = null;
      WL.mount($(".wb", box), { task: "t5", mock: true, phase: "energize", state: M.wl, onCheck: r => { last = r; $(".sb", box).innerHTML = `<button class="btn ok">Submit for inspection</button>`; $(".sb button", box).onclick = () => next({ pass: r.ok, detail: r.ok ? "Works in every position, no code faults" : r.rows.filter(x => x[0] === "crit").length + " faults found at inspection" }); } });
    }
    if (st.k === "notify") runSeq(box, SEQ.notify, { maxMist: 1, onDone: after(r => r.pass, r => `${r.mist} order mistakes`) });
    if (st.k === "oral") runMCQ(box, Q.oral, { take: 5, passRatio: 0.6, onDone: after(r => r.pass, r => `${r.score}/5 correct`) });
    el.scrollIntoView({ block: "start" });
  }
  function finish() {
    clearInterval(tick);
    const time = fmt(Date.now() - M.t0), strikes = M.wl.strikes || 0;
    const rows = ORDER.map((o, i) => ({ t: o.t, crit: o.crit, ...M.res[i] }));
    rows.push({ t: "Safety strikes", crit: true, pass: strikes === 0, detail: strikes ? `${strikes} strike${strikes > 1 ? "s" : ""}` : "None" });
    const critFail = rows.filter(r => r.crit && !r.pass), otherFail = rows.filter(r => !r.crit && !r.pass);
    const ok = critFail.length === 0 && otherFail.length <= 1;
    Store.set("mock.best", { ok, time }); if (ok) done("mock");
    el.innerHTML = `<div class="card"><h2>Result: <span style="color:${ok ? "var(--ok)" : "var(--bad)"}">${ok ? "COMPETENT" : "NOT YET COMPETENT"}</span></h2>
      <p class="mute">Time ${time}. ${ok ? "Keep this level on the real day." : critFail.length ? "A critical item failed. Fix that first." : "Too many non-critical misses."}</p>
      <div class="tw"><table class="t"><tr><th>Item</th><th>Result</th><th>Detail</th></tr>${rows.map(r => `<tr><td>${esc(r.t)}${r.crit ? ' <span class="tag" style="background:var(--badbg);color:var(--bad)">critical</span>' : ""}</td><td>${r.pass ? "✓" : "✗"}</td><td>${esc(r.detail || "")}</td></tr>`).join("")}</table></div>
      <p class="sm">Scoring here is a practice estimate. The real assessor judges by direct observation, demonstration, oral questioning and a written test.</p>
      <button class="btn bre">Try again</button></div>`;
    $(".bre", el).onclick = start;
  }
  start();
}

/* ---------- Pages ---------- */
const MORE = [["quiz", "Review quiz", "Questions from all days"], ["calc", "Calculators", "Breaker, load, voltage drop and more"], ["cards", "Flashcards", "Formulas and code values"], ["pec", "PEC reference", "Values with section numbers"], ["about", "About", "What this is and who made it"]];
const CHEV = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function moreMenu(open) {
  const p = $("#mpanel"), b = $(".nmore"); if (!p || !b) return;
  p.hidden = !open; b.setAttribute("aria-expanded", open);
  if (open) { const r = b.getBoundingClientRect(); p.style.top = r.bottom + 6 + "px"; p.style.right = Math.max(8, innerWidth - r.right) + "px"; }
}
function nav(cur) {
  const link = ([k, t]) => `<a href="#${k}" class="${k === cur ? "on" : ""} ${GROUPS[k] ? "gr-" + k : ""}" ${k === cur ? 'aria-current="page"' : ""}>${t}</a>`;
  const chart = [["basic", "Basic"], ["common", "Common"], ["core", "Core"]];
  const inMore = MORE.some(m => m[0] === cur);
  $("#nav").innerHTML = [["home", "Home"], ["days", "Days 1–26"]].map(link).join("") +
    `<span class="ngrp" role="group" aria-label="Achievement Chart"><span class="glab">Achievement Chart</span>${chart.map(link).join("")}</span>` +
    `<a href="#mock" class="nmock ${cur === "mock" ? "on" : ""}" ${cur === "mock" ? 'aria-current="page"' : ""}>Mock assessment</a>` +
    `<button type="button" class="nmore ${inMore ? "on" : ""}" aria-haspopup="true" aria-expanded="false" aria-controls="mpanel">More ${CHEV}</button>`;
  let p = $("#mpanel");
  if (!p) {
    p = document.createElement("div"); p.id = "mpanel"; p.className = "mpanel"; p.hidden = true; document.body.appendChild(p);
    document.addEventListener("click", e => { if (!e.target.closest(".nmore") && !e.target.closest("#mpanel")) moreMenu(false); else if (e.target.closest("#mpanel a")) moreMenu(false); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") { moreMenu(false); const b = $(".nmore"); if (b) b.focus(); } });
    addEventListener("resize", () => moreMenu(false));
  }
  p.innerHTML = MORE.map(([k, t, d]) => `<a href="#${k}" class="${k === cur ? "on" : ""}"><b>${t}</b><span>${d}</span></a>`).join("");
  $(".nmore").onclick = () => moreMenu(p.hidden);
  moreMenu(false);
  const on = $("#nav a.on, #nav button.on"); if (on && on.scrollIntoView) on.scrollIntoView({ inline: "center", block: "nearest" });
}
function groupProgress(g) { const m = MODS.filter(x => x.g === g); return [m.filter(x => Store.get("done." + x.id)).length, m.length]; }

function home(main) {
  const td = todayDay(), dn = DAYS.filter((d, i) => dayDone(i + 1)).length;
  main.innerHTML = `${td ? `<div class="card"><p class="sm mute" style="margin:0">${td.label} · ${DATES[td.n - 1]}</p><h2>Day ${td.n}: ${esc(DAYS[td.n - 1].t)}</h2><p class="mute" style="margin:0 0 6px">${esc(DAYS[td.n - 1].s)}</p><a class="btn" href="#day${td.n}">Open Day ${td.n}</a><a class="btn alt" href="#days">All days</a></div>` : ""}
    <div class="card"><h2>Become competent: how to use this</h2>
    <ol><li>Each training day, open that day in <a href="#days">Days 1–26</a>: read the notes, pass the quick check, do the practice links.</li><li>Take the <a href="#booth">Booth tour</a>: your booth, drawn from your photos.</li><li>Do the <a href="#wiring">Wiring lab</a> tasks 1 to 5 until each passes.</li>
    <li>Clear the Basic and Common drills.</li><li>Run the <a href="#mock">Mock assessment</a> until you score Competent twice in a row.</li></ol></div>
    <div class="card"><h2>How you will be assessed</h2>
    <ul class="sm"><li>Methods for every core unit: direct observation, oral questions on underpinning knowledge, demonstration or practical activity, and a written test.</li>
    <li>It can be done in a simulated workplace like your booth, individually or in a team, under limited supervision.</li>
    <li>The self-assessment guide marks critical items such as confirming instructions, interpreting plans, using PPE, installing conduit and fittings to standard, terminating and splicing to standard, reporting defective materials, and commissioning.</li>
    <li>Your trainer's achievement chart gets a <b>C</b> per element once you show it.</li></ul></div>
    <div class="grid"><a class="mod ${dn === DAYS.length ? "done" : ""}" href="#days"><b>Days 1–26</b><span>Daily notes, quick checks and practice · ${dn}/${DAYS.length} days done</span><div class="bar"><i style="width:${(dn / DAYS.length) * 100}%"></i></div></a>
    <a class="mod ${Store.get("done.mock") ? "done" : ""}" href="#mock"><b>Mock assessment</b><span>${Store.get("mock.best") ? "Best: " + (Store.get("mock.best").ok ? "Competent" : "Not yet") + " · " + Store.get("mock.best").time : "Not taken yet"}</span></a></div>
    <div class="acsec"><div class="achd"><span class="aclab">Achievement Chart</span><span class="mute sm">Basic, Common and Core, as on your trainer's chart</span></div><div class="grid">${Object.entries(GROUPS).map(([k, g]) => { const [a, b] = groupProgress(k); return `<a class="mod gr gr-${k} ${a === b ? "done" : ""}" href="#${k}"><b>${g.t}</b><span>${g.h} · ${a}/${b} modules done</span><div class="bar"><i style="width:${(a / b) * 100}%"></i></div></a>`; }).join("")}</div></div>
    <h2 style="font-size:1.05rem;margin:16px 0 8px">Study tools</h2>
    <div class="grid"><a class="mod" href="#calc"><b>Calculators</b><span>Breaker for a load, load computation, voltage drop, offsets, Ohm's law and more</span></a>
    <a class="mod" href="#quiz"><b>Review quiz</b><span>${QUIZ.length} questions from all days${Store.get("quiz.best", null) !== null ? " · best " + Store.get("quiz.best") + "/" + QUIZ.length : ""}</span></a>
    <a class="mod" href="#cards"><b>Flashcards</b><span>${CARDS.length} formulas and code values</span></a>
    <a class="mod" href="#pec"><b>PEC quick reference</b><span>Values with section numbers, filterable</span></a></div>
    <div class="card" style="margin-top:12px"><h2>Reset</h2><p class="sm mute">Progress is saved in this browser only.</p><button class="btn alt rst">Reset all progress</button></div>`;
  let arm = false;
  $(".rst", main).onclick = e => { if (!arm) { arm = true; e.target.textContent = "Tap again to erase everything"; return; } Store.d = {}; Store.save(); toast("Progress reset"); home(main); };
}
function group(main, g) {
  const G = GROUPS[g];
  main.innerHTML = `<div class="card gr-${g} gcard"><span class="achip"><i></i>Achievement Chart</span><h2>${G.t} <span class="tag">${G.h}</span></h2><p class="mute">${G.d}</p></div>
    <div class="grid">${MODS.filter(m => m.g === g).map(m => `<a class="mod ${Store.get("done." + m.id) ? "done" : ""}" href="#${m.id}"><b>${esc(m.t)}</b><span>${esc(m.d)}</span></a>`).join("")}</div>
    <div class="card chart" style="margin-top:12px"></div>`;
  chartCard($(".chart", main), g);
}
function module(main, m) {
  main.innerHTML = `<p class="crumb"><a href="#${m.g}">← ${GROUPS[m.g].t}</a></p><div class="card gr-${m.g} gcard"><span class="achip"><i></i>Achievement Chart · ${GROUPS[m.g].t.split(" ")[0]}</span><h2>${esc(m.t)}${Store.get("done." + m.id) ? " ✓" : ""}</h2>
    <p class="sm"><span class="tag">Competency</span>${esc(m.el)}</p><div class="mbody"></div></div>`;
  m.run($(".mbody", main));
}
function aboutPage(main) {
  main.innerHTML = `<div class="card"><h2>About this simulator</h2>
    <p>A practice site for the TESDA Electrical Installation and Maintenance NC II training and assessment. It puts the Day 1–26 notes, drills, a virtual wiring board, calculators and a timed mock assessment in one place, so you can study on a phone between sessions.</p>
    <div class="note warn"><b>Personal study tool.</b> This is an independent project made for self-study. It is not official TESDA material and is not affiliated with or endorsed by TESDA.</div></div>
  <div class="card"><h2>What is inside</h2><ul>
    <li><b>Days 1–26:</b> notes, code cards, quick checks and checklists for each training day.</li>
    <li><b>Basic, Common and Core:</b> drills and labs for each competency, with the achievement chart self-check.</li>
    <li><b>Mock assessment:</b> a timed run with critical items, ending in Competent or Not Yet Competent.</li>
    <li><b>Calculators, quiz, flashcards and PEC reference</b> for quick review.</li></ul></div>
  <div class="card"><h2>About the values</h2>
    <p>Values tagged <span class="tag">PEC 2017 scan</span> were matched to a scan of PEC 2017 Part 1, with the section number. Everything else comes from study notes and is marked to verify. Always confirm values in your own PEC copy and follow your trainer's instructions, since your trainer's conventions come first.</p>
    <p class="mute sm">Progress is saved only in this browser on this device.</p></div>
  <div class="card"><h2>Made by</h2><p><b>John Kenneth S. Paco</b></p>
    <p><a class="btn alt" href="https://johnkennethpax.github.io/" target="_blank" rel="noopener noreferrer">Portfolio</a><a class="btn alt" href="https://github.com/johnkennethpax" target="_blank" rel="noopener noreferrer">GitHub</a><a class="btn alt" href="https://www.linkedin.com/in/johnkennethpaco" target="_blank" rel="noopener noreferrer">LinkedIn</a></p></div>`;
}
function route() {
  const h = (location.hash || "#home").slice(1), main = $("#main");
  const m = MODS.find(x => x.id === h), dm = /^day(\d+)$/.exec(h);
  const PAGES = { days: daysPage, calc: calcPage, quiz: quizPage, cards: cardsPage, pec: pecPage, about: aboutPage };
  nav(m ? m.g : dm ? "days" : h);
  if (m) module(main, m);
  else if (dm) dayPage(main, +dm[1]);
  else if (PAGES[h]) PAGES[h](main);
  else if (GROUPS[h]) group(main, h);
  else if (h === "mock") { main.innerHTML = ""; runMock(main); }
  else home(main);
  window.scrollTo(0, 0);
  main.classList.remove("pg"); void main.offsetWidth; main.classList.add("pg");
}
window.addEventListener("hashchange", route);
route();
