/* Shared helpers and drill engines: MCQ, sequence, pick-set, explore hotspots, find hotspots */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

const Store = {
  k: "eimsim-v1", d: {},
  load() { try { this.d = JSON.parse(localStorage.getItem(this.k) || "{}"); } catch (e) { this.d = {}; } },
  save() { try { localStorage.setItem(this.k, JSON.stringify(this.d)); } catch (e) {} },
  get(p, def) { return p in this.d ? this.d[p] : def; },
  set(p, v) { this.d[p] = v; this.save(); }
};
Store.load();

function toast(msg, kind) {
  const t = $("#toast"); t.textContent = msg; t.className = "show " + (kind || "");
  clearTimeout(toast._t); toast._t = setTimeout(() => (t.className = ""), 2800);
}

/* Multiple choice. qs: [{q, o:[..], a:index, e:explanation, fig:svg}] */
function runMCQ(el, qs, opt = {}) {
  const list = opt.shuffle === false ? qs.slice() : shuffle(qs);
  const n = opt.take ? Math.min(opt.take, list.length) : list.length;
  const use = list.slice(0, n);
  let i = 0, score = 0; const wrong = [];
  function draw() {
    if (i >= use.length) {
      const pass = score >= Math.ceil(use.length * (opt.passRatio || 0.8));
      el.innerHTML = `<div class="res ${pass ? "ok" : "no"}"><b>${score} / ${use.length}</b> · ${pass ? "Passed" : "Review the misses and try again"}</div>` +
        (wrong.length ? `<h3>Review</h3><ul>${wrong.map(q => `<li>${esc(q.q)}<br><b>${esc(q.o[q.a])}</b>${q.e ? ". " + esc(q.e) : ""}</li>`).join("")}</ul>` : "") +
        (opt.onDone ? "" : `<button class="btn" data-act="again">Try again (new order)</button>`);
      const b = $("[data-act=again]", el); if (b) b.onclick = () => runMCQ(el, qs, opt);
      if (opt.report) opt.report({ score, total: use.length, pass });
      if (opt.onDone) opt.onDone({ score, total: use.length, pass });
      return;
    }
    const q = use[i]; let done = false;
    const order = q.keep ? q.o.map((t, k) => k) : shuffle(q.o.map((t, k) => k));
    el.innerHTML = `<div class="qhead"><span>Question ${i + 1} of ${use.length}</span><span>Score ${score}</span></div>
      <div class="bar"><i style="width:${(i / use.length) * 100}%"></i></div>
      ${q.fig ? `<div class="fig">${q.fig}</div>` : ""}<h3 class="q">${esc(q.q)}</h3>
      ${order.map(k => `<button class="opt" data-k="${k}">${esc(q.o[k])}</button>`).join("")}
      <div class="fb"></div><button class="btn hide nx">Next</button>`;
    $$(".opt", el).forEach(b => b.onclick = () => {
      if (done) return; done = true; const k = +b.dataset.k;
      $$(".opt", el).forEach(x => { if (+x.dataset.k === q.a) x.classList.add("ok"); });
      if (k === q.a) score++; else { b.classList.add("no"); wrong.push(q); }
      $(".fb", el).innerHTML = `<div class="note ${k === q.a ? "good" : "warn"}"><b>${k === q.a ? "Correct." : "Not quite."}</b> ${esc(q.e || "")}</div>`;
      $(".nx", el).classList.remove("hide");
    });
    $(".nx", el).onclick = () => { i++; draw(); el.scrollIntoView({ block: "nearest" }); };
  }
  draw();
}

