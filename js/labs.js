/* Interactive labs: PVC offset bender, bend counter, strap checker, circuit sizing, ground rod */
const MULT = { 22.5: [2.613, 0.199], 30: [2.0, 0.268], 45: [1.414, 0.414] };

function runBender(el) {
  let H = 100, A = 30, bent = false;
  el.innerHTML = `<p class="mute sm">An offset shifts the conduit around an obstacle or into a box, like the run into the switch box in your booth. Two equal bends. Distance between bend marks = offset × multiplier.</p>
    <div class="row"><label class="f">Offset height (mm)<input type="number" class="bh" min="20" max="300" step="5"></label>
    <label class="f">Bend angle<select class="ba"><option value="22.5">22.5°</option><option value="30">30°</option><option value="45">45°</option></select></label>
    <label class="f">Your distance between marks (mm)<input type="number" class="bu" inputmode="decimal" placeholder="compute it"></label></div>
    <button class="btn bc">Check and bend</button><button class="btn alt bn">New problem</button>
    <div class="bo"></div><svg viewBox="0 0 340 190" class="lab" style="background:var(--board)"></svg>
    <details><summary>Multiplier table</summary><table class="t"><tr><th>Angle</th><th>Multiplier</th><th>Shrink per mm of offset</th></tr>
    <tr><td>22.5°</td><td>2.613</td><td>0.199</td></tr><tr><td>30°</td><td>2.000</td><td>0.268</td></tr><tr><td>45°</td><td>1.414</td><td>0.414</td></tr></table>
    <p class="sm">Shrink: the run gets shorter by offset × shrink factor, so add it when you measure to a box.</p></details>
    <div class="note"><b>Heat-bending PVC in the booth:</b> heat a long section evenly while rotating; never scorch it. Keep the bore round with a bending spring or sand. Mark both bends before heating. Hold until set and cool with a damp rag. Both bends must be the same angle and in the same plane, or the conduit will “dog-leg”.</div>`;
  const bh = $(".bh", el), ba = $(".ba", el), bu = $(".bu", el), svg = $("svg", el);
  function set() { bh.value = H; ba.value = A; bu.value = ""; bent = false; $(".bo", el).innerHTML = ""; draw(); }
  function draw() {
    const y0 = 150, hp = Math.min(110, H * 0.5), x1 = 70, th = (A * Math.PI) / 180;
    const x2 = x1 + (bent ? hp / Math.tan(th) : hp / Math.sin(th)), y2 = bent ? y0 - hp : y0;
    const d = `M10,${y0} H${x1} L${x2},${y2} H330`;
    svg.innerHTML = `<rect x="${x1 + (bent ? hp / Math.tan(th) : 0) + 20}" y="${y0 - hp + 10}" width="90" height="${hp + 4}" fill="#7c4a1e" opacity=".85"/>
      <text x="${x1 + (bent ? hp / Math.tan(th) : 0) + 65}" y="${y0 + 26}" text-anchor="middle" font-size="10" fill="#fff">obstacle</text>
      <path d="${d}" stroke="#e8692a" stroke-width="12" fill="none" stroke-linejoin="round"/><path d="${d}" stroke="#f9a26c" stroke-width="3" fill="none"/>
      <line x1="${x1}" y1="${y0 - 12}" x2="${x1}" y2="${y0 + 12}" stroke="#fff" stroke-width="2"/>
      <line x1="${x2}" y1="${y2 - 12}" x2="${x2}" y2="${y2 + 12}" stroke="#fff" stroke-width="2"/>
      <text x="${x1}" y="${y0 + 26}" text-anchor="middle" font-size="10" fill="#fff">mark 1</text><text x="${x2}" y="${y2 - 16}" text-anchor="middle" font-size="10" fill="#fff">mark 2</text>
      ${bent ? `<line x1="318" y1="${y0}" x2="318" y2="${y2}" stroke="#fde047" stroke-width="1.5"/><text x="314" y="${(y0 + y2) / 2}" text-anchor="end" font-size="10" fill="#fde047">${H} mm</text>` : `<text x="170" y="30" text-anchor="middle" font-size="11" fill="#fff">Straight pipe with your two marks. Bend it to clear the obstacle.</text>`}`;
  }
  $(".bc", el).onclick = () => {
    H = +bh.value || 100; A = +ba.value; const want = H * MULT[A][0], shrink = H * MULT[A][1], got = parseFloat(bu.value);
    if (isNaN(got)) { $(".bo", el).innerHTML = `<div class="note warn">Enter your distance between marks first.</div>`; return; }
    const ok = Math.abs(got - want) <= Math.max(3, want * 0.02);
    bent = true; draw();
    $(".bo", el).innerHTML = `<div class="res ${ok ? "ok" : "no"}"><b>${ok ? "Correct." : "Not quite."}</b> ${H} × ${MULT[A][0]} = <b>${want.toFixed(1)} mm</b> between marks. Shrink: ${H} × ${MULT[A][1]} = ${shrink.toFixed(1)} mm.</div>`;
    if (ok) Store.set("done.bender", true);
  };
  $(".bn", el).onclick = () => { H = [75, 100, 120, 150, 180, 200][Math.floor(Math.random() * 6)]; A = [22.5, 30, 45][Math.floor(Math.random() * 3)]; set(); };
  set();
}

