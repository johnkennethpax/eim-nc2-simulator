/* Job orders: a plywood practical board like the TESDA trade test.
   Phase 1 (rough-in): mark, mount boxes, lay orange pipe, strap, pull wires.
   Phase 2 (wiring): open each box, connect the wire ends to the devices, then energize and test.
   The electrical logic is the same engine as the Wiring lab (WL.analyze / WL.inspect / WL.check). */
const JO = (function () {
  const COL = { black: "#151515", red: "#dc2626", blue: "#2563eb", yellow: "#eab308", white: "#f4f4f4", green: "#16a34a" };
  const BRASS = "#c9962b", SILVER = "#b8bec7", GRN = "#16a34a";
  const DEV = {
    lamp: [["c", "C", BRASS], ["s", "S", SILVER]],
    sw1: [["COM", "COM", BRASS], ["L", "L", BRASS]],
    sw3: [["T1", "T1", BRASS], ["T2", "T2", BRASS], ["COM", "COM", "#444"]],
    outlet: [["L", "L", BRASS], ["N", "N", SILVER], ["G", "G", GRN]]
  };
  const DNAME = { lamp: "Lampholder", sw1: "Switch", sw3: "3-way switch", outlet: "Outlet" };
  const P = { x: 78, y: 80, k: "panel", label: "Panelboard" };
  const oct = (x, y, l) => ({ x, y, k: "oct", label: l }), ut = (x, y, l) => ({ x, y, k: "util", label: l }), ut2 = (x, y, l) => ({ x, y, k: "util2", label: l });

  const JOBS = {
    j1: {
      name: "Job 1 · Two lamps, one switch", short: "2 lamps, 1 switch",
      order: "Customer request: install two ceiling lamps that are turned on and off together by one single-pole switch. Lighting is on CB1.",
      notes: ["Black = line from the breaker, white = neutral, red = switch leg.", "The switch breaks the black (line) wire only.", "Lamp centre contact takes the switched line; the shell takes the neutral."],
      nodes: { P, O1: oct(230, 80, "Lamp box 1 (L1)"), O2: oct(430, 80, "Lamp box 2 (L2)"), U1: ut(230, 230, "Switch box (S1)") },
      runs: [{ id: "R1", a: "P", b: "O1", cond: ["black", "white"] }, { id: "R2", a: "O1", b: "U1", cond: ["black", "red"] }, { id: "R3", a: "O1", b: "O2", cond: ["red", "white"] }],
      devs: { O1: [{ id: "L1", t: "lamp" }], O2: [{ id: "L2", t: "lamp" }], U1: [{ id: "S1", t: "sw1" }] },
      lightCB: "CB1", goal: { lamps: [{ id: "L1", fn: s => s.S1 }, { id: "L2", fn: s => s.S1 }] },
      sol: [["R1~0a", "CB1"], ["R1~1a", "N"], ["R1~0b", "R2~0a"], ["R2~1a", "R3~0a"], ["R3~0a", "L1.c"], ["R1~1b", "R3~1a"], ["R3~1a", "L1.s"], ["R2~0b", "S1.COM"], ["R2~1b", "S1.L"], ["R3~0b", "L2.c"], ["R3~1b", "L2.s"]]
    },
    j2: {
      name: "Job 2 · Lamp, switch and outlet", short: "1 lamp, 1 switch, 1 outlet",
      order: "Customer request: one ceiling lamp controlled by a switch, and one convenience outlet with ground. Lamp on CB1, outlet on CB2.",
      notes: ["The outlet circuit has its own run from the panel: black, white and a green ground.", "Green is only for the equipment ground. It goes to the ground bar and to the outlet G screw.", "Never switch the neutral or the ground."],
      nodes: { P, O1: oct(230, 80, "Lamp box (L1)"), U1: ut(230, 230, "Switch box (S1)"), U2: ut(440, 300, "Outlet box (CO1)") },
      runs: [{ id: "R1", a: "P", b: "O1", cond: ["black", "white"] }, { id: "R2", a: "O1", b: "U1", cond: ["black", "red"] }, { id: "R3", a: "P", b: "U2", cond: ["black", "white", "green"], route: "v" }],
      devs: { O1: [{ id: "L1", t: "lamp" }], U1: [{ id: "S1", t: "sw1" }], U2: [{ id: "CO1", t: "outlet" }] },
      lightCB: "CB1", outletCB: "CB2", goal: { lamps: [{ id: "L1", fn: s => s.S1 }], outlets: ["CO1"] },
      sol: [["R1~0a", "CB1"], ["R1~1a", "N"], ["R1~0b", "R2~0a"], ["R2~1a", "L1.c"], ["R1~1b", "L1.s"], ["R2~0b", "S1.COM"], ["R2~1b", "S1.L"], ["R3~0a", "CB2"], ["R3~1a", "N"], ["R3~2a", "G"], ["R3~0b", "CO1.L"], ["R3~1b", "CO1.N"], ["R3~2b", "CO1.G"]]
    },
    j3: {
      name: "Job 3 · Two lamps, two-gang switch", short: "2 lamps, 2 switches",
      order: "Customer request: two lamps, each with its own switch in one two-gang box. S1 controls L1 and S2 controls L2. Lighting is on CB1.",
      notes: ["Both switches take their feed from the same black wire: jumper COM to COM.", "The blue wire is the second switch leg.", "Neutral (white) is shared by both lamps."],
      nodes: { P, O1: oct(230, 80, "Lamp box 1 (L1)"), O2: oct(430, 80, "Lamp box 2 (L2)"), U1: ut2(230, 240, "Two-gang box (S1, S2)") },
      runs: [{ id: "R1", a: "P", b: "O1", cond: ["black", "white"] }, { id: "R2", a: "O1", b: "U1", cond: ["black", "red", "blue"] }, { id: "R3", a: "O1", b: "O2", cond: ["blue", "white"] }],
      devs: { O1: [{ id: "L1", t: "lamp" }], O2: [{ id: "L2", t: "lamp" }], U1: [{ id: "S1", t: "sw1" }, { id: "S2", t: "sw1" }] },
      lightCB: "CB1", goal: { lamps: [{ id: "L1", fn: s => s.S1 }, { id: "L2", fn: s => s.S2 }] },
      sol: [["R1~0a", "CB1"], ["R1~1a", "N"], ["R1~0b", "R2~0a"], ["R2~1a", "L1.c"], ["R2~2a", "R3~0a"], ["R1~1b", "R3~1a"], ["R3~1a", "L1.s"], ["R2~0b", "S1.COM"], ["S1.COM", "S2.COM"], ["R2~1b", "S1.L"], ["R2~2b", "S2.L"], ["R3~0b", "L2.c"], ["R3~1b", "L2.s"]]
    },
    j4: {
      name: "Job 4 · One lamp, two 3-way switches", short: "3-way (stairway)",
      order: "Customer request: one lamp that can be switched from two places, like a stairway. Flipping either switch must change the lamp. Lighting is on CB1.",
      notes: ["Switch A gets the line on its COM. Switch B sends the switched line to the lamp from its COM.", "Two travellers (yellow and blue) join T1 to T1 and T2 to T2.", "The 3-way pair is checked in all four switch positions."],
      nodes: { P, O1: oct(330, 150, "Lamp box (L1)"), U1: ut(150, 230, "3-way switch box A"), U2: ut(500, 330, "3-way switch box B") },
      runs: [{ id: "R1", a: "P", b: "O1", cond: ["black", "white"], route: "h" }, { id: "R2", a: "O1", b: "U1", cond: ["black"], route: "v" }, { id: "R3", a: "U1", b: "U2", cond: ["yellow", "blue"], route: "v" }, { id: "R4", a: "O1", b: "U2", cond: ["red"], route: "h" }],
      devs: { O1: [{ id: "L1", t: "lamp" }], U1: [{ id: "A", t: "sw3" }], U2: [{ id: "B", t: "sw3" }] },
      lightCB: "CB1", goal: { lamps: [{ id: "L1", fn: s => s.A !== s.B, either: true }] },
      sol: [["R1~0a", "CB1"], ["R1~1a", "N"], ["R1~0b", "R2~0a"], ["R4~0a", "L1.c"], ["R1~1b", "L1.s"], ["R2~0b", "A.COM"], ["R3~0a", "A.T1"], ["R3~1a", "A.T2"], ["R3~0b", "B.T1"], ["R3~1b", "B.T2"], ["R4~0b", "B.COM"]]
    },
    j5: {
      name: "Job 5 · Troubleshoot the board", short: "Find and fix 2 faults", noRough: true,
      order: "Customer complaint: “The lamp is wired but the inspector says the lamp is wrong, and my outlet tester shows a fault.” The board is already installed. Find the problems, fix them and prove the job works.",
      notes: ["Open each box and compare the connections with the code rules.", "Switch MAIN off before you touch any connection.", "There are two faults. Use the function test to find them."],
      nodes: { P, O1: oct(230, 80, "Lamp box (L1)"), U1: ut(230, 230, "Switch box (S1)"), U2: ut(440, 300, "Outlet box (CO1)") },
      runs: [{ id: "R1", a: "P", b: "O1", cond: ["black", "white"] }, { id: "R2", a: "O1", b: "U1", cond: ["black", "red"] }, { id: "R3", a: "P", b: "U2", cond: ["black", "white", "green"], route: "v" }],
      devs: { O1: [{ id: "L1", t: "lamp" }], U1: [{ id: "S1", t: "sw1" }], U2: [{ id: "CO1", t: "outlet" }] },
      lightCB: "CB1", outletCB: "CB2", goal: { lamps: [{ id: "L1", fn: s => s.S1 }], outlets: ["CO1"] },
      sol: null, base: "j2",
      preset: [["R1~0a", "CB1"], ["R1~1a", "N"], ["R1~0b", "R2~0a"], ["R2~1a", "L1.s"], ["R1~1b", "L1.c"], ["R2~0b", "S1.COM"], ["R2~1b", "S1.L"], ["R3~0a", "CB2"], ["R3~1a", "N"], ["R3~2a", "G"], ["R3~0b", "CO1.L"], ["R3~1b", "CO1.N"]]
    }
  };
  JOBS.j5.sol = JOBS.j2.sol;
  /* Assessment sets A and B: the power part of the board (lighting with a 3-way pair + 1-way switch, CO1 and SPO). FDAS/CCTV wiring is not simulated. */
  const setJob = (nm, sys) => ({
    name: `${nm} · Lighting and outlets (assessment)`, short: `Assessment ${sys} board, power part`,
    order: `Assessment board (${sys}): L1 is controlled from two places by the 3-way switches SW1 and SW3. L2 is controlled by the 1-way switch SW2. CO1 and the special power outlet SPO have ground. Lighting is on CB1 and outlets on CB2. The ${sys} part of the board is not simulated here.`,
    notes: ["Line (black) goes to SW1 COM. The travellers (yellow, blue) join T1 to T1 and T2 to T2. SW3 COM sends the switched line to the L1 centre contact.", "SW2 breaks the black line for L2. The red wire is its switch leg to the L2 centre contact.", "Neutrals (white) join in the lamp boxes. Outlets take black, white and green from the panel, and the SPO is fed from CO1 here. Confirm the SPO breaker with your assessor."],
    nodes: { P, O1: oct(230, 80, "Lamp box 1 (L1)"), O2: oct(400, 80, "Lamp box 2 (L2)"), U1: ut(150, 210, "Switch box SW1 (3-way)"), U2: ut(330, 140, "Switch box SW2 (1-way)"), U3: ut(520, 140, "Switch box SW3 (3-way)"), U4: ut(300, 320, "Outlet box (CO1)"), U5: ut(480, 320, "Special power outlet box (SPO)") },
    runs: [{ id: "R1", a: "P", b: "O1", cond: ["black", "white"] }, { id: "R2", a: "O1", b: "U1", cond: ["black"], route: "v" }, { id: "R3", a: "U1", b: "U3", cond: ["yellow", "blue"], route: "h" }, { id: "R4", a: "O2", b: "U3", cond: ["red"], route: "h" },
      { id: "R5", a: "O1", b: "O2", cond: ["black", "white", "red"] }, { id: "R6", a: "O2", b: "U2", cond: ["black", "red"], route: "v" }, { id: "R7", a: "P", b: "U4", cond: ["black", "white", "green"], route: "v" }, { id: "R8", a: "U4", b: "U5", cond: ["black", "white", "green"] }],
    devs: { O1: [{ id: "L1", t: "lamp" }], O2: [{ id: "L2", t: "lamp" }], U1: [{ id: "SW1", t: "sw3" }], U2: [{ id: "SW2", t: "sw1" }], U3: [{ id: "SW3", t: "sw3" }], U4: [{ id: "CO1", t: "outlet" }], U5: [{ id: "SPO", t: "outlet" }] },
    lightCB: "CB1", outletCB: "CB2", goal: { lamps: [{ id: "L1", fn: s => s.SW1 !== s.SW3, either: true }, { id: "L2", fn: s => s.SW2 }], outlets: ["CO1", "SPO"] },
    sol: [["R1~0a", "CB1"], ["R1~1a", "N"], ["R7~0a", "CB2"], ["R7~1a", "N"], ["R7~2a", "G"],
      ["R1~0b", "R2~0a"], ["R1~0b", "R5~0a"], ["R1~1b", "R5~1a"], ["R1~1b", "L1.s"], ["R5~2a", "L1.c"],
      ["R2~0b", "SW1.COM"], ["R3~0a", "SW1.T1"], ["R3~1a", "SW1.T2"],
      ["R3~0b", "SW3.T1"], ["R3~1b", "SW3.T2"], ["R4~0b", "SW3.COM"],
      ["R4~0a", "R5~2b"], ["R5~0b", "R6~0a"], ["R5~1b", "L2.s"], ["R6~1a", "L2.c"],
      ["R6~0b", "SW2.COM"], ["R6~1b", "SW2.L"],
      ["R7~0b", "CO1.L"], ["R7~0b", "R8~0a"], ["R7~1b", "CO1.N"], ["R7~1b", "R8~1a"], ["R7~2b", "CO1.G"], ["R7~2b", "R8~2a"],
      ["R8~0b", "SPO.L"], ["R8~1b", "SPO.N"], ["R8~2b", "SPO.G"]]
  });
  JOBS.j6 = setJob("Set A", "FDAS"); JOBS.j7 = setJob("Set B", "CCTV");

  /* ---------- helpers ---------- */
  const UFm = () => { const p = new Map(); const f = x => { if (!p.has(x)) p.set(x, x); let r = x; while (p.get(r) !== r) r = p.get(r); while (p.get(x) !== r) { const n = p.get(x); p.set(x, r); x = n; } return r; }; return { f, u: (a, b) => { const x = f(a), y = f(b); if (x !== y) p.set(x, y); } }; };
  const sideOf = (run, nid) => (run.a === nid ? "a" : "b");
  function engineTask(job) {
    const comps = [];
    Object.values(job.devs).forEach(l => l.forEach(d => comps.push({ t: d.t, id: d.id })));
    return { name: job.name, lightCB: job.lightCB, outletCB: job.outletCB, goal: job.goal, comps };
  }
  function fixedWires(job) { const w = []; job.runs.forEach(r => r.cond.forEach((c, i) => w.push({ a: `${r.id}~${i}a`, b: `${r.id}~${i}b`, c, fixed: true }))); return w; }
  function tipsOf(job, nid) {
    const out = [];
    job.runs.forEach(r => { if (r.a === nid || r.b === nid) { const sd = sideOf(r, nid), other = sd === "a" ? r.b : r.a; r.cond.forEach((c, i) => out.push({ id: `${r.id}~${i}${sd}`, c, run: r.id, to: job.nodes[other].label })); } });
    return out;
  }
  function termsOf(job, nid) {
    if (nid === "P") return [{ dev: "Breakers and bars", items: [["CB1", "CB1", BRASS], ["CB2", "CB2", BRASS], ["N", "N", SILVER], ["G", "G", GRN]] }];
    return (job.devs[nid] || []).map(d => ({ dev: `${DNAME[d.t]} ${d.id}`, items: DEV[d.t].map(([k, lab, col]) => [`${d.id}.${k}`, lab, col]) }));
  }
  function nodeOf(job, tid) {
    if (tid.includes("~")) { const [rid, r] = tid.split("~"); const run = job.runs.find(x => x.id === rid); return r.endsWith("a") ? run.a : run.b; }
    if (!tid.includes(".")) return "P";
    const id = tid.split(".")[0]; return Object.keys(job.devs).find(n => job.devs[n].some(d => d.id === id));
  }
  function devType(job, id) { for (const n in job.devs) { const d = job.devs[n].find(x => x.id === id); if (d) return d.t; } return null; }
  function describe(job, t) {
    if (t.includes("~")) { const [rid, r] = t.split("~"), run = job.runs.find(x => x.id === rid), i = parseInt(r), other = r.endsWith("a") ? run.b : run.a; return `the ${run.cond[i]} wire that comes from ${job.nodes[other].label}`; }
    if (t === "N") return "the neutral bar (N)"; if (t === "G") return "the ground bar (G)"; if (/^CB\d$/.test(t)) return `the ${t} breaker terminal`;
    const [id, k] = t.split("."), ty = devType(job, id);
    const nm = { c: "centre (C) terminal", s: "shell (S) terminal", COM: "COM terminal", L: ty === "outlet" ? "L (line, brass) screw" : "L terminal", N: "N (neutral, silver) screw", G: "G (ground, green) screw", T1: "T1 traveller terminal", T2: "T2 traveller terminal" }[k];
    return `the ${nm} of ${id}`;
  }
  function why(a, b) {
    const x = [a, b].join(" ");
    if (/CB\d/.test(x)) return "The black wire carries power (line) from the breaker. Each breaker terminal takes one wire only.";
    if (/(^| )N( |$)/.test(x)) return "Neutral (white) goes back to the neutral bar so current can return to the panel.";
    if (/(^| )G( |$)/.test(x)) return "The green ground goes to the ground bar and to the equipment ground screw. It is never a current path in normal use.";
    if (/\.COM/.test(x) && /\.COM.*\.COM/.test(x)) return "The two switches share one feed, so their COM terminals are joined.";
    if (/\.s\b/.test(x)) return "The lamp shell takes the neutral. This is safer if someone touches the lamp socket.";
    if (/\.c\b/.test(x)) return "The centre contact takes the switched line.";
    if (/\.(COM|L|T1|T2)/.test(x)) return "The switch must break the line (hot) wire, never the neutral.";
    return "Wires of the same circuit are joined with a wire nut inside the box. Never splice outside a box.";
  }
  const taskOf = job => engineTask(job);
  function engineWires(job, userPairs) { return fixedWires(job).concat(userPairs.map(([a, b]) => ({ a, b }))); }
  function allChecks(job, user) {
    const task = taskOf(job), S = { wires: engineWires(job, user), sw: {}, br: { MB: false, CB1: false, CB2: false }, trip: {} };
    task.comps.filter(c => c.t === "sw1" || c.t === "sw3").forEach(c => (S.sw[c.id] = false));
    const res = WL.check(S, task), rows = res.rows.slice(); let ok = res.ok;
    const u = UFm(); user.forEach(([a, b]) => u.u(a, b));
    const used = new Set(); user.forEach(([a, b]) => { used.add(a); used.add(b); });
    fixedWires(job).forEach(w => { [w.a, w.b].forEach(t => { if (!used.has(t)) { ok = false; const [rid, r] = t.split("~"), run = job.runs.find(x => x.id === rid), i = parseInt(r), nid = r.endsWith("a") ? run.a : run.b; rows.push(["crit", `Loose wire end: the ${w.c} wire in ${job.nodes[nid].label} is not connected. Terminate it or splice it.`]); } }); });
    const E = UFm(); S.wires.forEach(w => E.u(w.a, w.b));
    const rN = E.f("N"), rG = E.f("G");
    fixedWires(job).forEach(w => { const r = E.f(w.a); if (w.c === "green" && r !== rG) { ok = false; rows.push(["crit", "The green wire does not end on the ground bar. Green is only for the equipment ground."]); } if (w.c === "white" && r !== rN) rows.push(["warn", "A white wire is not on the neutral. White is reserved for the grounded conductor."]); });
    const seen = new Set(); return { ok, rows: rows.filter(x => (seen.has(x[1]) ? false : seen.add(x[1]))) };
  }
  function verify(jid, preset) { const j = JOBS[jid]; return allChecks(j, preset ? j.preset : j.sol); }

  /* ---------- geometry ---------- */
  function runPts(job, r) {
    const A = job.nodes[r.a], B = job.nodes[r.b];
    if (Math.abs(A.x - B.x) < 4 || Math.abs(A.y - B.y) < 4) return [[A.x, A.y], [B.x, B.y]];
    return (r.route || "h") === "v" ? [[A.x, A.y], [A.x, B.y], [B.x, B.y]] : [[A.x, A.y], [B.x, A.y], [B.x, B.y]];
  }
  const dOf = pts => "M" + pts.map(p => p.join(" ")).join("L");
  const GRAIN = (() => { let s = ""; for (let i = 0; i < 16; i++) { const y = 20 + i * 22; s += `<path d="M10 ${y}C140 ${y - 6} 260 ${y + 7} 400 ${y} S560 ${y - 5} 632 ${y + 3}"/>`; } return s; })();

  /* ---------- overview board ---------- */
  function boardSvg(job, c) {
    const out = [], rough = c.rough, mounted = n => !rough || rough.done["n:" + n], laid = r => !rough || rough.done["pipe:" + r];
    out.push(`<rect class="pw" x="0" y="0" width="640" height="380" rx="10"/><g class="pg">${GRAIN}</g>`);
    out.push(`<rect class="pe" x="3" y="3" width="634" height="374" rx="9"/><text x="14" y="372" class="cap">Plywood practical board</text>`);
    if (rough && rough.done.board) job.runs.forEach(r => out.push(`<path class="mk" d="${dOf(runPts(job, r))}"/>`));
    if (rough && rough.done.board) Object.entries(job.nodes).forEach(([n, nd]) => out.push(`<path class="mk" d="M${nd.x - 8} ${nd.y}h16M${nd.x} ${nd.y - 8}v16"/>`));
    job.runs.forEach(r => {
      const d = dOf(runPts(job, r));
      if (!laid(r.id)) { if (rough) out.push(`<path class="gh" d="${d}"/>`); return; }
      out.push(`<g class="jp"><path class="ps" d="${d}"/><path class="po" d="${d}"/><path class="pr" d="${d}"/><path class="ph" d="${d}" transform="translate(0,-2.5)"/></g>`);
      if (rough && rough.done["str:" + r.id]) { const pts = runPts(job, r); for (let i = 0; i < pts.length - 1; i++) { const [x1, y1] = pts[i], [x2, y2] = pts[i + 1], L = Math.hypot(x2 - x1, y2 - y1), n = Math.max(1, Math.floor(L / 90)); for (let k = 1; k <= n; k++) { const t = k / (n + 1), x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t; out.push(`<rect class="st" x="${x - 3}" y="${y - 9}" width="6" height="18" rx="2" transform="rotate(${Math.abs(x2 - x1) > Math.abs(y2 - y1) ? 0 : 90} ${x} ${y})"/>`); } } }
    });
    const a = c.an;
    Object.entries(job.nodes).forEach(([n, nd]) => {
      const m = mounted(n), cls = m ? "bx" : "bx gh2";
      let g = "";
      if (nd.k === "panel") { g = `<rect class="${cls} pn" x="${nd.x - 48}" y="${nd.y - 55}" width="96" height="110" rx="4"/>`; if (m) g += `<rect class="pf" x="${nd.x - 38}" y="${nd.y - 45}" width="76" height="90" rx="3"/><rect class="mn ${c.S && c.S.br.MB ? "on" : ""}" x="${nd.x - 14}" y="${nd.y - 40}" width="28" height="16" rx="2"/><text x="${nd.x}" y="${nd.y - 28}" class="tl" text-anchor="middle">MAIN</text>` + ["CB1", "CB2"].map((b, i) => `<rect class="cb ${c.S && c.S.br[b] && !(c.S.trip || {})[b] ? "on" : ""}" x="${nd.x - 22}" y="${nd.y - 14 + i * 24}" width="44" height="18" rx="2"/><text x="${nd.x}" y="${nd.y - 1 + i * 24}" class="tl" text-anchor="middle">${b}${c.S && c.S.trip && c.S.trip[b] ? " TRIP" : ""}</text>`).join(""); }
      else if (nd.k === "oct") { const R = 27, pts = Array.from({ length: 8 }, (_, i) => { const t = Math.PI / 8 + i * Math.PI / 4; return `${(nd.x + R * Math.cos(t)).toFixed(1)},${(nd.y + R * Math.sin(t)).toFixed(1)}`; }).join(" "); g = `<polygon class="${cls}" points="${pts}"/>`; if (m) { const l = (job.devs[n] || [])[0], st = a && l ? a.lamps[l.id] : null; g += `<circle class="lb ${st || "none"}" cx="${nd.x}" cy="${nd.y}" r="11"/>${st === "on" ? `<circle class="lg" cx="${nd.x}" cy="${nd.y}" r="24"/>` : ""}${l ? `<text x="${nd.x}" y="${nd.y + 4}" class="tl dk" text-anchor="middle">${l.id}</text>` : ""}`; } }
      else { const w = nd.k === "util2" ? 62 : 38; g = `<rect class="${cls}" x="${nd.x - w / 2}" y="${nd.y - 28}" width="${w}" height="56" rx="3"/>`; if (m) (job.devs[n] || []).forEach((d, i, arr) => { const cx = nd.x + (arr.length === 2 ? (i ? 15 : -15) : 0); if (d.t === "outlet") { const st = a ? a.outlets[d.id] : null; g += `<rect class="op ${st === "ok" ? "ok" : st ? "bad" : ""}" x="${cx - 13}" y="${nd.y - 21}" width="26" height="42" rx="3"/><path class="sl" d="M${cx - 7} ${nd.y - 12}v8M${cx + 7} ${nd.y - 12}v8M${cx} ${nd.y + 8}v6"/><text x="${cx}" y="${nd.y + 28 + 12}" class="tl lbl" text-anchor="middle">${d.id}</text>`; } else { const up = c.S && c.S.sw[d.id]; g += `<rect class="sp" x="${cx - 11}" y="${nd.y - 21}" width="22" height="42" rx="3"/><rect class="rk ${up ? "up" : ""}" x="${cx - 6}" y="${up ? nd.y - 17 : nd.y - 2}" width="12" height="19" rx="2"/><text x="${cx}" y="${nd.y + 28 + 12}" class="tl lbl" text-anchor="middle">${d.id}</text>`; } }); }
      out.push(`<g class="${rough && !m ? "gslot" : ""}">${g}</g>`);
      if (nd.k === "panel" || !m) out.push(`<text class="nl" x="${nd.x}" y="${nd.y + (nd.k === "panel" ? 68 : 46)}" text-anchor="middle">${nd.k === "panel" ? "Panelboard" : esc(nd.label.split(" (")[0])}</text>`);
      if (c.wire || (rough && job.runs.some(r => rough.done["pull:" + r.id] && (r.a === n || r.b === n)))) tipsOf(job, n).filter(t => c.wire || rough.done["pull:" + t.run]).forEach((t, i, arr) => { const sx = nd.x - (arr.length - 1) * 5 + i * 10, y0 = nd.y - (nd.k === "panel" ? 55 : 28); out.push(`<path class="tail" d="M${sx} ${y0}q${(i - arr.length / 2) * 3} -18 ${(i - arr.length / 2) * 8} -26" stroke="${COL[t.c]}"/>`); });
    });
    if (c.guideNode) { const nd = job.nodes[c.guideNode]; out.push(`<circle class="gd" cx="${nd.x}" cy="${nd.y}" r="${nd.k === "panel" ? 66 : 40}"/>`); if (c.guideRun) out.push(`<path class="gd2" d="${dOf(runPts(job, job.runs.find(r => r.id === c.guideRun)))}"/>`); }
    job.runs.forEach(r => out.push(`<path class="hz" data-run="${r.id}" d="${dOf(runPts(job, r))}"/>`));
    Object.entries(job.nodes).forEach(([n, nd]) => out.push(nd.k === "panel" ? `<rect class="hz2" data-node="${n}" x="${nd.x - 52}" y="${nd.y - 59}" width="104" height="118"/>` : `<circle class="hz2" data-node="${n}" cx="${nd.x}" cy="${nd.y}" r="34"/>`));
    return `<svg class="jb ${c.cls || ""}" viewBox="0 0 640 380" role="img" aria-label="Plywood board with boxes and orange pipes">${out.join("")}</svg>`;
  }

  /* ---------- box close-up ---------- */
  function closeSvg(job, nid, user, sel, hint) {
    const nd = job.nodes[nid], tips = tipsOf(job, nid), groups = termsOf(job, nid), items = groups.flatMap(g => g.items);
    const tx = i => 40 + (i + 0.5) * (280 / Math.max(tips.length, 1)), px = i => 30 + (i + 0.5) * (300 / items.length);
    const tp = {}; tips.forEach((t, i) => (tp[t.id] = tx(i))); const tm = {}; items.forEach((it, i) => (tm[it[0]] = px(i)));
    const inNode = t => tp[t] !== undefined || tm[t] !== undefined, W = user.filter(([a, b]) => inNode(a) && inNode(b));
    const U = UFm(); W.forEach(([a, b]) => { if (tp[a] !== undefined && tp[b] !== undefined) U.u(a, b); });
    const gr = {}; tips.forEach(t => { const r = U.f(t.id); (gr[r] = gr[r] || []).push(t.id); });
    const src = t => { const g = gr[U.f(t)]; if (g.length > 1) return [g.reduce((s, x) => s + tp[x], 0) / g.length, 162]; return [tp[t], 130]; };
    const o = [];
    const fill = nd.k === "panel" ? "#cbd5e1" : "#e8e3d6";
    o.push(`<rect class="cbx" x="12" y="58" width="336" height="236" rx="14" style="fill:${fill}"/>`);
    tips.forEach((t, i) => { const x = tx(i); o.push(`<rect class="cpipe" x="${x - 12}" y="0" width="24" height="64" rx="3"/><path class="cpr" d="M${x - 12} 10h24M${x - 12} 22h24M${x - 12} 34h24M${x - 12} 46h24"/>`); });
    // wires
    const wc = c => (c === "white" ? "#f4f4f4" : COL[c]);
    const wire = (d, c, extra = "") => `<path d="${d}" fill="none" stroke="${c === "white" ? "#94a3b8" : "#00000055"}" stroke-width="9" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${wc(c)}" stroke-width="6" stroke-linecap="round" ${extra}/>`;
    tips.forEach(t => o.push(wire(`M${tp[t.id]} 58V128`, t.c)));
    Object.values(gr).forEach(g => { if (g.length > 1) { const cx = g.reduce((s, x) => s + tp[x], 0) / g.length; g.forEach(id => o.push(wire(`M${tp[id]} 128Q${tp[id]} 160 ${cx} 160`, tips.find(t => t.id === id).c))); o.push(`<ellipse class="nut" cx="${cx}" cy="166" rx="15" ry="11"/><text x="${cx}" y="170" class="tl" text-anchor="middle">nut</text>`); } });
    W.forEach(([a, b]) => {
      const ta = tp[a] !== undefined, tb = tp[b] !== undefined;
      if (ta && tb) return;
      if (ta || tb) { const t = ta ? a : b, d = ta ? b : a, [sx, sy] = src(t), c = tips.find(x => x.id === t).c; o.push(wire(`M${sx} ${sy}C${sx} ${sy + 38} ${tm[d]} ${196 - 38} ${tm[d]} 196`, c)); }
      else o.push(`<path d="M${tm[a]} 212C${tm[a]} 262 ${tm[b]} 262 ${tm[b]} 212" fill="none" stroke="#00000066" stroke-width="9" stroke-linecap="round"/><path d="M${tm[a]} 212C${tm[a]} 262 ${tm[b]} 262 ${tm[b]} 212" fill="none" stroke="#1f2937" stroke-width="6" stroke-linecap="round"/>`);
    });
    tips.forEach(t => { const x = tp[t.id]; o.push(`<rect class="cu" x="${x - 3}" y="122" width="6" height="12" rx="1"/>`); });
    // terminals
    let k = 0; groups.forEach(g => { g.items.forEach(([id, lab, col]) => { const x = tm[id]; o.push(`<circle class="tm" cx="${x}" cy="200" r="13" style="fill:${col}"/><text x="${x}" y="204" class="tl ${col === "#444" ? "" : "dk"}" text-anchor="middle">${lab}</text>`); k++; }); });
    let gi = 0; groups.forEach(g => { const xs = g.items.map(it => tm[it[0]]), cx = (Math.min(...xs) + Math.max(...xs)) / 2; o.push(`<text x="${cx}" y="236" class="cap2" text-anchor="middle">${esc(g.dev)}</text>`); gi++; });
    tips.forEach((t, i) => { o.push(`<text x="${tp[t.id]}" y="38" class="cap3" text-anchor="middle">${t.run}</text>`); });
    // selection and hints
    const mark = (id, y, r, cl) => { const x = tp[id] !== undefined ? tp[id] : tm[id]; if (x !== undefined) o.push(`<circle class="${cl}" cx="${x}" cy="${y}" r="${r}"/>`); };
    if (hint) hint.forEach(id => mark(id, tp[id] !== undefined ? 128 : 200, tp[id] !== undefined ? 17 : 20, "hintc"));
    if (sel) mark(sel, tp[sel] !== undefined ? 128 : 200, tp[sel] !== undefined ? 17 : 20, "selc");
    tips.forEach(t => o.push(`<circle class="hit" data-t="${t.id}" cx="${tp[t.id]}" cy="128" r="17"/>`));
    items.forEach(it => o.push(`<circle class="hit" data-t="${it[0]}" cx="${tm[it[0]]}" cy="200" r="19"/>`));
    return `<svg class="jc" viewBox="0 0 360 300" role="img" aria-label="Inside ${esc(nd.label)}">${o.join("")}</svg>`;
  }

  /* ---------- UI ---------- */
  const TOOLS = { mark: "Marker & plan", oct: "Octagonal box", util: "Utility box (1-gang)", util2: "Utility box (2-gang)", panel: "Panelboard", pipe: "Orange PVC pipe", str: "Straps & screws", pull: "Wires and fish tape", ham: "Claw hammer", wr: "Pipe wrench", torch: "Blow torch", strip: "Wire stripper" };
  const ic = id => `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${TOOL_ICONS[id] || ""}</svg>`;
  function roughSteps(job) {
    const s = [{ key: "board", tool: "mark", tg: "board", t: "Mark the layout", do: "Use the plan to mark where each box goes and draw the pipe routes on the plywood board.", why: "A marked layout keeps boxes aligned and pipes straight.", ok: "Layout marked.", pre: [] }];
    Object.entries(job.nodes).forEach(([n, nd]) => { const nm = { panel: "the panelboard", oct: "an octagonal box (for the lamp)", util: "a utility box (1-gang)", util2: "a two-gang utility box" }[nd.k]; s.push({ key: "n:" + n, tool: nd.k, tg: n, t: `Mount ${nm}`, do: `Screw ${nm} on the marked spot: ${nd.label}.`, why: { panel: "The panel feeds every circuit.", oct: "Octagonal boxes are used for lamp (ceiling) outlets.", util: "Utility boxes hold switches and outlets.", util2: "Two switches side by side need a two-gang box." }[nd.k], ok: `${nd.label} mounted.`, pre: ["board"] }); });
    job.runs.forEach(r => {
      const A = job.nodes[r.a].label, B = job.nodes[r.b].label;
      s.push({ key: "pipe:" + r.id, tool: "pipe", tg: r.id, t: `Lay the orange pipe ${r.id}`, do: `Fit the orange flexible PVC pipe from ${A} to ${B}, along the marked line.`, why: "Pipe protects the wires and ties the boxes together.", ok: `Pipe ${r.id} laid.`, pre: ["board", "n:" + r.a, "n:" + r.b] });
      s.push({ key: "str:" + r.id, tool: "str", tg: r.id, t: `Strap pipe ${r.id}`, do: "Fix straps along the pipe so it cannot sag.", why: "The code sets the maximum distance between supports.", ok: `Pipe ${r.id} strapped.`, pre: ["pipe:" + r.id] });
      s.push({ key: "pull:" + r.id, tool: "pull", tg: r.id, t: `Pull the wires through ${r.id}`, do: `Push the fish tape through and pull ${r.cond.length} wire${r.cond.length > 1 ? "s" : ""} (${r.cond.join(", ")}). Leave about 150 mm out of each box.`, why: "Wires are pulled after the pipe is strapped, never before.", ok: `Wires pulled in ${r.id}.`, pre: ["str:" + r.id] });
    });
    return s;
  }

  function mount(el, opt = {}) {
    const only = opt.only, ids = Object.keys(JOBS).filter(k => only === "rough" ? !JOBS[k].noRough : true);
    let jid = Store.get("jo.sel", "j1"); if (!ids.includes(jid)) jid = ids[0];
    let phase = only || "rough";
    const cache = {};
    function st(id) {
      if (cache[id]) return cache[id]; const j = JOBS[id];
      const saved = Store.get("jo.w." + id, null);
      return (cache[id] = { r: { done: {}, mist: 0, sel: null, guide: true, msg: "" }, wires: saved || (j.preset ? j.preset.map(x => x.slice()) : []), sw: {}, br: { MB: false, CB1: false, CB2: false }, trip: {}, open: null, sel: null, guide: true, res: null, preRough: only !== "rough" && !!j.noRough || only === "wire" });
    }
    const cur = () => st(jid), job = () => JOBS[jid];
    const roughDone = () => { const S = cur(); return S.preRough || roughSteps(job()).every(s => S.r.done[s.key]); };
    function sState() { const S = cur(), j = job(); const sw = {}; taskOf(j).comps.filter(c => c.t === "sw1" || c.t === "sw3").forEach(c => (sw[c.id] = !!S.sw[c.id])); S.sw = sw; return { wires: engineWires(j, S.wires), sw, br: S.br, trip: S.trip }; }
    const save = () => Store.set("jo.w." + jid, cur().wires);
    function satisfied(j, user) { const u = UFm(); user.forEach(([a, b]) => u.u(a, b)); return j.sol.map(([a, b]) => u.f(a) === u.f(b)); }

    function head() {
      return `<div class="jchips" role="tablist">${ids.map(k => `<button class="chip ${k === jid ? "on" : ""}" role="tab" aria-selected="${k === jid}" data-j="${k}">${esc(JOBS[k].name.replace(/ · .*/, ""))}<small>${esc(JOBS[k].short)}${Store.get("jo.pass." + k) ? " ✓" : ""}</small></button>`).join("")}</div>
        <div class="stepcard jorder"><div class="sn">&#9998;</div><div><h3>${esc(job().name)}</h3><p>${esc(job().order)}</p><details><summary>Assessor notes and materials</summary><ul>${job().notes.map(n => `<li>${esc(n)}</li>`).join("")}</ul><p class="sm mute">${materials(job())}</p></details></div></div>`;
    }
    function materials(j) {
      const c = { oct: 0, util: 0, util2: 0 }; Object.values(j.nodes).forEach(n => { if (c[n.k] !== undefined) c[n.k]++; });
      const wires = {}; j.runs.forEach(r => r.cond.forEach(x => (wires[x] = (wires[x] || 0) + 1)));
      return `Materials: 1 panelboard (MAIN, CB1, CB2), ${c.oct ? c.oct + " octagonal box" + (c.oct > 1 ? "es" : "") + ", " : ""}${c.util ? c.util + " utility box" + (c.util > 1 ? "es" : "") + ", " : ""}${c.util2 ? c.util2 + " two-gang utility box, " : ""}${j.runs.length} orange pipe run${j.runs.length > 1 ? "s" : ""}, wire runs: ${Object.entries(wires).map(([k, v]) => `${v} ${k}`).join(", ")}.`;
    }
    function draw() {
      const tabs = only ? "" : `<div class="jchips ph"><button class="chip ${phase === "rough" ? "on" : ""}" data-ph="rough">1 · Rough-in</button><button class="chip ${phase === "wire" ? "on" : ""}" data-ph="wire">2 · Wiring</button></div>`;
      el.innerHTML = `<div class="jo">${head()}${tabs}<div class="jbody"></div></div>`;
      $$("[data-j]", el).forEach(b => (b.onclick = () => { jid = b.dataset.j; Store.set("jo.sel", jid); if (phase === "rough" && job().noRough) phase = "wire"; draw(); }));
      $$("[data-ph]", el).forEach(b => (b.onclick = () => { phase = b.dataset.ph; draw(); }));
      const body = $(".jbody", el);
      if (job().noRough && phase === "rough") phase = "wire";
      phase === "rough" ? drawRough(body) : drawWire(body);
    }

    /* --- rough-in --- */
    function drawRough(b) {
      const S = cur(), R = S.r, steps = roughSteps(job()), ready = s => s.pre.every(k => R.done[k]);
      const nextS = steps.find(s => !R.done[s.key] && ready(s)), fin = steps.every(s => R.done[s.key]);
      const decoys = ["ham", "wr", "torch", "strip"], tools = ["mark", ...["panel", "oct", "util", "util2"].filter(t => Object.values(job().nodes).some(n => n.k === t)), "pipe", "str", "pull", ...decoys];
      if (!R.order) R.order = shuffle(tools);
      const tipTxt = nextS && R.guide ? `Pick <b>${esc(TOOLS[nextS.tool])}</b> from the tray, then tap <b>${nextS.tg === "board" ? "the board" : nextS.tool === "mark" ? "the board" : job().nodes[nextS.tg] ? "the dashed " + esc(job().nodes[nextS.tg].label.split(" (")[0]) : "the dashed pipe " + nextS.tg}</b>.` : "";
      const done = steps.filter(s => R.done[s.key]).length, pass = R.mist <= 2;
      const gn = nextS && R.guide ? (job().nodes[nextS.tg] ? nextS.tg : (job().runs.find(r => r.id === nextS.tg) || {}).a) : null;
      const card = fin ? `<div class="stepcard ok"><div class="sn">&#10003;</div><div><h3>Roughing-in complete</h3><p>Boxes mounted, pipes laid and strapped, wires pulled. Next: connect the wires in the Wiring lab.</p></div></div>`
        : `<div class="stepcard"><div class="sn">${done + 1}</div><div>${R.guide ? `<h3>${esc(nextS.t)}</h3><p>${esc(nextS.do)}</p><p class="why"><b>Why:</b> ${esc(nextS.why)}</p><p class="tapit">${tipTxt}</p>` : `<h3>Step ${done + 1} of ${steps.length}</h3><p>Choose the right material and place it on the board in a sensible order.</p>`}</div></div>`;
      b.innerHTML = `<div class="pvbar"><span class="sm mute">Roughing-in on a plywood board</span><button class="btn alt hb" aria-pressed="${R.guide}">Guide: ${R.guide ? "On" : "Off"}</button></div>
        <div class="dots">${steps.map(s => `<i class="${R.done[s.key] ? "d" : nextS && nextS.key === s.key ? "c" : ""}"></i>`).join("")}<span class="sm mute">Mistakes: ${R.mist}</span></div>
        ${card}<div class="pvstick">${boardSvg(job(), { rough: R, cls: R.sel ? "sel" : "", guideNode: gn, guideRun: nextS && R.guide && job().runs.some(r => r.id === nextS.tg) ? nextS.tg : null })}<div class="fb">${R.msg}</div></div>
        <h3 class="pvh">Materials and tools <span class="sm mute">Tap an item, then tap the board. Some tools are not needed.</span></h3>
        <div class="tooltray pvtray">${R.order.map(id => `<button class="tool ${R.sel === id ? "on" : ""} ${R.guide && nextS && nextS.tool === id ? "hint" : ""}" data-t="${id}">${ic(id)}<b>${esc(TOOLS[id])}</b></button>`).join("")}</div>
        ${fin ? `<div class="res ${pass ? "ok" : "no"}"><b>Done with ${R.mist} mistake${R.mist === 1 ? "" : "s"}.</b> ${pass ? "Good order." : "Practise this order again."}</div><div class="row"><button class="btn again alt">Start again</button>${only === "rough" ? `<a class="btn" href="#wiring">Go to wiring lab</a>` : `<button class="btn go">Go to wiring</button>`}</div>` : ""}`;
      if (fin && pass && !Store.get("jo.rpass." + jid)) { Store.set("jo.rpass." + jid, true); if (opt.onRough) opt.onRough(jid); }
      const hb = $(".hb", b); hb.onclick = () => { R.guide = !R.guide; drawRough(b); };
      const ag = $(".again", b); if (ag) ag.onclick = () => { S.r = { done: {}, mist: 0, sel: null, guide: true, msg: "" }; drawRough(b); };
      const go = $(".go", b); if (go) go.onclick = () => { phase = "wire"; draw(); };
      if (fin) return;
      $$(".tool", b).forEach(t => (t.onclick = () => { R.sel = R.sel === t.dataset.t ? null : t.dataset.t; R.msg = ""; drawRough(b); }));
      const svg = $(".jb", b);
      svg.onclick = e => {
        if (!R.sel) { R.msg = `<div class="note">First pick material from the tray below.</div>`; return drawRough(b); }
        const z = e.target.closest("[data-node],[data-run]"), tg = z ? z.dataset.node || z.dataset.run : "board", tool = R.sel; R.sel = null;
        const s = steps.find(x => x.tool === tool && x.tg === tg);
        if (s && R.done[s.key]) { R.msg = `<div class="note">That is already done.</div>`; return drawRough(b); }
        if (s && ready(s)) { R.done[s.key] = true; R.msg = `<div class="note good"><b>Good.</b> ${esc(s.ok)}</div>`; return drawRough(b); }
        R.mist++; svg.classList.add("shake");
        let m;
        if (s) m = `<b>Not yet.</b> ${R.guide ? `First: ${esc(nextS.t.toLowerCase())}.` : "Something has to be done before that."}`;
        else if (decoys.includes(tool)) m = `<b>${esc(TOOLS[tool])}</b> is not used for this part of the job.${R.guide ? ` This step needs ${esc(TOOLS[nextS.tool])}.` : ""}`;
        else if (["panel", "oct", "util", "util2"].includes(tool) && job().nodes[tg]) m = `<b>Wrong box.</b> ${R.guide ? `${esc(job().nodes[tg].label)} takes ${esc(TOOLS[job().nodes[tg].k])}.` : "Check the type of box this location needs."} Lamps use octagonal boxes, switches and outlets use utility boxes.`;
        else m = `<b>Wrong place.</b> ${R.guide ? "Look for the dashed outline or the highlighted spot." : "Try somewhere else on the board."}`;
        R.msg = `<div class="note warn">${m}</div>`; drawRough(b);
      };
    }

    /* --- wiring --- */
    function drawWire(b) {
      const S = cur(), j = job();
      if (!roughDone()) { b.innerHTML = `<div class="note warn"><b>Rough-in first.</b> The boxes, pipes and wires must be installed before you can connect them.</div><button class="btn go">Do the rough-in</button>`; $(".go", b).onclick = () => { phase = "rough"; draw(); }; return; }
      const es = sState(), a = WL.analyze(es, taskOf(j));
      a.trips.forEach(cb => (S.trip[cb] = true));
      const sat = satisfied(j, S.wires), nx = sat.indexOf(false), allOk = nx < 0;
      const pair = nx >= 0 ? j.sol[nx] : null;
      const swIds = Object.keys(S.sw), locked = S.br.MB;
      const gNode = S.guide && pair ? nodeOf(j, pair[0]) : null;
      let card;
      if (allOk) card = `<div class="stepcard ok"><div class="sn">&#10003;</div><div><h3>All connections made</h3><p>${locked ? "Test it: flip the switches and read the lamps and outlet." : "Now request to energize: switch MAIN on, then CB1/CB2, and test every switch position."}</p></div></div>`;
      else if (S.guide && pair) {
        const ga = nodeOf(j, pair[0]), gb = nodeOf(j, pair[1]), here = S.open === ga && ga === gb;
        card = `<div class="stepcard"><div class="sn">${nx + 1}</div><div><h3>${here ? "Connect these two" : `Open ${esc(j.nodes[ga].label)}`}</h3><p>Connect <b>${esc(describe(j, pair[0]))}</b> to <b>${esc(describe(j, pair[1]))}</b>.</p><p class="why"><b>Why:</b> ${esc(why(pair[0], pair[1]))}</p><p class="tapit">${here ? "Tap the first, then the second. The glowing circles show where." : `Tap <b>${esc(j.nodes[ga].label)}</b> on the board, then connect them inside the box.`}</p></div></div>`;
      } else card = `<div class="stepcard"><div class="sn">&#9881;</div><div><h3>Wire the board</h3><p>Open a box, tap a wire end and then a terminal (or another wire end) to connect. Switch MAIN off before you change anything.</p></div></div>`;
      const lamps = Object.entries(a.lamps).map(([id, s]) => `${id}: <b>${s === "on" ? "ON" : s === "dim" ? "dim" : "off"}</b>`).join(" &middot; ");
      const outs = Object.entries(a.outlets).map(([id, s]) => `${id}: tester reads <b>${WL.OUT[s]}</b>`).join(" &middot; ");
      b.innerHTML = `<div class="pvbar"><span class="sm mute">Wiring: tap a box to open it</span><button class="btn alt hb" aria-pressed="${S.guide}">Guide: ${S.guide ? "On" : "Off"}</button></div>
        ${card}<div class="pvstick">${boardSvg(j, { wire: true, S: { ...es, br: S.br, trip: S.trip, sw: S.sw }, an: locked ? a : null, guideNode: gNode && S.open !== gNode ? gNode : null })}
        <div class="fb sm">${locked ? `${lamps}${outs ? " &middot; " + outs : ""}` : "MAIN is OFF (locked out). Safe to wire."}</div></div>
        ${S.open ? `<h3 class="pvh">Inside: ${esc(j.nodes[S.open].label)} <button class="btn alt tiny cl">Close</button></h3>${closeSvg(j, S.open, S.wires, S.sel, S.guide && pair && nodeOf(j, pair[0]) === S.open && nodeOf(j, pair[1]) === S.open ? pair : null)}${connList()}` : `<div class="note">Tap a box on the board (the lamp, switch, outlet or panel) to see the wire ends and terminals.</div>`}
        <h3 class="pvh">Power and test</h3>
        <div class="jpow"><button class="btn ${S.br.MB ? "ok" : "alt"} bm">MAIN: ${S.br.MB ? "ON" : "OFF"}</button>
        ${["CB1", "CB2"].map(c => `<button class="btn alt bc" data-c="${c}">${c}: ${S.br[c] && !S.trip[c] ? "ON" : S.trip[c] ? "TRIPPED" : "OFF"}</button>`).join("")}
        ${swIds.map(id => `<button class="btn alt bs" data-s="${id}">${id}: ${S.sw[id] ? "UP / ON" : "DOWN / OFF"}</button>`).join("")}</div>
        <div class="row"><button class="btn bt">Run the function test</button><button class="btn alt br">Reset job</button></div>
        <div class="bres">${S.res ? resHtml(S.res) : ""}</div>`;
      $(".hb", b).onclick = () => { S.guide = !S.guide; drawWire(b); };
      const cl = $(".cl", b); if (cl) cl.onclick = () => { S.open = null; S.sel = null; drawWire(b); };
      $(".bm", b).onclick = () => { S.br.MB = !S.br.MB; if (!S.br.MB) { S.trip = {}; S.br.CB1 = false; S.br.CB2 = false; } else toast("MAIN on. Now close CB1 / CB2.", "good"); drawWire(b); };
      $$(".bc", b).forEach(x => (x.onclick = () => { const c = x.dataset.c; if (!S.br.MB) return toast("Switch MAIN on first.", "bad"); if (S.trip[c]) { S.trip[c] = false; S.br[c] = false; } else S.br[c] = !S.br[c]; drawWire(b); if (S.br[c]) { const t = WL.analyze(sState(), taskOf(j)).trips; if (t.includes(c)) toast(c + " tripped: short circuit.", "bad"); } }));
      $$(".bs", b).forEach(x => (x.onclick = () => { S.sw[x.dataset.s] = !S.sw[x.dataset.s]; drawWire(b); }));
      $(".br", b).onclick = () => { S.wires = j.preset ? j.preset.map(x => x.slice()) : []; S.sw = {}; S.br = { MB: false, CB1: false, CB2: false }; S.trip = {}; S.res = null; S.open = null; S.sel = null; save(); drawWire(b); };
      $(".bt", b).onclick = () => { const r = allChecks(j, S.wires); S.res = r; if (r.ok) { Store.set("jo.pass." + jid, true); toast("Job passed!", "good"); if (opt.onPass) opt.onPass(jid); } drawWire(b); $(".bres", b).scrollIntoView({ block: "nearest", behavior: "smooth" }); };
      $$(".jb [data-node]", b).forEach(z => (z.onclick = () => { S.open = z.dataset.node; S.sel = null; drawWire(b); const c = $(".jc", b); if (c) c.scrollIntoView({ block: "nearest", behavior: "smooth" }); }));
      $$(".jc .hit", b).forEach(h => (h.onclick = () => {
        if (S.br.MB) return toast("Switch MAIN off before changing the wiring.", "bad");
        const t = h.dataset.t;
        if (!S.sel) { S.sel = t; return drawWire(b); }
        if (S.sel === t) { S.sel = null; return drawWire(b); }
        const dup = S.wires.some(([x, y]) => (x === S.sel && y === t) || (x === t && y === S.sel));
        if (dup) toast("Already connected.", "bad"); else { S.wires.push([S.sel, t]); save(); }
        S.sel = null; S.res = null; drawWire(b);
      }));
      $$(".rm", b).forEach(x => (x.onclick = () => { if (S.br.MB) return toast("Switch MAIN off first.", "bad"); S.wires.splice(+x.dataset.i, 1); S.res = null; save(); drawWire(b); }));
    }
    function connList() {
      const S = cur(), j = job(), n = S.open, mine = S.wires.map((w, i) => [w, i]).filter(([w]) => nodeOf(j, w[0]) === n && nodeOf(j, w[1]) === n);
      return mine.length ? `<div class="conns">${mine.map(([w, i]) => `<span class="cchip">${esc(short(j, w[0]))} &harr; ${esc(short(j, w[1]))}<button class="rm" data-i="${i}" aria-label="Remove this connection">&times;</button></span>`).join("")}</div>` : `<p class="sm mute">No connections in this box yet.</p>`;
    }
    function short(j, t) { if (t.includes("~")) { const [rid, r] = t.split("~"), run = j.runs.find(x => x.id === rid); return `${run.cond[parseInt(r)]} wire (${rid})`; } if (t === "N") return "neutral bar"; if (t === "G") return "ground bar"; return t; }
    function resHtml(r) {
      return `<div class="res ${r.ok ? "ok" : "no"}"><b>${r.ok ? "PASS: works in every switch position and passes the code checks." : "Not yet. Fix these and test again."}</b></div>${r.rows.map(x => `<div class="note ${x[0] === "ok" ? "good" : x[0] === "crit" ? "warn" : ""}">${x[0] === "ok" ? "&#10003; " : x[0] === "crit" ? "&#10007; " : "&#9888; "}${esc(x[1])}</div>`).join("")}`;
    }
    draw();
  }
  return { mount, JOBS, verify, describe, taskOf };
})();