/* Put steps in order. data: {steps:[correct order], intro} */
function runSeq(el, data, opt = {}) {
  const steps = data.steps; const pool = shuffle(steps.map((s, i) => i)); let next = 0, mist = 0;
  function draw(msg) {
    el.innerHTML = `${data.intro ? `<p class="mute">${esc(data.intro)}</p>` : ""}<p class="sm mute">Tap the steps in the correct order. Mistakes: ${mist}</p>
      <ol class="seqdone">${steps.slice(0, next).map(s => `<li>${esc(s)}</li>`).join("")}</ol>
      <div class="seqpool">${pool.filter(i => i >= next).map(i => `<button class="opt" data-i="${i}">${esc(steps[i])}</button>`).join("")}</div><div class="fb">${msg || ""}</div>`;
    if (next >= steps.length) {
      const pass = mist <= (opt.maxMist ?? 2);
      $(".fb", el).innerHTML = `<div class="res ${pass ? "ok" : "no"}"><b>Done with ${mist} mistake${mist === 1 ? "" : "s"}.</b> ${pass ? "Good order." : "Practise this order again."}</div>${opt.onDone ? "" : `<button class="btn" data-act="again">Shuffle and retry</button>`}`;
      const b = $("[data-act=again]", el); if (b) b.onclick = () => runSeq(el, data, opt);
      if (opt.report) opt.report({ mist, pass });
      if (opt.onDone) opt.onDone({ mist, pass });
      return;
    }
    $$(".seqpool .opt", el).forEach(b => b.onclick = () => {
      const i = +b.dataset.i;
      if (i === next) { next++; draw(); }
      else { mist++; draw(`<div class="note warn">Not yet. Something has to happen before “${esc(steps[i])}”.</div>`); }
    });
  }
  draw();
}

/* Pick every correct item. data: {prompt, items:[{t, ok, why}]} */
function runPick(el, data, opt = {}) {
  const items = shuffle(data.items); const sel = new Set();
  function draw(res) {
    el.innerHTML = `<p class="mute">${esc(data.prompt)}</p><div class="pickgrid">${items.map((it, i) =>
      `<button class="pick ${sel.has(i) ? "on" : ""} ${res ? (it.ok ? "should" : "shouldnt") : ""}" data-i="${i}">${esc(it.t)}</button>`).join("")}</div>
      ${res || `<button class="btn" data-act="chk">Check my picks</button>`}`;
    if (!res) {
      $$(".pick", el).forEach(b => b.onclick = () => { const i = +b.dataset.i; sel.has(i) ? sel.delete(i) : sel.add(i); draw(); });
      $("[data-act=chk]", el).onclick = check;
    } else { const b = $("[data-act=again]", el); if (b) b.onclick = () => runPick(el, data, opt); }
  }
  function check() {
    const miss = items.filter((it, i) => it.ok && !sel.has(i)), extra = items.filter((it, i) => !it.ok && sel.has(i));
    const pass = miss.length <= (opt.maxMiss ?? 0) && extra.length <= (opt.maxExtra ?? 0);
    const html = `<div class="res ${pass ? "ok" : "no"}"><b>${pass ? "Correct set." : "Not quite."}</b> Green outline = should be picked.</div>` +
      (miss.length ? `<p class="sm"><b>Missed:</b> ${miss.map(m => esc(m.t) + (m.why ? ` (${esc(m.why)})` : "")).join("; ")}</p>` : "") +
      (extra.length ? `<p class="sm"><b>Should not be picked:</b> ${extra.map(m => esc(m.t) + (m.why ? ` (${esc(m.why)})` : "")).join("; ")}</p>` : "") +
      (opt.onDone ? "" : `<button class="btn" data-act="again">Retry</button>`);
    draw(html);
    if (opt.report) opt.report({ pass, miss: miss.length, extra: extra.length });
    if (opt.onDone) opt.onDone({ pass, miss: miss.length, extra: extra.length });
  }
  draw();
}