function runBends(el) {
  const B = [["90° bend / elbow", 90], ["45° bend", 45], ["30° bend", 30], ["22.5° bend", 22.5], ["Offset (2 × 30°)", 60], ["Offset (2 × 45°)", 90], ["3-bend saddle (45° + 2 × 22.5°)", 90]];
  let list = [];
  el.innerHTML = `<p class="mute sm">Build one conduit run between two pull points (boxes). Add each bend and watch the total. Max 360° between pull points; each single bend no more than 90°.</p>
    <div class="chips adds">${B.map((b, i) => `<button class="btn alt" data-i="${i}">+ ${esc(b[0])}</button>`).join("")}</div>
    <div class="bar"><i class="bt"></i></div><p class="tot"></p><ol class="bl"></ol><button class="btn alt rs">Reset run</button>`;
  function draw() {
    const tot = list.reduce((s, i) => s + B[i][1], 0);
    $(".bt", el).style.width = Math.min(100, (tot / 360) * 100) + "%"; $(".bt", el).style.background = tot > 360 ? "var(--bad)" : "var(--ok)";
    $(".tot", el).innerHTML = tot > 360 ? `<b style="color:var(--bad)">${tot}° · over 360°.</b> Add a pull box or junction box to split the run.` : `<b>${tot}°</b> of 360° used. ${360 - tot}° left.`;
    $(".bl", el).innerHTML = list.map(i => `<li>${esc(B[i][0])} · ${B[i][1]}°</li>`).join("");
  }
  $$(".adds button", el).forEach(b => b.onclick = () => { list.push(+b.dataset.i); draw(); });
  $(".rs", el).onclick = () => { list = []; draw(); };
  draw();
}

function runStraps(el) {
  el.innerHTML = `<p class="mute sm">How many straps does a PVC run between two boxes need? Code minimum as reported: within 900 mm of each box, and no more than the spacing for the size.</p>
    <div class="row"><label class="f">Run length between boxes (m)<input type="number" class="sl" value="2.0" step="0.1" min="0.2"></label>
    <label class="f">Conduit size<select class="ss"><option value="0.9">15–25 mm (½–1 in)</option><option value="1.5">32–50 mm</option><option value="1.8">65–90 mm</option></select></label>
    <label class="f">Straps you plan to use<input type="number" class="sn" value="2" min="0"></label></div>
    <button class="btn sc">Check</button><div class="so"></div>
    <div class="note warn sm">Spacing values come from a PEC study note (Article 3.52 support table). Confirm in your PEC copy.</div>`;
  $(".sc", el).onclick = () => {
    const L = +$(".sl", el).value, s = +$(".ss", el).value, n = +$(".sn", el).value, e = 0.9;
    const need = L <= 2 * e ? 1 : 1 + Math.ceil((L - 2 * e) / s - 1e-9);
    const ok = n >= need;
    $(".so", el).innerHTML = `<div class="res ${ok ? "ok" : "no"}"><b>${ok ? "Enough." : "Not enough."}</b> Minimum for ${L} m: <b>${need}</b> strap${need > 1 ? "s" : ""}. </div>
      <p class="sm">Workmanship trick: put one strap about 150–300 mm from each box, then space the rest evenly. For ${L} m that usually means ${Math.max(need, 2)} or more straps, and it looks neat to the assessor.</p>`;
  };
}

const SIZING = [
  { t: "Lighting circuit: 10 LED fixtures × 40 VA", va: 400, note: "Lighting is normally 2.0 mm² on a 15 A breaker." },
  { t: "Convenience outlets: 8 duplex outlets × 180 VA", va: 1440, note: "Common practice: 3.5 mm² on a 20 A breaker for convenience outlets." },
  { t: "Small-appliance (kitchen) circuit: 1,500 VA", va: 1500, req20: true, note: "PEC 2.10.1.11 calls for 20 A small-appliance circuits (as reported)." },
  { t: "Water heater 3,500 W (treat as continuous: 125%)", va: 3500, cont: true, note: "Continuous load: size at 125% of the current (verify the appliance article)." }
];
const WIRE_MAX = { "2.0": 15, "3.5": 20, "5.5": 30, "8.0": 40 };
const STD = [15, 20, 25, 30, 40, 50, 60];

