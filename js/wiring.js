/* Wiring lab: a virtual board with a panel, switches, lamps and outlets.
   Tap a terminal, then another, to run a wire. Energize to see what lights, trips or fails. */
const WL = (function () {
  const COLORS = { black: "#151515", red: "#dc2626", blue: "#2563eb", yellow: "#eab308", white: "#f4f4f4", green: "#16a34a" };
  const BRASS = "#c9962b", SILVER = "#b8bec7", GRN = "#16a34a";
  const CAT = {
    lamp: [["c", -12, 34, "C", BRASS], ["s", 12, 34, "S", SILVER]],
    sw1: [["COM", -11, -34, "COM", BRASS], ["L", 11, -34, "L", BRASS]],
    sw3: [["T1", -12, -34, "T1", BRASS], ["T2", 12, -34, "T2", BRASS], ["COM", 0, 34, "COM", "#333"]],
    outlet: [["L", -28, -10, "L", BRASS], ["N", 28, -10, "N", SILVER], ["G", 0, 36, "G", GRN]],
    splice: [["J", 0, 0, "", "#f97316"]]
  };
  const PANEL_T = { CB1: [100, 101], CB2: [100, 141], N: [100, 174], G: [100, 208] };
  const OUT = { ok: "Correct wiring", opengnd: "Open ground", openn: "Open neutral", rev: "Hot / neutral reversed", hotgnd: "Hot on ground!", nopwr: "No power" };

  const TASKS = {
    t1: {
      name: "1 · One lamp, one switch (S1)", lightCB: "CB1",
      brief: "Wire lamp L1 so switch S1 turns it ON and OFF. Lighting is on CB1.",
      comps: [{ t: "lamp", id: "L1", x: 250, y: 80 }, { t: "splice", id: "J1", x: 190, y: 200 }, { t: "sw1", id: "S1", x: 250, y: 340 }],
      goal: { lamps: [{ id: "L1", fn: s => s.S1 }] },
      sol: [["CB1", "S1.COM", "black"], ["S1.L", "L1.c", "red"], ["N", "L1.s", "white"]]
    },
    t2: {
      name: "2 · Two lamps, two-gang switch", lightCB: "CB1",
      brief: "S1 controls L1, S2 controls L2. Both switches share one feed from CB1 (jumper the two COMs).",
      comps: [{ t: "lamp", id: "L1", x: 200, y: 80 }, { t: "lamp", id: "L2", x: 305, y: 80 }, { t: "splice", id: "J1", x: 255, y: 190 },
        { t: "sw1", id: "S1", x: 215, y: 340 }, { t: "sw1", id: "S2", x: 275, y: 340 }],
      goal: { lamps: [{ id: "L1", fn: s => s.S1 }, { id: "L2", fn: s => s.S2 }] },
      sol: [["CB1", "S1.COM", "black"], ["S1.COM", "S2.COM", "black"], ["S1.L", "L1.c", "red"], ["S2.L", "L2.c", "red"],
        ["N", "J1.J", "white"], ["J1.J", "L1.s", "white"], ["J1.J", "L2.s", "white"]]
    },
    t3: {
      name: "3 · One lamp from two places (3-way)", lightCB: "CB1",
      brief: "Control L1 from two 3-way switches A and B (like a stairway). Flipping either switch must change the lamp.",
      comps: [{ t: "lamp", id: "L1", x: 250, y: 80 }, { t: "splice", id: "J1", x: 175, y: 200 }, { t: "sw3", id: "A", x: 190, y: 340 }, { t: "sw3", id: "B", x: 300, y: 340 }],
      goal: { lamps: [{ id: "L1", fn: s => s.A !== s.B, either: true }] },
      sol: [["CB1", "A.COM", "black"], ["A.T1", "B.T1", "yellow"], ["A.T2", "B.T2", "yellow"], ["B.COM", "L1.c", "red"], ["N", "L1.s", "white"]]
    },
    t4: {
      name: "4 · Two convenience outlets with ground", outletCB: "CB2",
      brief: "Feed CO1 from CB2, then continue to CO2. Each outlet needs line, neutral (L2) and equipment ground.",
      comps: [{ t: "outlet", id: "CO1", x: 200, y: 350 }, { t: "outlet", id: "CO2", x: 300, y: 350 }],
      goal: { outlets: ["CO1", "CO2"] },
      sol: [["CB2", "CO1.L", "black"], ["CO1.L", "CO2.L", "black"], ["N", "CO1.N", "white"], ["CO1.N", "CO2.N", "white"], ["G", "CO1.G", "green"], ["CO1.G", "CO2.G", "green"]]
    },
    t5: {
      name: "5 · Full booth (assessment style)", lightCB: "CB1", outletCB: "CB2",
      brief: "CB1 lighting: S1 controls L1; 3-way switches A and B control L2. CB2 outlets: CO1 and CO2 with ground.",
      comps: [{ t: "lamp", id: "L1", x: 190, y: 62 }, { t: "lamp", id: "L2", x: 300, y: 62 }, { t: "splice", id: "J1", x: 245, y: 170 },
        { t: "sw1", id: "S1", x: 60, y: 320 }, { t: "sw3", id: "A", x: 175, y: 320 }, { t: "sw3", id: "B", x: 290, y: 320 },
        { t: "outlet", id: "CO1", x: 120, y: 480 }, { t: "outlet", id: "CO2", x: 270, y: 480 }],
      goal: { lamps: [{ id: "L1", fn: s => s.S1 }, { id: "L2", fn: s => s.A !== s.B, either: true }], outlets: ["CO1", "CO2"] },
      sol: [["CB1", "S1.COM", "black"], ["S1.COM", "A.COM", "black"], ["S1.L", "L1.c", "red"], ["A.T1", "B.T1", "yellow"], ["A.T2", "B.T2", "yellow"],
        ["B.COM", "L2.c", "red"], ["N", "J1.J", "white"], ["J1.J", "L1.s", "white"], ["J1.J", "L2.s", "white"],
        ["CB2", "CO1.L", "black"], ["CO1.L", "CO2.L", "black"], ["N", "CO1.N", "white"], ["CO1.N", "CO2.N", "white"], ["G", "CO1.G", "green"], ["CO1.G", "CO2.G", "green"]]
    }
  };

  function UF() {
    const p = new Map();
    const f = x => { if (!p.has(x)) p.set(x, x); let r = x; while (p.get(r) !== r) r = p.get(r); while (p.get(x) !== r) { const n = p.get(x); p.set(x, r); x = n; } return r; };
    return { f, u: (a, b) => { const ra = f(a), rb = f(b); if (ra !== rb) p.set(ra, rb); } };
  }
  function terms(task) {
    const m = {};
    Object.entries(PANEL_T).forEach(([k, v]) => (m[k] = { x: v[0], y: v[1], col: k === "G" ? GRN : k === "N" ? SILVER : BRASS, lab: "", comp: null, key: k }));
    task.comps.forEach(c => CAT[c.t].forEach(([k, dx, dy, lab, col]) => (m[c.id + "." + k] = { x: c.x + dx, y: c.y + dy, col, lab, comp: c, key: k, dy })));
    return m;
  }
  function baseUF(S, task, cbs) {
    const u = UF(); S.wires.forEach(w => u.u(w.a, w.b));
    task.comps.forEach(c => {
      if (c.t === "sw1" && S.sw[c.id]) u.u(c.id + ".COM", c.id + ".L");
      if (c.t === "sw3") u.u(c.id + ".COM", c.id + (S.sw[c.id] ? ".T1" : ".T2"));
    });
    cbs.forEach(cb => u.u("LBUS", cb));
    return u;
  }
  const closed = S => (!S.br.MB ? [] : ["CB1", "CB2"].filter(cb => S.br[cb] && !S.trip[cb]));

  function analyze(S, task) {
    const trips = [];
    closed(S).forEach(cb => { const u = baseUF(S, task, [cb]); const h = u.f("LBUS"); if (h === u.f("N") || h === u.f("G")) trips.push(cb); });
    const cl = closed(S).filter(cb => !trips.includes(cb));
    const u = baseUF(S, task, cl);
    const H = cl.length ? u.f("LBUS") : null, Nn = u.f("N"), Gn = u.f("G");
    const cls = r => (r === H ? "H" : r === Nn ? "N" : r === Gn ? "G" : "F");
    const lamps = task.comps.filter(c => c.t === "lamp");
    const edges = lamps.map(c => [u.f(c.id + ".c"), u.f(c.id + ".s"), c.id]);
    function reach(start, skip, set) {
      const seen = new Set([start]), q = [start];
      while (q.length) {
        const n = q.shift();
        if (n !== start && cls(n) !== "F") { if (set.includes(cls(n))) return true; continue; }
        edges.forEach(([a, b, id]) => { if (id === skip) return; const m = a === n ? b : b === n ? a : null; if (m !== null && !seen.has(m)) { seen.add(m); q.push(m); } });
      }
      return false;
    }
    const ret = x => x === "N" || x === "G";
    const L = {};
    lamps.forEach(c => {
      const a = u.f(c.id + ".c"), b = u.f(c.id + ".s"), ca = cls(a), cb = cls(b);
      let st = "off";
      if ((ca === "H" && ret(cb)) || (cb === "H" && ret(ca))) st = "on";
      else if ((ca === "H" && cb === "F" && reach(b, c.id, ["N", "G"])) || (cb === "H" && ca === "F" && reach(a, c.id, ["N", "G"]))) st = "dim";
      else if ((ca === "F" && ret(cb) && reach(a, c.id, ["H"])) || (cb === "F" && ret(ca) && reach(b, c.id, ["H"]))) st = "dim";
      L[c.id] = st;
    });
    const O = {};
    task.comps.filter(c => c.t === "outlet").forEach(c => {
      const l = cls(u.f(c.id + ".L")), n = cls(u.f(c.id + ".N")), g = cls(u.f(c.id + ".G"));
      let s = "nopwr";
      if (g === "H") s = "hotgnd";
      else if (l === "H" && ret(n) && ret(g)) s = "ok";
      else if (l === "H" && ret(n)) s = "opengnd";
      else if (l === "H" && n === "F") s = "openn";
      else if (n === "H" && l !== "H") s = "rev";
      O[c.id] = s;
    });
    return { trips, lamps: L, outlets: O, u, cls, H, reach };
  }

  function inspect(S, task) {
    const W = UF(); S.wires.forEach(w => W.u(w.a, w.b));
    const rN = W.f("N"), rG = W.f("G"), f = [];
    const cbRoots = ["CB1", "CB2"].map(x => W.f(x));
    const swTerms = [];
    task.comps.forEach(c => { if (c.t === "sw1" || c.t === "sw3") CAT[c.t].forEach(([k]) => swTerms.push(c.id + "." + k)); });
    const swRoots = new Set(swTerms.map(t => W.f(t)));
    task.comps.forEach(c => {
      if (c.t === "sw1" || c.t === "sw3") {
        CAT[c.t].forEach(([k]) => {
          const r = W.f(c.id + "." + k);
          if (r === rN) f.push(["crit", `${c.id} ${k} is wired to the neutral/L2 side. A switch must break Line 1 (the conductor from the breaker), never the neutral.`]);
          if (r === rG) f.push(["crit", `${c.id} ${k} is tied to the ground bar. Grounding conductors never pass through a switch.`]);
        });
      }
      if (c.t === "lamp") {
        const rs = W.f(c.id + ".s"), rc = W.f(c.id + ".c");
        if (rs === rG) f.push(["crit", `${c.id} screw shell goes to the ground bar. The ground is not a return conductor: the shell goes to neutral/L2.`]);
        else if (cbRoots.includes(rs) || swRoots.has(rs)) f.push(["crit", `${c.id} polarity reversed: the screw shell is on the line/switch leg. Center contact to the switch leg, shell to neutral/L2.`]);
        if (rc === rN) f.push(["crit", `${c.id} center contact is on neutral/L2. Swap: the center contact takes the switched line.`]);
      }
      if (c.t === "outlet") {
        const used = S.wires.some(w => w.a.startsWith(c.id + ".") || w.b.startsWith(c.id + "."));
        if (!used) return;
        const rg = W.f(c.id + ".G"), rn = W.f(c.id + ".N");
        if (rg !== rG) f.push(["crit", rg === rN ? `${c.id} ground screw is tied to neutral (a "bootleg" ground). Run a green conductor to the ground bar.` : `${c.id} has no equipment ground. Run a green conductor from the ground bar.`]);
        if (rn === rG && rN !== rG) f.push(["crit", `${c.id} neutral is landed on the ground bar. Neutral goes to the neutral bar.`]);
      }
    });
    if (rN === rG) f.push(["crit", "Neutral and ground are joined downstream of the panel. They are bonded only once, at the service equipment."]);
    const cnt = {}; S.wires.forEach(w => { cnt[w.a] = (cnt[w.a] || 0) + 1; cnt[w.b] = (cnt[w.b] || 0) + 1; });
    Object.entries(cnt).forEach(([t, n]) => {
      if (PANEL_T[t] && t !== "N" && t !== "G" && n > 1) f.push(["warn", `${n} wires under the ${t} breaker terminal. Use one conductor per breaker terminal and splice in a box.`]);
      if (t.includes(".") && !t.endsWith(".J")) {
        const lim = /\.(c|s)$/.test(t) ? 1 : 2;
        if (n > lim) f.push(["warn", `${n} wires on ${nice(t)}. Use a pigtail splice instead of stacking wires under one screw.`]);
      }
    });
    S.wires.forEach(w => {
      if (w.fixed || !w.c) return;
      const r = W.f(w.a);
      if (w.c === "green" && r !== rG) f.push(["crit", `Green insulation used on a non-grounding conductor (${nice(w.a)} → ${nice(w.b)}). Green is only for equipment grounding.`]);
      else if (r === rG && w.c !== "green") f.push(["warn", `Grounding conductor ${nice(w.a)} → ${nice(w.b)} should be green.`]);
      if (w.c === "white" && r !== rN) f.push(["warn", `White is for the grounded conductor (neutral/L2). ${nice(w.a)} → ${nice(w.b)} is not neutral.`]);
    });
    const seen = new Set(); return f.filter(x => (seen.has(x[1]) ? false : seen.add(x[1])));
  }

  function nice(t) {
    if (t.includes("~")) return "a pulled wire";
    if (t === "N") return "neutral bar"; if (t === "G") return "ground bar"; if (/^CB\d$/.test(t)) return t;
    const [id, k] = t.split(".");
    return id + " " + ({ c: "center", s: "shell", J: "splice" }[k] || k);
  }

  function check(S, task) {
    const save = { sw: { ...S.sw }, br: { ...S.br }, trip: { ...S.trip } };
    const rows = []; let ok = true;
    const sws = task.comps.filter(c => c.t === "sw1" || c.t === "sw3").map(c => c.id);
    if (task.goal.lamps) {
      S.br = { MB: true, CB1: false, CB2: false }; S.br[task.lightCB] = true; S.trip = {};
      const res = task.goal.lamps.map(() => []); let shortAt = null;
      for (let m = 0; m < 1 << sws.length; m++) {
        sws.forEach((id, k) => (S.sw[id] = !!((m >> k) & 1)));
        const a = analyze(S, task);
        if (a.trips.length && !shortAt) shortAt = { ...S.sw };
        task.goal.lamps.forEach((g, j) => res[j].push({ exp: !!g.fn(S.sw), act: a.lamps[g.id] }));
      }
      if (shortAt) { ok = false; rows.push(["crit", `Short circuit: ${task.lightCB} trips with switches at ${fmt(shortAt)}.`]); }
      task.goal.lamps.forEach((g, j) => {
        const r = res[j], nOk = r.filter(x => (x.act === "on") === x.exp).length;
        const good = nOk === r.length || (g.either && nOk === 0);
        const bad = g.either ? Math.min(nOk, r.length - nOk) : r.length - nOk;
        if (!good) ok = false;
        rows.push([good ? "ok" : "crit", `${g.id}: ${good ? `correct in all ${r.length} switch positions` : `wrong in ${bad} of ${r.length} switch positions`}${r.some(x => x.act === "dim") ? " (lamps in series: dim)" : ""}`]);
      });
    }
    if (task.goal.outlets) {
      S.br = { MB: true, CB1: false, CB2: false }; S.br[task.outletCB] = true; S.trip = {};
      const a = analyze(S, task);
      if (a.trips.length) { ok = false; rows.push(["crit", `Short circuit: ${task.outletCB} trips.`]); }
      task.goal.outlets.forEach(id => { const s = a.outlets[id]; if (s !== "ok") ok = false; rows.push([s === "ok" ? "ok" : "crit", `${id}: tester reads “${OUT[s]}”`]); });
    }
    inspect(S, task).forEach(x => { if (x[0] === "crit") ok = false; rows.push(x); });
    S.sw = save.sw; S.br = save.br; S.trip = save.trip;
    return { ok, rows };
  }
  const fmt = sw => Object.entries(sw).map(([k, v]) => `${k} ${v ? "ON/UP" : "OFF/DOWN"}`).join(", ");

  /* ---------- UI ---------- */
  function mount(el, opts = {}) {
    let key = opts.task || Store.get("wl.task", "t1");
    let task = TASKS[key];
    const S = opts.state || {};
    function init(k) {
      key = k; task = TASKS[k];
      Object.assign(S, { wires: opts.mock ? S.wires || [] : Store.get("wl.w." + k, []), sw: {}, br: { MB: false, CB1: false, CB2: false }, trip: {}, color: S.color || "black", mode: "wire", sel: null, selW: null, meter: { fn: "V", red: null, black: null }, hist: [], strikes: S.strikes || 0, perm: !opts.mock || !!S.perm, clearArm: false, solArm: false, result: null });
      task.comps.forEach(c => { if (c.t === "sw1") S.sw[c.id] = false; if (c.t === "sw3") S.sw[c.id] = true; });
    }
    init(key);
    const phase = opts.phase || "free"; // free | wire | energize

    el.innerHTML = `<div class="wl">
      ${opts.mock ? "" : `<label class="f">Task<select class="tsel">${Object.entries(TASKS).map(([k, t]) => `<option value="${k}">${esc(t.name)}</option>`).join("")}</select></label>`}
      <div class="note brief"></div>
      <div class="row" style="align-items:end">
        <div><div class="sm mute">Tool</div><div class="seg mode"><button data-m="wire">✎ Wire</button><button data-m="meter">⚡ Meter</button></div></div>
        <div class="cwrap"><div class="sm mute">Wire color</div><div class="colors">${Object.entries(COLORS).map(([n, c]) => `<button class="cbtn" title="${n}" aria-label="${n} wire" data-c="${n}" style="background:${c}"></button>`).join("")}</div></div>
        <div class="mwrap hide"><div class="sm mute">Meter function</div><div class="seg mfn"><button data-f="V">V~ volts</button><button data-f="R">Ω ohms</button></div></div>
      </div>
      <div class="readout hide"></div>
      <div class="board"><svg viewBox="0 0 360 560" class="bsvg" role="img" aria-label="Wiring board"></svg></div>
      <div class="chips st"></div>
      <div class="acts"></div>
      <div class="result"></div>
      <details><summary class="wsum">Wires</summary><ol class="wlist" style="padding-left:18px"></ol></details>
      <details><summary>How to use the board</summary><ul class="sm">
        <li>Pick a wire color, tap one terminal, then tap another to run a wire. Tap a wire to select and delete it.</li>
        <li>Tap breakers to switch them. Tap a switch body to flip it. The MAIN must be OFF while you wire: that is your lockout.</li>
        <li>Meter: choose V~ or Ω, tap the red probe terminal, then the black. Measure Ω only with the circuit OFF.</li>
        <li><b>N/L2</b>: in many Philippine homes both supply wires are live (Line 1 and Line 2). Treat N/L2 as the unswitched side. Your trainer's convention wins.</li>
        <li><b>C</b> = lampholder center contact (brass), <b>S</b> = screw shell (silver). Outlet <b>L</b> brass, <b>N</b> silver, <b>G</b> green.</li></ul></details>
    </div>`;
    const svg = $(".bsvg", el);
    if (!opts.mock) { const ts = $(".tsel", el); ts.value = key; ts.onchange = () => { Store.set("wl.task", ts.value); init(ts.value); draw(); }; }
    $$(".mode button", el).forEach(b => b.onclick = () => { S.mode = b.dataset.m; S.sel = null; S.meter.red = S.meter.black = null; draw(); });
    $$(".cbtn", el).forEach(b => b.onclick = () => { S.color = b.dataset.c; draw(); });
    $$(".mfn button", el).forEach(b => b.onclick = () => { S.meter.fn = b.dataset.f; draw(); });

    function persist() { if (!opts.mock) Store.set("wl.w." + key, S.wires); }
    function live() {
      let a = analyze(S, task);
      if (a.trips.length) { a.trips.forEach(cb => (S.trip[cb] = true)); toast(`${a.trips.join(", ")} tripped: short circuit!`, "bad"); a = analyze(S, task); }
      S.a = a;
    }
    function strike(msg) { S.strikes++; toast(msg, "bad"); if (opts.onStrike) opts.onStrike(S.strikes); }
    function canEdit() {
      if (S.br.MB && closed(S).length) { strike("LIVE! Switch OFF the MAIN (lock out) before touching conductors."); return false; }
      return true;
    }
    function onTerm(id) {
      if (S.mode === "meter") {
        if (!S.meter.red || S.meter.black) { S.meter.red = id; S.meter.black = null; } else S.meter.black = id;
        return draw();
      }
      if (S.sel === null) S.sel = id;
      else if (S.sel === id) S.sel = null;
      else {
        if (!canEdit()) { S.sel = null; return draw(); }
        const a = S.sel, b = id;
        if (S.wires.some(w => (w.a === a && w.b === b) || (w.a === b && w.b === a))) toast("Those two terminals are already connected.");
        else { S.hist.push(S.wires.slice()); S.wires.push({ a, b, c: S.color }); persist(); }
        S.sel = null;
      }
      live(); draw();
    }
    function onBreaker(id) {
      if (id === "MB") {
        if (phase === "wire") { toast("Locked out: the MAIN stays OFF until wiring and tests are done."); return; }
        if (!S.br.MB && !S.perm) { strike("You energized without the assessor's permission. Ask first."); return; }
        S.br.MB = !S.br.MB;
      } else if (S.trip[id]) { S.trip[id] = false; S.br[id] = false; toast(`${id} reset to OFF. Find the short before switching it back ON.`); }
      else S.br[id] = !S.br[id];
      live(); draw();
    }
    svg.addEventListener("click", e => {
      const t = e.target.closest("[data-term]"), sw = e.target.closest("[data-sw]"), br = e.target.closest("[data-br]"), w = e.target.closest("[data-w]");
      if (t) return onTerm(t.dataset.term);
      if (br) return onBreaker(br.dataset.br);
      if (sw) { S.sw[sw.dataset.sw] = !S.sw[sw.dataset.sw]; live(); return draw(); }
      if (w) { S.selW = +w.dataset.w; return draw(); }
      S.sel = null; S.selW = null; draw();
    });

    function meterRead() {
      const { red, black, fn } = S.meter; if (!red) return "Tap a terminal for the RED probe."; if (!black) return "Now tap a terminal for the BLACK probe.";
      const a = analyze(S, task);
      const isLive = t => a.H !== null && a.cls(a.u.f(t)) === "H";
      const head = `${nice(red)} ↔ ${nice(black)}: `;
      if (fn === "R") {
        if (isLive(red) || isLive(black)) { if (opts.mock) strike("Ohmmeter on a live circuit! De-energize first."); return head + "⚠ LIVE circuit. Never measure resistance on a live circuit."; }
        const u = baseUF(S, task, []); u.u("N", "G");
        const ra = u.f(red), rb = u.f(black);
        if (ra === rb) return head + "0.2 Ω · continuity (beep)";
        const edges = task.comps.filter(c => c.t === "lamp").map(c => [u.f(c.id + ".c"), u.f(c.id + ".s")]);
        const dist = new Map([[ra, 0]]), q = [ra];
        while (q.length) { const n = q.shift(); edges.forEach(([x, y]) => { const m = x === n ? y : y === n ? x : null; if (m !== null && !dist.has(m)) { dist.set(m, dist.get(n) + 1); q.push(m); } }); }
        if (dist.has(rb)) { const k = dist.get(rb); return head + `≈${k * 80} Ω · through ${k} lamp filament${k > 1 ? "s" : ""} (cold)`; }
        return head + "OL · open circuit";
      }
      if (a.H === null) return head + "0 V · de-energized";
      const pot = t => {
        const r = a.u.f(t), c = a.cls(r);
        if (c === "H") return 230; if (c === "N" || c === "G") return 0;
        const toH = a.reach(r, null, ["H"]), toR = a.reach(r, null, ["N", "G"]);
        return toH && toR ? 115 : toH ? 230 : toR ? 0 : null;
      };
      const p1 = pot(red), p2 = pot(black);
      if (p1 === null || p2 === null) return head + "-- · floating conductor (open, no reliable reading)";
      return head + `${Math.abs(p1 - p2)} V AC`;
    }

    function svgBoard() {
      const T = terms(task); const a = S.a || analyze(S, task);
      let s = `<defs><filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter></defs>
        <rect x="0" y="0" width="360" height="560" rx="12" fill="var(--board)"/>`;
      // panel
      const brk = (id, y, label) => {
        const on = S.br[id], tr = S.trip[id];
        return `<g data-br="${id}" class="tap"><text x="53" y="${y - 4}" text-anchor="middle" font-size="9" fill="#e5e7eb">${label}</text>
          <rect x="22" y="${y}" width="62" height="26" rx="4" fill="${tr ? "#991b1b" : on ? "#166534" : "#374151"}"/>
          <rect x="${on && !tr ? 58 : 26}" y="${y + 5}" width="22" height="16" rx="3" fill="#e5e7eb"/>
          <text x="${on && !tr ? 41 : 66}" y="${y + 17}" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">${tr ? "TRIP" : on ? "ON" : "OFF"}</text></g>`;
      };
      s += `<rect x="10" y="14" width="112" height="210" rx="6" fill="#8d949b" stroke="#4b5563"/>
        <text x="66" y="26" text-anchor="middle" font-size="8" fill="#111" font-weight="700">PANELBOARD</text>
        ${brk("MB", 46, phase === "wire" ? "MAIN 🔒" : "MAIN")}${brk("CB1", 88, "CB1 · 15 A lights")}${brk("CB2", 128, "CB2 · 20 A outlets")}
        <line x1="84" y1="101" x2="100" y2="101" stroke="#111" stroke-width="2"/><line x1="84" y1="141" x2="100" y2="141" stroke="#111" stroke-width="2"/>
        <text x="34" y="167" font-size="8.5" fill="#111">N / L2 bar</text><rect x="20" y="170" width="70" height="8" rx="2" fill="#d1d5db" stroke="#6b7280"/>
        <text x="34" y="201" font-size="8.5" fill="#111">Ground bar</text><rect x="20" y="204" width="70" height="8" rx="2" fill="${GRN}"/>
        <line x1="25" y1="178" x2="25" y2="204" stroke="${GRN}" stroke-width="3"/>
        <line x1="90" y1="174" x2="100" y2="174" stroke="#6b7280" stroke-width="2"/><line x1="90" y1="208" x2="100" y2="208" stroke="${GRN}" stroke-width="2"/>`;
      // components
      task.comps.forEach(c => {
        const { x, y, id } = c;
        if (c.t === "lamp") {
          const st = a.lamps[id];
          const oct = [...Array(8)].map((_, k) => { const ang = Math.PI / 8 + (k * Math.PI) / 4; return `${x + 26 * Math.cos(ang)},${y + 26 * Math.sin(ang)}`; }).join(" ");
          s += `<polygon points="${oct}" fill="#ea7a32" stroke="#9a3412"/>
            ${st === "on" ? `<circle cx="${x}" cy="${y}" r="26" fill="#fde047" opacity=".7" filter="url(#glow)"/>` : ""}
            <circle cx="${x}" cy="${y}" r="15" fill="#f8fafc" stroke="#94a3b8"/>
            <circle cx="${x}" cy="${y}" r="9" fill="${st === "on" ? "#fde047" : st === "dim" ? "#a16207" : "#cbd5e1"}" stroke="#64748b"/>
            <text x="${x}" y="${y - 31}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${id}${st === "dim" ? " (dim)" : ""}</text>`;
        } else if (c.t === "sw1" || c.t === "sw3") {
          const on = S.sw[id];
          s += `<g data-sw="${id}" class="tap"><rect x="${x - 17}" y="${y - 25}" width="34" height="50" rx="5" fill="#f8fafc" stroke="#94a3b8"/>`;
          if (c.t === "sw1") s += `<rect x="${x - 8}" y="${on ? y - 18 : y + 2}" width="16" height="16" rx="3" fill="${on ? "#16a34a" : "#475569"}"/><text x="${x}" y="${y + 40}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${id} ${on ? "ON" : "OFF"}</text>`;
          else s += `<circle cx="${x}" cy="${y + 16}" r="3" fill="#334155"/><line x1="${x}" y1="${y + 16}" x2="${x + (on ? -10 : 10)}" y2="${y - 14}" stroke="#334155" stroke-width="3" stroke-linecap="round"/><text x="${x + 21}" y="${y + 4}" font-size="11" font-weight="700" fill="#fff">${id}</text><text x="${x + 21}" y="${y + 17}" font-size="8" fill="#e5e7eb">${on ? "→T1" : "→T2"}</text>`;
          s += `</g>`;
        } else if (c.t === "outlet") {
          const st = a.outlets[id]; const col = st === "ok" ? "#4ade80" : st === "nopwr" ? "#cbd5e1" : "#f87171";
          s += `<rect x="${x - 20}" y="${y - 26}" width="40" height="52" rx="6" fill="#f8fafc" stroke="#94a3b8"/>
            <rect x="${x - 7}" y="${y - 17}" width="3" height="9" fill="#334155"/><rect x="${x + 4}" y="${y - 17}" width="3" height="11" fill="#334155"/><circle cx="${x}" cy="${y - 1}" r="2.5" fill="#334155"/>
            <rect x="${x - 7}" y="${y + 6}" width="3" height="9" fill="#334155"/><rect x="${x + 4}" y="${y + 6}" width="3" height="11" fill="#334155"/>
            <text x="${x}" y="${y - 44}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${id}</text>
            <rect x="${x - 38}" y="${y - 40}" width="76" height="13" rx="6" fill="${col}"/><text x="${x}" y="${y - 30.5}" text-anchor="middle" font-size="8" font-weight="700" fill="#111">${S.br.MB ? OUT[st] : "OFF"}</text>`;
        }
      });
      // wires
      const P = S.wires.map((w, i) => {
        const A = T[w.a], B = T[w.b]; if (!A || !B) return "";
        const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2, dx = B.x - A.x, dy = B.y - A.y, len = Math.hypot(dx, dy) || 1;
        const off = (i % 2 ? 1 : -1) * Math.min(28, len * 0.14);
        const d = `M${A.x},${A.y} Q${mx - (dy / len) * off},${my + (dx / len) * off} ${B.x},${B.y}`;
        const sel = S.selW === i;
        return `<g data-w="${i}" class="tap"><path d="${d}" stroke="transparent" stroke-width="14" fill="none"/>
          <path d="${d}" stroke="${sel ? "#f59e0b" : "#1f2937"}" stroke-width="${sel ? 7.5 : 5.5}" fill="none" stroke-linecap="round"/>
          <path d="${d}" stroke="${COLORS[w.c]}" stroke-width="3.4" fill="none" stroke-linecap="round"/></g>`;
      });
      s += P.join("");
      // terminals
      Object.entries(T).forEach(([id, t]) => {
        const isSel = S.sel === id, isRed = S.meter.red === id, isBlk = S.meter.black === id;
        if (t.comp && t.comp.t === "splice") {
          s += `<g data-term="${id}" class="tap"><circle cx="${t.x}" cy="${t.y}" r="15" fill="transparent"/><path d="M${t.x - 9},${t.y + 7} L${t.x},${t.y - 11} L${t.x + 9},${t.y + 7} Z" fill="#f97316" stroke="${isSel ? "#fde047" : "#7c2d12"}" stroke-width="${isSel ? 3 : 1.5}"/><text x="${t.x + 13}" y="${t.y + 4}" font-size="10" font-weight="700" fill="#fff">${t.comp.id} splice</text></g>`;
        } else {
          s += `<g data-term="${id}" class="tap"><circle cx="${t.x}" cy="${t.y}" r="13" fill="transparent"/><circle cx="${t.x}" cy="${t.y}" r="6.5" fill="${t.col}" stroke="${isSel ? "#fde047" : "#111"}" stroke-width="${isSel ? 3.5 : 1.5}"/>`;
          if (t.lab) s += `<text x="${t.x}" y="${t.dy < 0 ? t.y - 10 : t.y + 19}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">${t.lab}</text>`;
          s += `</g>`;
        }
        if (isRed) s += `<circle cx="${t.x}" cy="${t.y}" r="11" fill="none" stroke="#ef4444" stroke-width="3"/>`;
        if (isBlk) s += `<circle cx="${t.x}" cy="${t.y}" r="11" fill="none" stroke="#000" stroke-width="3"/><circle cx="${t.x}" cy="${t.y}" r="14" fill="none" stroke="#fff" stroke-width="1"/>`;
      });
      return s;
    }

    function draw() {
      if (!S.a) live();
      $(".brief", el).innerHTML = `<b>${esc(task.name.replace(/^\d · /, ""))}.</b> ${esc(task.brief)}`;
      $$(".mode button", el).forEach(b => b.classList.toggle("on", b.dataset.m === S.mode));
      $$(".cbtn", el).forEach(b => b.classList.toggle("on", b.dataset.c === S.color));
      $$(".mfn button", el).forEach(b => b.classList.toggle("on", b.dataset.f === S.meter.fn));
      $(".cwrap", el).classList.toggle("hide", S.mode !== "wire");
      $(".mwrap", el).classList.toggle("hide", S.mode !== "meter");
      const ro = $(".readout", el); ro.classList.toggle("hide", S.mode !== "meter"); if (S.mode === "meter") ro.textContent = meterRead();
      svg.innerHTML = svgBoard();
      const a = S.a;
      const chips = [];
      chips.push(`<span class="chip ${S.br.MB ? "on" : ""}">MAIN ${S.br.MB ? "ON" : "OFF"}</span>`);
      Object.entries(a.lamps).forEach(([k, v]) => chips.push(`<span class="chip ${v === "on" ? "on" : ""}">${k} ${v.toUpperCase()}</span>`));
      Object.entries(a.outlets).forEach(([k, v]) => chips.push(`<span class="chip ${S.br.MB ? (v === "ok" ? "okc" : v === "nopwr" ? "" : "badc") : ""}">${k}: ${S.br.MB ? OUT[v] : "off"}</span>`));
      if (opts.mock) chips.push(`<span class="chip ${S.strikes ? "badc" : ""}">Safety strikes ${S.strikes}</span>`);
      $(".st", el).innerHTML = chips.join("");
      // actions
      let acts = "";
      if (S.selW !== null && S.wires[S.selW]) acts += `<button class="btn bad" data-a="delw">Delete selected wire</button>`;
      acts += `<button class="btn alt" data-a="undo" ${S.hist.length ? "" : "disabled"}>Undo</button>`;
      acts += `<button class="btn alt" data-a="clear">${S.clearArm ? "Tap again to clear all" : "Clear"}</button>`;
      if (phase === "wire") acts += `<button class="btn ok" data-a="donewire">I'm done wiring</button>`;
      if (phase === "energize" && !S.perm) acts += `<button class="btn" data-a="perm">Request permission to energize</button>`;
      if (phase !== "wire") acts += `<button class="btn" data-a="check">Function test (all switch positions)</button>`;
      if (!opts.mock) acts += `<button class="btn alt" data-a="sol">${S.solArm ? "Tap again: replace with answer" : "Show answer"}</button>`;
      $(".acts", el).innerHTML = acts;
      $$(".acts button", el).forEach(b => b.onclick = () => act(b.dataset.a));
      $(".wsum", el).textContent = `Wires (${S.wires.length})`;
      $(".wlist", el).innerHTML = S.wires.map((w, i) => `<li><span class="sw" style="background:${COLORS[w.c]}"></span>${esc(nice(w.a))} → ${esc(nice(w.b))}<button data-d="${i}" aria-label="delete wire">✕</button></li>`).join("") || `<li class="mute">No wires yet.</li>`;
      $$(".wlist button", el).forEach(b => b.onclick = () => { if (!canEdit()) return; S.hist.push(S.wires.slice()); S.wires.splice(+b.dataset.d, 1); S.selW = null; persist(); live(); draw(); });
      $(".result", el).innerHTML = S.result ? `<div class="res ${S.result.ok ? "ok" : "no"}"><b>${S.result.ok ? "PASS: works in every switch position, no code faults." : "NOT YET: fix the items in red."}</b></div><ul class="rows">${S.result.rows.map(r => `<li class="${r[0]}">${r[0] === "ok" ? "✓" : r[0] === "crit" ? "✗" : "!"} ${esc(r[1])}</li>`).join("")}</ul>` : "";
    }
    function act(a) {
      if (a !== "clear") S.clearArm = false; if (a !== "sol") S.solArm = false;
      if (a === "delw") { if (!canEdit()) return; S.hist.push(S.wires.slice()); S.wires.splice(S.selW, 1); S.selW = null; persist(); }
      if (a === "undo" && S.hist.length) { if (!canEdit()) return; S.wires = S.hist.pop(); persist(); }
      if (a === "clear") { if (!S.clearArm) { S.clearArm = true; } else { if (!canEdit()) { S.clearArm = false; return draw(); } S.hist.push(S.wires.slice()); S.wires = []; S.clearArm = false; S.result = null; persist(); } }
      if (a === "sol") { if (!S.solArm) S.solArm = true; else { S.hist.push(S.wires.slice()); S.wires = task.sol.map(([x, y, c]) => ({ a: x, b: y, c })); S.br = { MB: false, CB1: false, CB2: false }; S.trip = {}; S.solArm = false; persist(); toast("Answer loaded. Trace each wire and say why it goes there."); } }
      if (a === "perm") { S.perm = true; toast("Assessor: “Permission granted. Energize one circuit at a time.”", "good"); }
      if (a === "check") {
        if (opts.mock && !S.perm) { strike("Ask permission before energizing for the function test."); return draw(); }
        S.result = check(S, task);
        if (opts.onCheck) opts.onCheck(S.result, S);
      }
      if (a === "donewire" && opts.onWired) { opts.onWired(S); return; }
      live(); draw();
    }
    live(); draw();
    return S;
  }

  return { mount, TASKS, check, analyze, inspect, nice, OUT };
})();