/* Explore numbered hotspots. scene: {vb, svg, spots:[{x,y,t,el,body}]} */
function runExplore(el, scene, opt = {}) {
  const seen = new Set(Store.get("seen." + scene.id, []));
  el.innerHTML = `<p class="sm mute">${esc(scene.hint || "Tap a numbered marker to learn about that part.")} <span class="cnt"></span></p>
    <div class="scene"><svg viewBox="${scene.vb}" role="img" aria-label="${esc(scene.title || "scene")}">${scene.svg}<g class="marks"></g></svg></div>
    <div class="info card" style="margin-top:10px"></div>
    <details><summary>List of all parts</summary><div class="lst"></div></details>`;
  function marks() {
    $(".marks", el).innerHTML = scene.spots.map((s, i) => `<g class="tap" data-s="${i}"><circle cx="${s.x}" cy="${s.y}" r="15" fill="transparent"/><circle cx="${s.x}" cy="${s.y}" r="11" fill="${seen.has(i) ? "#16a34a" : "#f59e0b"}" stroke="#fff" stroke-width="2"/><text x="${s.x}" y="${s.y + 4}" text-anchor="middle" font-size="11" font-weight="700" fill="#111">${i + 1}</text></g>`).join("");
    $(".cnt", el).textContent = `(${seen.size}/${scene.spots.length} viewed)`;
    $(".lst", el).innerHTML = scene.spots.map((s, i) => `<button class="opt" data-s="${i}">${i + 1}. ${esc(s.t)}</button>`).join("");
    $$("[data-s]", el).forEach(g => g.onclick = () => show(+g.dataset.s));
  }
  function show(i) {
    const s = scene.spots[i]; seen.add(i); Store.set("seen." + scene.id, [...seen]);
    $(".info", el).innerHTML = `<h2>${i + 1}. ${esc(s.t)}</h2>${s.el ? `<p class="sm"><span class="tag">Competency</span>${esc(s.el)}</p>` : ""}${s.body}`;
    marks(); if (seen.size === scene.spots.length && opt.onDone) opt.onDone();
    $(".info", el).scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  marks();
  $(".info", el).innerHTML = `<p class="mute">Nothing selected yet.</p>`;
}

/* Find hazards. scene: {vb, svg, spots:[{x,y,r,t,why}]} */
function runFind(el, scene, opt = {}) {
  const found = new Set(); let miss = 0;
  el.innerHTML = `<p class="sm mute">${esc(scene.hint)}</p><div class="scene"><svg viewBox="${scene.vb}">${scene.svg}<g class="hz"></g><g class="rings"></g></svg></div>
    <p class="sm"><b class="cnt"></b></p><ul class="rows fl"></ul><div class="end"></div>`;
  const svg = $("svg", el);
  $(".hz", el).innerHTML = scene.spots.map((s, i) => `<circle data-h="${i}" cx="${s.x}" cy="${s.y}" r="${s.r || 30}" fill="transparent" class="tap"/>`).join("");
  function draw() {
    $(".rings", el).innerHTML = [...found].map(i => { const s = scene.spots[i]; return `<circle cx="${s.x}" cy="${s.y}" r="${(s.r || 30) - 4}" fill="none" stroke="#ef4444" stroke-width="3"/><text x="${s.x}" y="${s.y - (s.r || 30)}" text-anchor="middle" font-size="12" font-weight="700" fill="#fff" stroke="#000" stroke-width=".6">${[...found].indexOf(i) + 1}</text>`; }).join("");
    $(".cnt", el).textContent = `Found ${found.size} of ${scene.spots.length} · wrong taps ${miss}`;
    $(".fl", el).innerHTML = [...found].map((i, k) => `<li class="warn"><b>${k + 1}. ${esc(scene.spots[i].t)}</b><br>${esc(scene.spots[i].why)}</li>`).join("");
    if (found.size === scene.spots.length) {
      $(".end", el).innerHTML = `<div class="res ok"><b>All hazards found.</b> On the job, report each one and make it safe before you start.</div>${opt.onDone ? "" : `<button class="btn alt" data-act="again">Reset</button>`}`;
      const b = $("[data-act=again]", el); if (b) b.onclick = () => runFind(el, scene, opt);
      if (opt.onDone) opt.onDone({ miss });
    }
  }
  svg.addEventListener("click", e => {
    const h = e.target.closest("[data-h]");
    if (h) { const i = +h.dataset.h; if (!found.has(i)) { found.add(i); draw(); } }
    else if (found.size < scene.spots.length) { miss++; draw(); }
  });
  draw();
}

/* Small sub-tab helper. tabs: [{t, run(el)}] */
function subTabs(el, tabs, key) {
  let cur = Math.min(Store.get("sub." + key, 0), tabs.length - 1);
  el.innerHTML = `<div class="sub">${tabs.map((t, i) => `<button data-i="${i}">${esc(t.t)}</button>`).join("")}</div><div class="subbody"></div>`;
  function go(i) {
    cur = i; Store.set("sub." + key, i);
    $$(".sub button", el).forEach((b, k) => b.classList.toggle("on", k === i));
    const body = $(".subbody", el); body.innerHTML = ""; tabs[i].run(body);
  }
  $$(".sub button", el).forEach(b => b.onclick = () => go(+b.dataset.i));
  go(cur);
}