function runSizing(el) {
  el.innerHTML = `<p class="mute sm">Pick the wire and breaker for each branch circuit at 230 V. Rules: breaker ≥ load (125% if continuous), breaker ≤ wire limit, standard rating, 2.0 mm² minimum.</p>
    <label class="f">Circuit<select class="zs">${SIZING.map((s, i) => `<option value="${i}">${esc(s.t)}</option>`).join("")}</select></label>
    <div class="row"><label class="f">Wire (copper)<select class="zw">${Object.keys(WIRE_MAX).map(w => `<option>${w}</option>`).join("")}</select></label>
    <label class="f">Breaker (A)<select class="zb">${STD.map(b => `<option>${b}</option>`).join("")}</select></label></div>
    <button class="btn zc">Check</button><div class="zo"></div>
    <div class="note warn sm">Wire limits 15 / 20 / 30 A for 2.0 / 3.5 / 5.5 mm² come from the ampacity table footnote. 8.0 mm² at 40 A assumes 60 °C wire. Verify in your PEC copy.</div>`;
  $(".zc", el).onclick = () => {
    const s = SIZING[+$(".zs", el).value], w = $(".zw", el).value, b = +$(".zb", el).value;
    const I = s.va / 230, Ir = s.cont ? I * 1.25 : I, errs = [];
    if (b < Ir) errs.push(`Breaker ${b} A is below the required ${Ir.toFixed(1)} A.`);
    if (b > WIRE_MAX[w]) errs.push(`Breaker ${b} A exceeds the ${WIRE_MAX[w]} A limit for ${w} mm².`);
    if (s.req20 && b !== 20) errs.push("Small-appliance circuits are 20 A circuits.");
    const ok = !errs.length;
    $(".zo", el).innerHTML = `<div class="res ${ok ? "ok" : "no"}"><b>${ok ? "Acceptable." : "Not acceptable."}</b> Load current ${s.va} ÷ 230 = ${I.toFixed(2)} A${s.cont ? `, × 1.25 = ${Ir.toFixed(2)} A` : ""}.</div>${errs.length ? `<ul>${errs.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}<p class="sm">${esc(s.note)}</p>`;
    if (ok) Store.set("done.sizing", true);
  };
}

function runGround(el) {
  let depth = 0, R = null, second = false;
  el.innerHTML = `<p class="mute sm">Drive a ground rod, measure it, and decide whether you need a second electrode.</p>
    <svg viewBox="0 0 300 200" class="lab" style="background:#8b6b4a"></svg>
    <div class="chips"><button class="btn gh">Hammer (+0.3 m)</button><button class="btn alt gm">Measure resistance</button><button class="btn alt gr">Start over</button></div>
    <div class="go"></div>`;
  const svg = $("svg", el);
  function draw() {
    const top = 80 - (2.4 - depth) * 25;
    svg.innerHTML = `<rect width="300" height="80" fill="#7dd3fc"/><line x1="0" y1="80" x2="300" y2="80" stroke="#14532d" stroke-width="3"/>
      <rect x="96" y="${top}" width="8" height="60" fill="#b87333"/><rect x="88" y="${top - 8}" width="24" height="8" rx="2" fill="#6b7280"/>
      <text x="115" y="110" font-size="12" fill="#fff">Depth driven: ${depth.toFixed(1)} m of 2.4 m</text>
      ${second ? `<rect x="216" y="80" width="8" height="60" fill="#b87333"/><text x="160" y="170" font-size="11" fill="#fff">2nd rod, 1.8 m+ away</text><line x1="100" y1="84" x2="220" y2="84" stroke="#16a34a" stroke-width="2"/>` : ""}`;
  }
  function out(h) { $(".go", el).innerHTML = h; }
  $(".gh", el).onclick = () => { if (depth >= 2.4) return out(`<div class="note">The rod is fully driven: top at grade.</div>`); depth = Math.min(2.4, +(depth + 0.3).toFixed(1)); draw(); };
  $(".gm", el).onclick = () => {
    if (depth < 2.4) return out(`<div class="note warn">Drive the full 2.4 m first (PEC 2.50.3.4(G): at least 2.4 m in contact with the soil).</div>`);
    if (R === null) R = [18, 22, 31, 38, 44][Math.floor(Math.random() * 5)];
    if (R <= 25) { Store.set("done.ground", true); return out(`<div class="res ok"><b>${R} Ω.</b> At or below 25 Ω: one rod is enough. Record the reading.</div>`); }
    out(`<div class="res no"><b>${R} Ω.</b> Above 25 Ω. What now?</div>
      <button class="opt" data-s="1.0">Drive a second rod 1.0 m away</button><button class="opt" data-s="1.8">Drive a second rod at least 1.8 m away and bond it</button><button class="opt" data-s="0">Pour salt water and accept it</button>`);
    $$("[data-s]", el).forEach(b => b.onclick = () => {
      const v = +b.dataset.s;
      if (v >= 1.8) { second = true; draw(); Store.set("done.ground", true); out(`<div class="res ok"><b>Correct.</b> A supplemental electrode at least 1.8 m away satisfies the rule even if the pair still reads above 25 Ω (PEC 2.50.3.4(A)(2) and (3), verify).</div>`); }
      else out(`<div class="res no"><b>No.</b> ${v ? "Rods closer than 1.8 m share the same soil and barely help." : "Chemical shortcuts are not the code method."} Try again.</div>`);
    });
  };
  $(".gr", el).onclick = () => { depth = 0; R = null; second = false; out(""); draw(); };
  draw();
}

const TOOL_ICONS = {
    mark: '<rect x="5" y="18" width="38" height="11" rx="2" fill="#fde68a"/><circle cx="24" cy="23.5" r="3.4" fill="#16a34a" stroke="none"/><path d="M9 38 32 34l4 4-23 5z" fill="#f59e0b"/>',
    box: '<rect x="9" y="8" width="30" height="32" rx="3" fill="#cbd5e1"/><circle cx="14" cy="13" r="1.8" fill="currentColor"/><circle cx="34" cy="13" r="1.8" fill="currentColor"/><circle cx="14" cy="35" r="1.8" fill="currentColor"/><circle cx="34" cy="35" r="1.8" fill="currentColor"/><circle cx="24" cy="24" r="6"/>',
    saw: '<rect x="4" y="10" width="10" height="10" rx="2" fill="#f59e0b"/><path d="M12 15h28v19M6 34h36"/><path d="M8 38l2-4 2 4 2-4 2 4 2-4 2 4 2-4 2 4 2-4 2 4 2-4 2 4 2-4" stroke-width="1.6"/>',
    ream: '<path d="M8 40 30 18l4 4L12 44z" fill="#94a3b8"/><path d="M30 18l6-8 4 4-8 6z" fill="#f59e0b"/><path d="M14 30l6 6M18 26l6 6" stroke-width="1.6"/>',
    heat: '<rect x="5" y="14" width="26" height="14" rx="4" fill="#fca5a5"/><path d="M31 17h8v8h-8z" fill="#94a3b8"/><path d="M13 28v12h8V28" fill="#fca5a5"/><path d="M42 17c2 2 2 6 0 8M45 14c3 3 3 10 0 13" stroke="#ef4444"/>',
    fit: '<rect x="3" y="19" width="16" height="10" fill="#bfd0e0"/><rect x="29" y="19" width="16" height="10" fill="#bfd0e0"/><rect x="15" y="14" width="18" height="20" rx="3" fill="#e2e8f0"/>',
    cem: '<rect x="7" y="18" width="20" height="24" rx="3" fill="#fbbf24"/><rect x="7" y="13" width="20" height="6" rx="2" fill="#94a3b8"/><path d="M31 42 38 20" stroke-width="3.4"/><rect x="33" y="10" width="9" height="11" rx="1.5" fill="#475569" transform="rotate(18 37 15)"/>',
    con: '<rect x="3" y="19" width="14" height="10" fill="#bfd0e0"/><path d="M17 13h9l5 6v10l-5 6h-9z" fill="#64748b"/><rect x="31" y="21" width="12" height="6" fill="#64748b"/>',
    str: '<path d="M10 36V21a14 14 0 0 1 28 0v15" stroke-width="3.4"/><circle cx="10" cy="39" r="3" fill="#e2e8f0"/><circle cx="38" cy="39" r="3" fill="#e2e8f0"/>',
    lvl: '<rect x="4" y="9" width="40" height="13" rx="2" fill="#fde68a"/><rect x="17" y="12" width="14" height="7" rx="3.5" fill="#fff"/><circle cx="24" cy="15.5" r="2.3" fill="#16a34a" stroke="none"/><path d="M6 36c4-7 8 7 12 0s8 7 12 0 6 5 12 0" stroke="#f97316"/>',
    ham: '<rect x="7" y="7" width="26" height="11" rx="2" fill="#94a3b8"/><path d="M20 18v24" stroke-width="5" stroke="#b45309"/>',
    wr: '<path d="M12 41 30 15" stroke-width="6"/><path d="M27 7a9 9 0 0 1 14 9l-7-2-4 4-2-7z" fill="#94a3b8"/>',
    strip: '<path d="M17 5l8 19-8 19M33 5l-8 19 8 19"/><path d="M10 38l7 7M38 38l-7 7" stroke-width="4" stroke="#ef4444"/>',
    torch: '<rect x="8" y="26" width="13" height="16" rx="3" fill="#94a3b8"/><path d="M21 30h11v7H21z" fill="#64748b"/><path d="M33 34c5-3 5-9 0-14 7 2 10 9 6 14z" fill="#f97316" stroke="#ef4444"/>',
    oct: '<polygon points="17,6 31,6 42,17 42,31 31,42 17,42 6,31 6,17" fill="#f1ece0"/><circle cx="24" cy="24" r="6" fill="#cbd5e1"/><circle cx="12" cy="12" r="1.8" fill="#475569" stroke="none"/><circle cx="36" cy="36" r="1.8" fill="#475569" stroke="none"/>',
    util: '<rect x="14" y="6" width="20" height="36" rx="3" fill="#f1ece0"/><rect x="18" y="12" width="12" height="24" rx="2" fill="#fff"/><rect x="20" y="22" width="8" height="10" rx="1" fill="#94a3b8"/>',
    util2: '<rect x="6" y="8" width="36" height="32" rx="3" fill="#f1ece0"/><rect x="10" y="12" width="12" height="24" rx="2" fill="#fff"/><rect x="26" y="12" width="12" height="24" rx="2" fill="#fff"/><rect x="12" y="22" width="8" height="10" rx="1" fill="#94a3b8"/><rect x="28" y="22" width="8" height="10" rx="1" fill="#94a3b8"/>',
    panel: '<rect x="8" y="4" width="32" height="40" rx="3" fill="#cbd5e1"/><rect x="18" y="9" width="12" height="7" rx="1" fill="#16a34a" stroke="none"/><rect x="15" y="21" width="18" height="6" rx="1" fill="#94a3b8"/><rect x="15" y="31" width="18" height="6" rx="1" fill="#94a3b8"/>',
    pipe: '<path d="M4 34C12 34 14 14 24 14S36 34 44 34" stroke="#b45309" stroke-width="9" fill="none"/><path d="M4 34C12 34 14 14 24 14S36 34 44 34" stroke="#f08a24" stroke-width="6" fill="none"/>',
    pull: '<path d="M4 36C14 36 16 16 26 16" stroke="#151515" stroke-width="3.5" fill="none"/><path d="M4 30C14 30 16 10 26 10" stroke="#dc2626" stroke-width="3.5" fill="none"/><rect x="26" y="8" width="18" height="10" rx="2" fill="#94a3b8"/><circle cx="35" cy="13" r="2" fill="#475569" stroke="none"/><path d="M6 42h36" stroke-width="3"/>'
  };
/* ---------- Interactive PVC run: illustrated 2.5D wall, picture tool tray, guided steps ---------- */
function runPvc(el, opt = {}) {
  const I = TOOL_ICONS;

  const icon = id => `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[id]}</svg>`;
  const NAMES = { mark: "Plan & level marker", box: "Boxes & screws", saw: "Tape & hacksaw", ream: "Reaming tool", heat: "Heat gun & bending spring", fit: "Conduit & coupling", cem: "PVC cement & brush", con: "Connectors", str: "Straps & screws", lvl: "Level & pull wire", ham: "Claw hammer", wr: "Pipe wrench", strip: "Wire stripper", torch: "Blow torch" };
  const ZN = { wall: "the wall", run: "the pipe", box: "the boxes", end: "the cut ends", joint: "the joint" };
  const STEPS = [
    { tool: "mark", z: "wall", t: "Mark the route", do: "Using the plan and the level, draw a straight line on the wall from Box A to Box B. The pipe will follow this line.", why: "A marked, level line keeps the pipe straight.", ok: "The route is marked." },
    { tool: "box", z: "wall", t: "Mount the boxes", do: "Screw one box at each end of the line. Keep each box level (not tilted) and plumb (straight up and down).", why: "Pipes connect to boxes, so the boxes go in first.", ok: "Both boxes are mounted." },
    { tool: "saw", z: "run", t: "Measure and cut the pipe", do: "Measure the gap between the boxes with the tape. Cut the pipe with the hacksaw, straight across and not at an angle.", why: "A square cut lets the pipe seat fully in fittings.", ok: "The pipe is cut to length." },
    { tool: "ream", z: "end", t: "Smooth the cut ends", do: "Cutting leaves rough edges. Use the reaming tool to smooth the inside and outside of every cut end.", why: "Sharp edges can damage the wire insulation later.", ok: "The cut ends are smooth." },
    { tool: "heat", z: "run", t: "Bend the pipe", do: "Warm the pipe evenly with the heat gun, then bend it gently over the spring so it can turn into the box.", why: "PVC softens fast. Heat slowly or it will kink.", ok: "The pipe is bent to enter each box." },
    { tool: "fit", z: "run", t: "Dry-fit the run", do: "Place the whole run on the wall without glue and join the two pieces with a coupling. Check that everything fits.", why: "Fixing a mistake is easy before the cement is on.", ok: "The run fits." },
    { tool: "cem", z: "joint", t: "Cement the joint", do: "Brush cement on the pipe end and inside the coupling. Push the pipe in fully with a quarter turn and hold a few seconds.", why: "Cement welds PVC together, and it sets quickly.", ok: "The joint is cemented." },
    { tool: "con", z: "box", t: "Connect to the boxes", do: "Fit a connector where the pipe meets each box so the pipe is held firmly to the box.", why: "The pipe must not pull out of the box.", ok: "The pipe is secured to both boxes." },
    { tool: "str", z: "run", t: "Strap the pipe", do: "Fix straps close to each box and along the run so the pipe cannot sag.", why: "The code sets the maximum space between supports.", ok: "The pipe is strapped." },
    { tool: "lvl", z: "run", t: "Check and leave a pull wire", do: "Check with the level that the run is straight. Then push a pull wire through, ready for pulling the cables.", why: "The pull wire makes wiring easier later.", ok: "Checked, with a pull wire left inside." }
  ];
  const order = shuffle(Object.keys(NAMES)), ntools = STEPS.map(s => s.tool);
  let n = 0, mist = 0, sel = null, guide = !opt.mock, msg = "", bad = false;
  const zones = () => {
    const Z = [["wall", `<rect x="30" y="34" width="580" height="240" rx="8"/>`, 320, 64, "Wall"]];
    if (n >= 2) Z.push(["run", `<rect x="132" y="134" width="378" height="44" rx="22"/>`, 320, 124, "Pipe"], ["box", `<rect x="44" y="120" width="62" height="106" rx="3"/>`, 75, 112, "Box A"], ["box", `<rect x="534" y="120" width="62" height="106" rx="3"/>`, 565, 112, "Box B"]);
    if (n >= 3) (n >= 5 ? [[116, 186], [319, 156], [524, 186]] : [[162, 156], [319, 156], [478, 156]]).forEach(([x, y], i) => Z.push(["end", `<circle cx="${x}" cy="${y}" r="${i === 1 ? 10 : 12}"/>`, x, y + 34, "Cut end"]));
    if (n >= 6) Z.push(["joint", `<circle cx="319" cy="156" r="20"/>`, 319, 200, "Joint"]);
    return Z;
  };
  function scene() {
    const P = [], add = (min, g) => { if (n >= min) P.push(n === min ? g.replace(/^<g/, '<g class="nw"') : g); };
    const pipe = d => `<g><path class="po" d="${d}"/><path class="pb" d="${d}"/><path class="ph" d="${d}" transform="translate(0,-3)"/></g>`;
    let blocks = ""; for (let r = 0; r < 9; r++) { const y = 34 + r * 26.7; blocks += `<path d="M30 ${y}H610"/>`; for (let x = 30 + (r % 2 ? 0 : 36); x < 610; x += 72) blocks += `<path d="M${x} ${y}v26.7"/>`; }
    P.push(`<rect class="wl" x="30" y="34" width="580" height="240"/><g class="bk">${blocks}</g><path class="fl" d="M0 274H640V360H0z"/><path class="sk" d="M30 274H610"/><text x="38" y="26" class="cap">Concrete hollow block wall, seen from the front</text>`);
    add(1, `<g><path class="mark" d="M106 156H534"/><path class="mark" d="M106 142v28M534 142v28"/></g>`);
    add(2, `<g>${[[44, 0], [534, 0]].map(([x]) => `<path class="bt" d="M${x} 120l10-10h62l-10 10z"/><path class="bs" d="M${x + 62} 120l10-10v106l-10 10z"/><rect class="bf" x="${x}" y="120" width="62" height="106" rx="2"/><circle class="sc" cx="${x + 10}" cy="130" r="3"/><circle class="sc" cx="${x + 52}" cy="130" r="3"/><circle class="sc" cx="${x + 10}" cy="216" r="3"/><circle class="sc" cx="${x + 52}" cy="216" r="3"/><circle class="ko" cx="${x === 44 ? x + 62 : x}" cy="186" r="7"/>`).join("")}<text class="cap" x="62" y="246">Box A</text><text class="cap" x="552" y="246">Box B</text></g>`);
    if (n >= 3 && n < 5) add(3, pipe("M162 156H316M322 156H478"));
    if (n >= 5) add(5, pipe("M110 186H132L162 156H316M322 156H478L508 186H530"));
    add(3, `<g class="dm"><path d="M106 212H534M106 206v12M534 206v12"/><text x="320" y="230" text-anchor="middle" class="cap">length measured, then cut</text></g>`.replace('class="dm"', 'class="dm"'));
    if (n === 4) P.push(`<g class="nw">${[162, 316, 322, 478].map(x => `<circle class="ring" cx="${x}" cy="156" r="11"/>`).join("")}</g>`);
    add(6, `<g><rect class="cp" x="307" y="145" width="24" height="22" rx="4"/></g>`);
    add(7, `<g><rect class="jt" x="302" y="143" width="6" height="26" rx="1"/><rect class="jt" x="330" y="143" width="6" height="26" rx="1"/></g>`);
    add(8, `<g><path class="cn" d="M106 177h14v18h-14z"/><path class="cn" d="M520 177h14v18h-14z"/></g>`);
    add(9, `<g>${[[128, 186], [236, 156], [404, 156], [512, 186]].map(([x, y]) => `<rect class="sr" x="${x - 4}" y="${y - 14}" width="8" height="28" rx="2"/><circle class="ss" cx="${x}" cy="${y}" r="2"/>`).join("")}</g>`);
    add(10, `<g><path class="wr" d="M96 186H132L162 156H478L508 186H544"/><rect class="lv" x="250" y="112" width="140" height="18" rx="3"/><rect class="vl" x="302" y="116" width="36" height="10" rx="5"/><circle class="bb" cx="320" cy="121" r="3.6"/></g>`);
    const Z = zones(), cur = STEPS[n], tz = cur && guide ? Z.filter(z => z[0] === cur.z) : [];
    tz.forEach(([z, shape, x, y]) => P.push(shape.replace(/^<(\w+)/, '<$1 class="tg"')));
    if (tz.length) { const [, , x, y] = tz[0], ty = cur.z === "wall" ? 100 : y - 30; P.push(`<g transform="translate(${cur.z === "wall" ? 320 : x} ${ty})"><g class="tp"><rect x="-44" y="-14" width="88" height="22" rx="11"/><text y="1" text-anchor="middle">Tap here</text><path d="M-6 8h12l-6 8z"/></g></g>`); }
    Z.forEach(([z, shape, x, y, lab]) => { P.push(shape.replace(/^<(\w+)/, `<$1 data-z="${z}" class="zone"`)); if (z !== "wall") P.push(`<text class="zl" x="${x}" y="${y}" text-anchor="middle">${lab}</text>`); });
    return `<svg class="pv ${sel ? "sel" : ""} ${bad ? "shake" : ""}" viewBox="0 0 640 360" role="img" aria-label="Wall with two boxes, ready for the conduit run">${P.join("")}</svg>`;
  }
  function draw() {
    const done = n >= STEPS.length, pass = mist <= (opt.maxMist ?? 2), cur = STEPS[n];
    const card = done ? `<div class="stepcard ok"><div class="sn">&#10003;</div><div><h3>The conduit run is installed</h3><p>Roughing-in comes first. The wires are pulled and connected after this, in the wiring lab.</p></div></div>`
      : `<div class="stepcard"><div class="sn">${n + 1}</div><div>${guide ? `<h3>${esc(cur.t)}</h3><p>${esc(cur.do)}</p><p class="why"><b>Why:</b> ${esc(cur.why)}</p><p class="tapit">Select <b>${esc(NAMES[cur.tool])}</b> in the tray, then tap <b>${ZN[cur.z]}</b> on the wall.</p>` : `<h3>Step ${n + 1} of ${STEPS.length}</h3><p>Choose the right equipment from the tray and use it on the wall. The guide is off.</p>${sel ? `<p class="tapit">Selected: <b>${esc(NAMES[sel])}</b>. Now tap where it is used.</p>` : ""}`}</div></div>`;
    el.innerHTML = `<div class="pvbar"><span class="sm mute">Roughing-in: install a rigid PVC conduit run between two boxes</span>${opt.mock ? "" : `<button class="btn alt hb" aria-pressed="${guide}">Guide: ${guide ? "On" : "Off"}</button>`}</div>
      <div class="dots" aria-label="Progress">${STEPS.map((s, i) => `<i class="${i < n ? "d" : i === n ? "c" : ""}"></i>`).join("")}<span class="sm mute">Mistakes: ${mist}</span></div>
      ${card}<div class="pvstick">${scene()}<div class="pvmini">${done ? "Complete" : guide ? `<b>Step ${n + 1}:</b> ${esc(cur.t)} &middot; use the <b>${esc(NAMES[cur.tool])}</b>` : `<b>Step ${n + 1} of ${STEPS.length}</b>`}</div><div class="fb">${msg}</div></div>
      <h3 class="pvh">Equipment tray <span class="sm mute">Tap an item, then tap the wall. You can also drag it.</span></h3>
      <div class="tooltray pvtray">${order.map(id => `<button class="tool ${sel === id ? "on" : ""} ${guide && cur && cur.tool === id ? "hint" : ""}" data-t="${id}" draggable="true">${icon(id)}<b>${esc(NAMES[id])}</b></button>`).join("")}</div>
      ${n ? `<h3 class="pvh">Job log</h3><ol class="seqdone">${STEPS.slice(0, n).map(s => `<li>${esc(s.t)}</li>`).join("")}</ol>` : ""}
      ${done ? `<div class="res ${pass ? "ok" : "no"}"><b>Done with ${mist} mistake${mist === 1 ? "" : "s"}.</b> ${pass ? "Good order." : "Practise this order again."}</div>${opt.onDone ? "" : `<button class="btn again">Start again</button>`}` : ""}`;
    bad = false; msg = msg;
    const hb = $(".hb", el); if (hb) hb.onclick = () => { guide = !guide; draw(); };
    const ag = $(".again", el); if (ag) ag.onclick = () => runPvc(el, opt);
    if (done) { if (opt.report) opt.report({ mist, pass }); if (opt.onDone) opt.onDone({ mist, pass }); return; }
    $$(".tool", el).forEach(b => { b.onclick = () => { sel = sel === b.dataset.t ? null : b.dataset.t; msg = ""; draw(); }; b.ondragstart = e => { e.dataTransfer.setData("text/plain", b.dataset.t); sel = b.dataset.t; }; });
    const svg = $(".pv", el), zOf = e => (e.target.closest("[data-z]") || {}).dataset?.z || "wall";
    svg.onclick = e => { if (sel) apply(sel, zOf(e)); else { msg = `<div class="note">First pick equipment from the tray below.</div>`; draw(); } };
    svg.ondragover = e => e.preventDefault();
    svg.ondrop = e => { e.preventDefault(); const t = e.dataTransfer.getData("text/plain"); if (t) apply(t, zOf(e)); };
  }
  function apply(tool, z) {
    const st = STEPS[n];
    if (tool === st.tool && z === st.z) { n++; sel = null; msg = `<div class="note good"><b>Good.</b> ${esc(st.ok)}</div>`; return draw(); }
    const j = STEPS.findIndex(s => s.tool === tool && s.z === z); bad = true; sel = null;
    if (j >= 0 && j < n) { bad = false; msg = `<div class="note">That part is already done.</div>`; return draw(); }
    mist++;
    if (j > n) msg = `<div class="note warn"><b>Not yet.</b> ${guide ? `First: ${esc(st.t.toLowerCase())}.` : "Something has to happen before that."}</div>`;
    else if (!ntools.includes(tool)) msg = `<div class="note warn"><b>${esc(NAMES[tool])}</b> is not used for installing a PVC run.${guide ? ` This step needs the ${esc(NAMES[st.tool])}.` : ""}</div>`;
    else if (tool === st.tool) msg = `<div class="note warn"><b>Right equipment, wrong place.</b> ${guide ? `Use it on ${ZN[st.z]}.` : "Try another part of the wall."}</div>`;
    else msg = `<div class="note warn"><b>Not that one.</b> ${guide ? `This step needs the ${esc(NAMES[st.tool])}.` : "Check what the step needs."}</div>`;
    draw();
  }
  draw();
}
