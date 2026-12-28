/* Assessment sets A and B: practical plans (3 hours) and written-exam practice.
   Coordinates are grid units (1 unit = 100 mm), x to the right, y up, read from the trainer's drawings.
   Lengths are plan-view estimates (no rises/drops): always measure on the actual board. */
const ASM = (function () {
  const RUNCOL = { A: "#475569", B: "#f08a24", C: "#16a34a", D: "#94a3b8" };
  const RUNNAME = { A: "20 mm IMC / RSC", B: "20 mm PVC", C: "20 mm flexible conduit", D: "PVC trunking 50×50 mm" };
  const common = {
    items: [
      { id: "kwh", t: "kwh", x: -6, y: 8, n: "kWh meter" }, { id: "L1", t: "lamp", x: -3, y: 8, n: "L1 LED lamp (10 W)" }, { id: "L2", t: "lamp", x: 1, y: 8, n: "L2 LED lamp (10 W)" },
      { id: "PP", t: "pp", x: -5.5, y: 3.5, w: 3, h: 3, n: "Power panel (PP)" },
      { id: "SW1", t: "sw3", x: 1, y: 0, n: "SW1 3-way switch" }, { id: "SW2", t: "sw1", x: 3, y: 0, n: "SW2 1-way switch" },
      { id: "SPO", t: "out", x: -2, y: -9, n: "SPO special power outlet" }, { id: "CO1", t: "out", x: 2, y: -9, n: "CO1 duplex convenience outlet" },
      { id: "GT", t: "gt", x: -6.8, y: 2.1, n: "Ground terminal" }, { id: "GR", t: "rod", x: -6.8, y: -11.5, n: "Ground rod" }
    ],
    runs: [
      { t: "A", id: "A1", pts: [[-8, 12], [-6, 12], [-6, 9]], n: "Service entrance to kWh meter" },
      { t: "A", id: "A2", pts: [[-6, 7], [-6, 5]], n: "kWh meter to power panel" },
      { t: "A", id: "A3", pts: [[-5.5, 2], [-5.5, -0.3]], n: "Power panel to trunking" },
      { t: "A", id: "A4", pts: [[-5.8, -0.3], [-5.8, -9], [2, -9]], n: "Trunking to SPO and CO1" },
      { t: "D", id: "D1", pts: [[-6.3, -0.3], [-3, -0.3]], n: "Trunking, bottom" }, { t: "D", id: "D2", pts: [[-3, -0.3], [0, 2.8]], n: "Trunking, diagonal" }, { t: "D", id: "D3", pts: [[0, 2.8], [8, 2.8]], n: "Trunking, top (to entry for TV / FDAS side)" },
      { t: "B", id: "B1", pts: [[-3, 8], [-3, 4.4], [-1, 2.4]], n: "L1 to trunking" }, { t: "B", id: "B2", pts: [[1, 8], [1, 2.8]], n: "L2 to trunking" },
      { t: "B", id: "B3", pts: [[1, 2.8], [1, 0.5]], n: "Trunking to SW1" }, { t: "B", id: "B4", pts: [[3, 2.8], [3, 0.5]], n: "Trunking to SW2" }, { t: "B", id: "B5", pts: [[7, 2.8], [7, 0.5]], n: "Trunking to SW3" }
    ]
  };
  const SETS = {
    A: {
      title: "Set A · FDAS (fire detection and alarm)", short: "FDAS", sys: "FDAS",
      items: common.items.concat([
        { id: "SD1", t: "sd", x: 4, y: 8, n: "SD1 smoke detector" }, { id: "SD2", t: "sd", x: 7, y: 8, n: "SD2 smoke detector" }, { id: "H", t: "horn", x: 5.5, y: 6.2, n: "H horn / strobe" },
        { id: "SW3", t: "sw3", x: 7, y: 0, n: "SW3 3-way switch" }, { id: "MPS", t: "mps", x: 5, y: 0, n: "Manual pull station" }, { id: "FACP", t: "facp", x: 5, y: -3.5, w: 4, h: 3, n: "FACP fire alarm control panel" }
      ]),
      runs: common.runs.concat([
        { t: "A", id: "A5", pts: [[-4, -0.3], [-4, -7], [5, -7], [5, -5]], n: "Trunking to FACP" },
        { t: "C", id: "C1", pts: [[4, 8], [4, 2.8]], n: "SD1 to trunking" }, { t: "C", id: "C2", pts: [[5.5, 5.4], [5.5, 2.8]], n: "Horn/strobe to trunking" }, { t: "C", id: "C3", pts: [[7, 8], [7, 2.8]], n: "SD2 to trunking" }, { t: "C", id: "C4", pts: [[5, 2.8], [5, 0.5]], n: "Trunking to pull station" }
      ]),
      boxes: { oct: 4, util: 6, sq: 1 },
      boxNote: "Octagonal: L1, L2, SD1, SD2. 1-gang utility: SW1, SW2, SW3, pull station, SPO, CO1. 4×4 square: horn/strobe. Confirm box types with the assessor.",
      sysTitle: "FDAS (conventional)",
      sysSteps: ["Install the FACP on the board at its marked location, with its own 230 V feed from the power panel (the FDAS breaker).", "Run the detection loop: FACP → SD1 → SD2 → pull station, 2-wire, observing polarity at every base.", "Run the notification circuit (NAC): FACP → horn/strobe, observing polarity.", "Fit an end-of-line (EOL) resistor at the last device of each circuit, as the FACP manual says.", "Connect the standby battery (24 V) last, after the AC supply is proven.", "Test: pull the station and trigger a detector with the tester. FACP shows the alarm, the horn sounds and the strobe flashes. Open a loop to see the trouble signal. Reset."],
      sysQ: "Detection and alarm wiring is low-voltage (24 V DC) and runs in flexible conduit and trunking; keep it away from the 230 V circuits in the same trunking unless the assessor allows it."
    },
    B: {
      title: "Set B · CCTV (camera system)", short: "CCTV", sys: "CCTV",
      items: common.items.concat([
        { id: "C1", t: "cam", x: 4, y: 8, n: "C1 CCTV camera" }, { id: "C2", t: "cam", x: 7, y: 8, n: "C2 CCTV camera" },
        { id: "SW3", t: "sw3", x: 7, y: 0, n: "SW3 3-way switch" }, { id: "CAB", t: "cab", x: 5, y: -3.5, w: 4, h: 3, n: "CCTV data cabinet (recorder, outlet, camera power supply)" }
      ]),
      runs: common.runs.concat([
        { t: "B", id: "B6", pts: [[-4, -0.3], [-4, -7], [5, -7], [5, -5]], n: "Trunking to CCTV cabinet" },
        { t: "D", id: "D4", pts: [[5.25, 2.8], [5.25, -2]], n: "Trunking down to the CCTV cabinet" },
        { t: "C", id: "CC1", pts: [[4, 8], [4, 2.8]], n: "Camera C1 to trunking" }, { t: "C", id: "CC2", pts: [[7, 8], [7, 2.8]], n: "Camera C2 to trunking" }
      ]),
      boxes: { oct: 4, util: 5, sq: 0 },
      boxNote: "Octagonal: L1, L2, C1, C2 (camera mounts). 1-gang utility: SW1, SW2, SW3, SPO, CO1. Confirm box types with the assessor. Also provide a table for the TV monitor (note 1 on the drawing).",
      sysTitle: "CCTV",
      sysSteps: ["Mount the CCTV data cabinet at its marked location. It holds the recorder, a power outlet and the camera power supply. Feed its outlet from the power panel (the CCTV breaker).", "Install a camera at C1 and C2 on the octagonal boxes, aimed as the assessor wants.", "Run camera cable (video plus power) from each camera through flexible conduit and trunking to the cabinet.", "Terminate: BNC on the video cable, DC plug or terminals for power. Keep polarity right (centre pin +).", "Connect the camera power supply (usually 12 V DC) and the recorder. Connect the TV monitor (note 2 on the drawing: entry power and cable for TV) and place it on its table.", "Test: power on, both camera pictures on the monitor, measure the camera supply voltage, record and play back a short clip."],
      sysQ: "Camera wiring is low-voltage and carries video: run it away from 230 V wiring where you can, and never join it with the power conductors."
    }
  };

  const len = pts => pts.reduce((s, p, i) => (i ? s + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0);
  function boq(key) {
    const s = SETS[key], tot = { A: 0, B: 0, C: 0, D: 0 };
    s.runs.forEach(r => (tot[r.t] += len(r.pts) * 0.1));
    return tot;
  }

  /* ---------- drawing ---------- */
  const SC = 30, X0 = 10, Y0 = 13;
  const px = x => (x + X0 - 0.5) * SC, py = y => (Y0 - y + 0.5) * SC;
  function planSvg(key, sel) {
    const s = SETS[key], o = [];
    const W = (19) * SC, H = 26 * SC;
    for (let x = -9; x <= 8; x++) o.push(`<path class="gl" d="M${px(x)} ${py(12.5)}V${py(-12)}"/>`);
    for (let y = -12; y <= 12; y++) o.push(`<path class="gl" d="M${px(-9)} ${py(y)}H${px(8)}"/>`);
    for (let x = -8; x <= 8; x += 2) o.push(`<text class="ax" x="${px(x)}" y="${py(-12) + 12}" text-anchor="middle">${Math.abs(x)}</text>`);
    for (let y = -11; y <= 12; y += 2) o.push(`<text class="ax" x="${px(-9) - 4}" y="${py(y) + 3}" text-anchor="end">${Math.abs(y)}</text>`);
    s.runs.forEach(r => {
      const d = "M" + r.pts.map(p => `${px(p[0])} ${py(p[1])}`).join("L"), on = sel === r.id;
      if (r.t === "D") o.push(`<path class="run" data-id="${r.id}" d="${d}" stroke="${RUNCOL.D}" stroke-width="${on ? 16 : 12}" opacity=".75"/>`);
      else o.push(`<path class="run" data-id="${r.id}" d="${d}" stroke="${RUNCOL[r.t]}" stroke-width="${on ? 6 : 3.5}" ${r.t === "C" ? 'stroke-dasharray="6 4"' : ""}/>`);
      const m = r.pts[Math.floor(r.pts.length / 2)], m0 = r.pts[Math.max(0, Math.floor(r.pts.length / 2) - 1)];
      o.push(`<text class="rl" x="${px((m[0] + m0[0]) / 2) + 6}" y="${py((m[1] + m0[1]) / 2) - 4}">${r.t}</text>`);
    });
    s.items.forEach(it => {
      const x = px(it.x), y = py(it.y), on = sel === it.id, c = `class="it ${on ? "on" : ""}" data-id="${it.id}"`;
      let g = "";
      if (it.t === "kwh") g = `<rect x="${x - 30}" y="${y - 30}" width="60" height="60" fill="#e8f5e9" stroke="#16a34a"/><circle cx="${x}" cy="${y}" r="24" fill="none" stroke="#dc2626" stroke-width="2"/><text x="${x}" y="${y + 4}" text-anchor="middle" class="il">kWh</text>`;
      else if (it.t === "lamp") g = `<circle cx="${x}" cy="${y}" r="13" fill="#fef9c3" stroke="#16a34a" stroke-width="2"/><path d="M${x - 19} ${y - 19}l7 7M${x + 19} ${y - 19}l-7 7M${x - 19} ${y + 19}l7 -7M${x + 19} ${y + 19}l-7 -7" stroke="#16a34a"/><text x="${x}" y="${y + 4}" text-anchor="middle" class="il">${it.id}</text>`;
      else if (it.t === "sd" || it.t === "cam") g = `<circle cx="${x}" cy="${y}" r="14" fill="${it.t === "sd" ? "#fee2e2" : "#dbeafe"}" stroke="${it.t === "sd" ? "#dc2626" : "#2563eb"}" stroke-width="2"/><text x="${x}" y="${y + 4}" text-anchor="middle" class="il">${it.t === "sd" ? "SD" : it.id}</text>`;
      else if (it.t === "horn") g = `<rect x="${x - 15}" y="${y - 20}" width="30" height="40" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="${x}" y="${y + 6}" text-anchor="middle" class="il big">H</text>`;
      else if (it.t === "pp") g = `<rect x="${px(it.x - it.w / 2)}" y="${py(it.y + it.h / 2)}" width="${it.w * SC}" height="${it.h * SC}" fill="#e2e8f0" stroke="#475569" stroke-width="2"/><text x="${x}" y="${y + 5}" text-anchor="middle" class="il big">PP</text>`;
      else if (it.t === "facp" || it.t === "cab") g = `<rect x="${px(it.x - it.w / 2)}" y="${py(it.y + it.h / 2)}" width="${it.w * SC}" height="${it.h * SC}" fill="${it.t === "facp" ? "#dcfce7" : "#dbeafe"}" stroke="${it.t === "facp" ? "#16a34a" : "#2563eb"}" stroke-width="2"/><text x="${x}" y="${y - 2}" text-anchor="middle" class="il big">${it.t === "facp" ? "FACP" : "CCTV"}</text>${it.t === "cab" ? `<text x="${x}" y="${y + 14}" text-anchor="middle" class="il">Data Cabinet</text>` : ""}`;
      else if (it.t === "sw3" || it.t === "sw1" || it.t === "mps") g = `<rect x="${x - 13}" y="${y - 15}" width="26" height="30" fill="#fff" stroke="#16a34a" stroke-width="2"/><text x="${x}" y="${y + 4}" text-anchor="middle" class="il sm">${it.t === "sw3" ? "3WS" : it.t === "sw1" ? "1WS" : "MPS"}</text><text x="${x}" y="${y + 28}" text-anchor="middle" class="il">${it.id === "MPS" ? "" : it.id}</text>`;
      else if (it.t === "out") g = `<rect x="${x - 14}" y="${y - 14}" width="28" height="28" fill="#fff" stroke="#dc2626" stroke-width="2"/><circle cx="${x}" cy="${y}" r="7" fill="none" stroke="#dc2626"/><path d="M${x - 7} ${y}h14" stroke="#dc2626"/><text x="${x}" y="${y - 20}" text-anchor="middle" class="il">${it.id}</text>`;
      else if (it.t === "gt") g = `<rect x="${x - 5}" y="${y - 5}" width="10" height="10" fill="#dc2626"/><text x="${x - 8}" y="${y - 8}" text-anchor="end" class="il sm">Ground terminal</text>`;
      else if (it.t === "rod") g = `<path d="M${x} ${y - 100}V${y}" stroke="#dc2626" stroke-width="3"/><path d="M${x - 6} ${y - 2}l6 -10 6 10z" fill="#dc2626"/><text x="${x + 10}" y="${y - 10}" class="il sm">Ground rod</text>`;
      o.push(`<g ${c}>${g}<circle class="hz" cx="${x}" cy="${y}" r="26"/></g>`);
    });
    o.push(`<path d="M${px(-9.4)} ${py(12)}h34" stroke="#dc2626" stroke-width="3"/><path d="M${px(-9.4) + 20} ${py(12) - 8}l12 8 -12 8z" fill="#dc2626"/><text x="${px(-9.4)}" y="${py(12) - 10}" class="il sm">Service entrance</text>`);
    o.push(`<text x="${px(8) - 2}" y="${py(2.8) - 14}" text-anchor="end" class="il sm">Entry: power and cable${key === "B" ? " for TV" : ""} →</text>`);
    return `<svg class="asm" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(SETS[key].title)} plan">${o.join("")}</svg>`;
  }
  const ITEMINFO = {
    kwh: "Kilowatt-hour meter board. Mount it plumb and level, line side up (service entrance), load side down to the panel. In the real service the utility seals it.",
    lamp: "LED lamp on an octagonal box. Line (switched) to the centre contact, neutral to the shell. Lighting circuit: ltg. breaker.",
    pp: "Power panel with main and four branch breakers: 1 ltg., 2 c.o, 3 " + "(FDAS or CCTV), 4 spare. Neutral bar and ground bar separate. The ground terminal connects to the ground rod.",
    sw3: "3-way switch. Used in a pair to control a lamp from two places: travellers join T1–T1 and T2–T2.",
    sw1: "1-way (single-pole) switch. It breaks the line (hot) wire only.",
    out: "Outlet: line to the brass screw, neutral to the silver screw, ground to the green screw. Use the ground (green) wire.",
    gt: "Ground terminal at the panel: the grounding electrode conductor goes from here to the ground rod.",
    rod: "Ground rod, driven at the marked point. Connect with a ground rod connector (clamp). The 25 Ω limit is in the PEC: verify your copy.",
    sd: "Smoke detector: base on an octagonal box, 2-wire loop, observe polarity. The last device on the loop takes the end-of-line resistor.",
    horn: "Horn/strobe (notification appliance): 24 V DC, observe polarity; end-of-line resistor on the NAC as required.",
    mps: "Manual pull station on the detection loop, mounted at the height the assessor gives.",
    facp: "Fire alarm control panel: 230 V AC feed (own breaker) plus standby battery. Wire the detection loop and the NAC to the numbered terminals.",
    cam: "CCTV camera on an octagonal box: video (BNC) and power (12 V DC) from the cabinet. Check the polarity.",
    cab: "CCTV data cabinet: recorder, power outlet and the camera power supply. Feed from the power panel CCTV breaker."
  };
  function info(key, id) {
    const s = SETS[key], it = s.items.find(x => x.id === id);
    if (it) return `<b>${esc(it.n)}</b><br>${esc(ITEMINFO[it.t] || "")}`;
    const r = s.runs.find(x => x.id === id);
    return r ? `<b>${esc(r.n)}</b><br>${esc(RUNNAME[r.t])} · about ${(len(r.pts) * 0.1).toFixed(1)} m on the plan (no rises or drops).${r.t === "D" ? " Trunking: fix the base first, pull the cables, then snap on the cover." : r.t === "A" ? " Threaded or compression fittings: ream the ends, bond and ground the metal run." : r.t === "B" ? " PVC cement on the joints. Strap close to every box and at the code spacing (verify in PEC)." : " Flexible conduit is for the last stretch to the device. Support it near each end."}` : "";
  }

  /* ---------- tabs ---------- */
  const TASKS = [
    { id: "t1", t: "Roughing-in", min: 55, steps: ["Read the drawing and note the legend (A, B, C, D) and the 100 mm grid.", "Mark the box and conduit positions on the board from the grid.", "Mount boxes: octagonal for lamps and cameras/detectors, utility boxes for switches and outlets.", "Cut, ream and fit conduits (IMC/RSC, PVC, flexible). Cement or thread the joints.", "Fix trunking and strap every run. Check levels and distances.", "Leave pull wires in the conduits."] },
    { id: "t2", t: "Wiring works", min: 35, steps: ["Choose wire sizes and colours (black line, white neutral, green ground, red switch leg).", "Pull the wires through each run, leaving about 150 mm in each box.", "Label the circuits at the panel end.", "Make splices inside boxes only, using wire connectors."] },
    { id: "t3", t: "Panel board and kWh meter", min: 20, steps: ["Mount the kWh meter and the power panel plumb and level.", "Connect the service entrance to the meter, then the meter to the main breaker.", "Land line wires on the breakers, neutrals on the neutral bar, grounds on the ground bar.", "Connect the ground terminal to the ground rod with a grounding conductor and clamp.", "Fit the panel directory (circuit names)."] },
    { id: "t4", t: "Wiring devices and fixtures", min: 25, steps: ["Install the switches: 3-way pair, 1-way.", "Install CO1 and SPO with line, neutral and ground on the right screws.", "Mount the lamps: line to centre contact, neutral to shell.", "Check every terminal is tight and no bare copper shows."] },
    { id: "t5", t: "Install the system (FDAS or CCTV)", min: 25, steps: [] },
    { id: "t6", t: "Testing and commissioning", min: 15, steps: ["Visual check against the drawing. Clean the board.", "Continuity and insulation test with the power off.", "Check polarity at outlets and lamps.", "Tell the assessor before energizing, then switch the main ON, then the branch breakers.", "Test each switch position, outlets, the system (alarm or camera picture), then switch off."] },
    { id: "t7", t: "Clean-up and final check", min: 5, steps: ["Remove scraps and tools. Return the area to a safe condition.", "Report to the assessor."] }
  ];
  const fmt = s => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  function tabPlan(b) {
    let key = Store.get("asm.set", "A"), sel = null;
    const draw = () => {
      const s = SETS[key];
      b.innerHTML = `<div class="jchips">${["A", "B"].map(k => `<button class="chip ${k === key ? "on" : ""}" data-k="${k}">Set ${k}<small>${SETS[k].short}</small></button>`).join("")}</div>
        <p class="sm mute">Tap any item or conduit for details. Grid: 1 square = 100 mm. This is redrawn from the trainer's drawing.</p>
        <div class="asmlegend">${Object.keys(RUNNAME).map(k => `<span><i style="background:${RUNCOL[k]}"></i>${k} · ${RUNNAME[k]}</span>`).join("")}</div>
        ${planSvg(key, sel)}
        <div class="note asminfo">${sel ? info(key, sel) : "Tap an item or a conduit run."}</div>
        <p class="sm mute">The two drawings use different titles on the sheet: the FDAS sheet is titled "Demonstration Set A" and the CCTV sheet "Demonstration Set B". Follow the set your assessor gives you.</p>`;
      $$("[data-k]", b).forEach(x => (x.onclick = () => { key = x.dataset.k; Store.set("asm.set", key); sel = null; draw(); }));
      $$(".asm [data-id]", b).forEach(x => (x.onclick = () => { sel = x.dataset.id; draw(); $(".asminfo", b).scrollIntoView({ block: "nearest" }); }));
    };
    draw();
  }

  function tabTime(b) {
    let key = Store.get("asm.set", "A"), rem = Store.get("asm.rem", 10800), tm = null;
    const chk = () => Store.get("asm.chk." + key, {});
    const tasks = () => TASKS.map(t => (t.id === "t5" ? { ...t, t: "Install " + SETS[key].sys, steps: SETS[key].sysSteps } : t));
    function stop() { if (tm) { clearInterval(tm); tm = null; } }
    function draw() {
      const c = chk(), T = tasks(), all = T.reduce((n, t) => n + t.steps.length, 0), dn = Object.keys(c).filter(k => c[k]).length;
      b.innerHTML = `<div class="jchips">${["A", "B"].map(k => `<button class="chip ${k === key ? "on" : ""}" data-k="${k}">Set ${k}<small>${SETS[k].short}</small></button>`).join("")}</div>
        <div class="stepcard"><div class="sn">&#9201;</div><div><h3 class="asmclock">${fmt(rem)}</h3><p>3 hours for all six tasks. The suggested split below leaves a few minutes spare.</p><div class="row"><button class="btn bs">${tm ? "Pause" : "Start"}</button><button class="btn alt br">Reset</button></div></div></div>
        <div class="dots">${T.map(t => `<i class="${t.steps.every((_, i) => c[t.id + i]) ? "d" : ""}"></i>`).join("")}<span class="sm mute">${dn} / ${all} steps</span></div>
        ${T.map((t, ti) => `<details class="asmtask" ${ti === 0 || t.steps.some((_, i) => !c[t.id + i]) && T.slice(0, ti).every(p => p.steps.every((_, i) => c[p.id + i])) ? "open" : ""}><summary><b>${ti + 1}. ${esc(t.t)}</b> <span class="sm mute">about ${t.min} min</span></summary>${t.steps.map((s, i) => `<label class="asmstep"><input type="checkbox" data-c="${t.id + i}" ${c[t.id + i] ? "checked" : ""}> <span>${esc(s)}</span></label>`).join("")}</details>`).join("")}
        <p class="sm mute">Tip: the work is judged on safe work habits, correct sequence and a working result. Wear PPE from the start, tell the assessor before you energize, and leave the area clean.</p>`;
      $$("[data-k]", b).forEach(x => (x.onclick = () => { stop(); key = x.dataset.k; Store.set("asm.set", key); draw(); }));
      $$("[data-c]", b).forEach(x => (x.onchange = () => { const o = chk(); o[x.dataset.c] = x.checked; Store.set("asm.chk." + key, o); const det = x.closest("details"); const open = det.open; draw(); }));
      $(".bs", b).onclick = () => { if (tm) { stop(); Store.set("asm.rem", rem); } else tm = setInterval(() => { rem = Math.max(0, rem - 1); const e = $(".asmclock", b); if (e) e.textContent = fmt(rem); else stop(); if (rem % 15 === 0) Store.set("asm.rem", rem); if (!rem) stop(); }, 1000); draw(); };
      $(".br", b).onclick = () => { stop(); rem = 10800; Store.set("asm.rem", rem); Store.set("asm.chk." + key, {}); draw(); };
    }
    draw();
  }

  function tabBoq(b) {
    let key = Store.get("asm.set", "A");
    const draw = () => {
      const s = SETS[key], t = boq(key), pcs = k => Math.ceil((t[k] * 1.1) / 3), tot = t.A + t.B + t.C + t.D;
      b.innerHTML = `<div class="jchips">${["A", "B"].map(k => `<button class="chip ${k === key ? "on" : ""}" data-k="${k}">Set ${k}<small>${SETS[k].short}</small></button>`).join("")}</div>
        <div class="note warn"><b>Estimate from the plan.</b> Lengths are plan distances at 100 mm per grid square. They do not include rises and drops, bends or box depth. Measure on the real board.</div>
        <table class="asmtab"><tr><th>Item</th><th>Plan length</th><th>Add 10%</th><th>3 m pieces</th></tr>
        ${Object.keys(RUNNAME).map(k => `<tr><td><i class="sw" style="background:${RUNCOL[k]}"></i>${k} · ${RUNNAME[k]}</td><td>${t[k].toFixed(1)} m</td><td>${(t[k] * 1.1).toFixed(1)} m</td><td>${pcs(k)}</td></tr>`).join("")}
        <tr><td><b>Total</b></td><td><b>${tot.toFixed(1)} m</b></td><td><b>${(tot * 1.1).toFixed(1)} m</b></td><td></td></tr></table>
        <h3>Boxes and devices</h3><ul class="asmul"><li>Octagonal boxes: <b>${s.boxes.oct}</b></li><li>1-gang utility boxes: <b>${s.boxes.util}</b></li>${s.boxes.sq ? `<li>4×4 square box: <b>${s.boxes.sq}</b></li>` : ""}<li>Panel board with main and 4 branch breakers, kWh meter, ground rod with clamp</li><li>3-way switches: 2 · 1-way switch: 1 · convenience outlet: 1 · special power outlet: 1 · LED lamps: 2</li><li>${key === "A" ? "FACP, 2 smoke detectors, 1 pull station, 1 horn/strobe" : "CCTV cabinet with recorder and camera power supply, 2 cameras, TV monitor and table"}</li></ul>
        <p class="sm mute">${esc(s.boxNote)}</p>
        <p class="sm mute">Wire sizes and colours: use what the assessor or the task sheet gives. For training, lighting is commonly 2.0 mm² and outlets 3.5 mm² (the SPO may be larger). Verify in the PEC.</p>`;
      $$("[data-k]", b).forEach(x => (x.onclick = () => { key = x.dataset.k; Store.set("asm.set", key); draw(); }));
    };
    draw();
  }

  function tabPanel(b) {
    let key = Store.get("asm.set", "A");
    const draw = () => {
      const s = SETS[key];
      b.innerHTML = `<div class="jchips">${["A", "B"].map(k => `<button class="chip ${k === key ? "on" : ""}" data-k="${k}">Set ${k}<small>${SETS[k].short}</small></button>`).join("")}</div>
        <h3>Power panel</h3>
        <table class="asmtab"><tr><th>Breaker</th><th>Circuit</th><th>Loads</th></tr>
          <tr><td>MAIN</td><td>Main breaker</td><td>Everything</td></tr>
          <tr><td>1</td><td>ltg.</td><td>L1, L2 through SW1, SW2, SW3</td></tr>
          <tr><td>2</td><td>c.o</td><td>CO1 duplex outlet${""}</td></tr>
          <tr><td>3</td><td>${s.sys.toLowerCase()}</td><td>${key === "A" ? "FACP (230 V AC supply)" : "CCTV cabinet outlet (recorder and camera power supply)"}</td></tr>
          <tr><td>4</td><td>spare</td><td>The drawing labels it spare. The SPO has no breaker of its own on the sheet: ask the assessor which breaker feeds it.</td></tr></table>
        <div class="note"><b>Lighting control.</b> The sheet shows SW1 and SW3 as 3-way switches and SW2 as a 1-way switch, but not which lamp each controls. Usual reading: the 3-way pair controls one lamp from two places and SW2 controls the other lamp. Confirm with the assessor.</div>
        <h3>${esc(s.sysTitle)}</h3><ol class="asmul">${s.sysSteps.map(x => `<li>${esc(x)}</li>`).join("")}</ol><p class="sm mute">${esc(s.sysQ)}</p>
        <h3>Practise the pieces</h3><p class="sm mute">Rehearse the lighting and outlet circuits on the <a href="#wiring">Wiring lab</a> (Job orders 2 and 4 match this layout) and the roughing-in on the <a href="#rough">Roughing-in lab</a>.</p>`;
      $$("[data-k]", b).forEach(x => (x.onclick = () => { key = x.dataset.k; Store.set("asm.set", key); draw(); }));
    };
    draw();
  }

  /* ---------- written exam ---------- */
  const Qg = [
    { q: "Which conductor must a switch break?", o: ["The line (hot) conductor", "The neutral", "The ground", "Any of them"], a: 0, e: "Switch the line so the fixture is dead when the switch is off." },
    { q: "Color of the equipment grounding conductor?", o: ["Green", "White", "Red", "Black"], a: 0, e: "Green (or green with a yellow stripe) is for grounding only." },
    { q: "Which comes first on the board?", o: ["Roughing-in: boxes and conduits", "Pulling wires", "Installing lamps", "Energizing"], a: 0, e: "Raceways and boxes go in first, then wires are pulled." },
    { q: "Why ream the cut end of a conduit?", o: ["To remove burrs that could damage the wire insulation", "To make it longer", "To change its color", "To make it waterproof"], a: 0 },
    { q: "How are the joints of PVC conduit made?", o: ["PVC cement", "Threads only", "Solder", "Wire ties"], a: 0 },
    { q: "Which conduit is rigid metal and is bonded and grounded?", o: ["IMC / RSC", "PVC", "Flexible PVC", "Trunking cover"], a: 0 },
    { q: "Flexible conduit is mainly used for:", o: ["The final short connection to a device or where movement is needed", "Long straight runs in concrete", "Service entrance only", "Replacing all rigid pipe"], a: 0 },
    { q: "A pair of 3-way switches is used to:", o: ["Control one lamp from two places", "Control three lamps", "Dim a lamp", "Control two circuits"], a: 0 },
    { q: "In a 3-way pair, which terminals do the travellers join?", o: ["T1 to T1 and T2 to T2", "COM to COM", "COM to T1", "Line to neutral"], a: 0 },
    { q: "At a lamp holder, the switched line goes to:", o: ["The centre contact", "The screw shell", "The ground", "Either one"], a: 0, e: "The shell takes the neutral." },
    { q: "At a duplex outlet, the neutral goes to the:", o: ["Silver screw", "Brass screw", "Green screw", "Any screw"], a: 0 },
    { q: "Splices are made:", o: ["Inside a box with a wire connector", "Inside the conduit", "Outside any box", "Under the strap"], a: 0 },
    { q: "Before testing insulation resistance, the circuit must be:", o: ["De-energized and isolated", "Energized", "Under load", "Connected to the meter"], a: 0 },
    { q: "Correct order of tests on a finished installation?", o: ["Visual check, continuity, insulation, then energize and function test", "Energize first, then check", "Function test, then visual check", "Insulation test with power on"], a: 0 },
    { q: "Before you work on the panel you should:", o: ["Lock out and tag out, then prove it dead", "Just switch off a lamp", "Wear a cap only", "Work faster"], a: 0 },
    { q: "Neutral and ground bars in the power panel are:", o: ["Kept separate (bonded only at the service)", "Always joined together at every panel", "The same bar", "Not needed"], a: 0 },
    { q: "The ground rod connects to the panel through:", o: ["The grounding electrode conductor to the ground terminal", "The neutral wire", "A switch leg", "The kWh meter"], a: 0 },
    { q: "Metal conduit that is not bonded and grounded is:", o: ["A shock hazard if a wire touches it", "Safer", "Required", "Better for signal"], a: 0 },
    { q: "Where should you tell the assessor before energizing?", o: ["Before switching the main ON", "After the test", "Never", "After switching off"], a: 0 },
    { q: "Plan lengths from a drawing leave out:", o: ["Rises, drops, bends and box depth", "The grid", "The legend", "The title"], a: 0 }
  ];
  const Qf = [
    { q: "FDAS stands for:", o: ["Fire Detection and Alarm System", "Fast Distribution and Switching", "Full Design and Safety", "Fixed Device Alarm Source"], a: 0 },
    { q: "Which device raises the alarm when someone pulls it by hand?", o: ["Manual pull station", "Smoke detector", "Horn/strobe", "End-of-line resistor"], a: 0 },
    { q: "A smoke detector is:", o: ["An initiating device", "A notification appliance", "A power supply", "A battery"], a: 0 },
    { q: "The horn/strobe is:", o: ["A notification appliance (sounds and flashes)", "An initiating device", "A control panel", "A smoke sensor"], a: 0 },
    { q: "What does the end-of-line (EOL) resistor let the FACP do?", o: ["Supervise the circuit and detect an open or short", "Make it louder", "Save power", "Replace the detector"], a: 0 },
    { q: "Where is the EOL resistor fitted?", o: ["At the last device of the circuit", "At the FACP only", "At the first detector", "In the battery"], a: 0 },
    { q: "Typical supply to the detection and alarm circuits?", o: ["24 V DC from the FACP", "230 V AC", "400 V AC", "1.5 V"], a: 0 },
    { q: "The FACP also needs a standby supply. It is:", o: ["A battery", "A generator", "A lamp", "The kWh meter"], a: 0 },
    { q: "A broken wire (open circuit) in a loop shows on the FACP as:", o: ["Trouble", "Alarm", "Normal", "Silenced"], a: 0 },
    { q: "Polarity on detector bases and horn/strobe matters because:", o: ["Reversed wires can make them fail or fail supervision", "It changes the color", "It does not matter", "It makes them louder"], a: 0 },
    { q: "After testing an alarm you must:", o: ["Reset the FACP and restore normal", "Leave it sounding", "Disconnect the battery", "Remove the detectors"], a: 0 },
    { q: "Low-voltage FDAS wiring should be kept:", o: ["Separate from 230 V power wiring unless allowed", "In the same box as outlets", "Joined to the neutral", "Without conduit"], a: 0 }
  ];
  const Qc = [
    { q: "CCTV stands for:", o: ["Closed-circuit television", "Central cable TV", "Controlled current test valve", "Cable counter"], a: 0 },
    { q: "What stores the video?", o: ["The recorder (DVR/NVR)", "The camera lens", "The switch", "The conduit"], a: 0 },
    { q: "Cameras are commonly powered from:", o: ["A 12 V DC power supply", "The main breaker directly", "A 400 V line", "The ground rod"], a: 0 },
    { q: "Analog camera video cable is terminated with:", o: ["A BNC connector", "A wire nut", "A lug", "A ring tongue"], a: 0 },
    { q: "Which camera power connector pin is usually positive?", o: ["The centre pin", "The outer barrel", "Neither", "Both"], a: 0 },
    { q: "Where do the camera cables end on this job?", o: ["In the CCTV data cabinet", "At the kWh meter", "At the SPO", "At the ground rod"], a: 0 },
    { q: "What does the cabinet contain, per the drawing note?", o: ["Recorder, power outlet and camera power supply", "Only a breaker", "Lamps", "Ground rod"], a: 0 },
    { q: "No picture on one camera. First check:", o: ["The power at the camera and the cable connections", "The panel label", "The ground rod", "The lamp"], a: 0 },
    { q: "Keep camera video cable away from 230 V wiring because:", o: ["Interference can cause a noisy picture", "It is heavier", "It is cheaper", "It never matters"], a: 0 },
    { q: "Why provide a table for the TV monitor?", o: ["The drawing's note asks for it so the monitor can be placed and viewed", "To hold the kWh meter", "To ground the system", "To cut conduit"], a: 0 },
    { q: "A good final CCTV test:", o: ["Both camera pictures on the monitor and a recorded clip played back", "Only turning the power on", "Checking the lamp", "Measuring the ground rod only"], a: 0 },
    { q: "The CCTV circuit has its own breaker (number 3) so that:", o: ["It can be isolated without switching off lights and outlets", "It is cheaper", "The kWh meter reads less", "The conduit is shorter"], a: 0 }
  ];

  function tabWritten(b) {
    b.innerHTML = `<p class="sm mute">Practice for the written part. The pass mark is set by the assessor: 80% is used here.</p><div class="grid">
      <a class="mod" data-w="all"><b>Full written practice</b><span>20 mixed questions</span></a>
      <a class="mod" data-w="g"><b>General: roughing-in, wiring, testing</b><span>${Qg.length} questions</span></a>
      <a class="mod" data-w="f"><b>Set A: FDAS</b><span>${Qf.length} questions</span></a>
      <a class="mod" data-w="c"><b>Set B: CCTV</b><span>${Qc.length} questions</span></a></div><div class="wbody"></div>`;
    $$("[data-w]", b).forEach(x => (x.onclick = () => { const k = x.dataset.w, body = $(".wbody", b); const bank = k === "g" ? Qg : k === "f" ? Qf : k === "c" ? Qc : Qg.concat(Qf, Qc); runMCQ(body, bank, { take: k === "all" ? 20 : undefined }); body.scrollIntoView({ block: "start" }); }));
  }

  function run(el) {
    subTabs(el, [{ t: "Plan", run: tabPlan }, { t: "3-hour plan", run: tabTime }, { t: "Materials", run: tabBoq }, { t: "Panel and system", run: tabPanel }, { t: "Written exam", run: tabWritten }], "sets");
  }
  return { run, SETS, boq, len };
})();
