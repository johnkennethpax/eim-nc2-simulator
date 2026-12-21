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

/* ---------- Interactive PVC run: pick equipment from the tray, apply it to the board ---------- */
function runPvc(el, opt = {}) {
  const TOOLS = [
    ["mark", "Plan & level marker", "Mark the route"], ["box", "Boxes & screws", "Mount boxes"], ["saw", "Tape & hacksaw", "Measure and cut"],
    ["ream", "Reaming tool", "Deburr cut ends"], ["heat", "Heat gun & bending spring", "Bend conduit"], ["fit", "Conduit & coupling", "Assemble the run"],
    ["cem", "PVC cement & brush", "Glue joints"], ["con", "Connectors", "Join conduit to box"], ["str", "Straps & screws", "Support the run"],
    ["lvl", "Level & pull wire", "Check, leave pull wire"], ["ham", "Claw hammer", "Drive nails"], ["wr", "Pipe wrench", "Threaded metal pipe"],
    ["strip", "Wire stripper", "Strip insulation"], ["torch", "Blow torch", "Soldering, brazing"]];
  const PLAN = [["mark", "wall"], ["box", "wall"], ["saw", "run"], ["ream", "end"], ["heat", "run"], ["fit", "run"], ["cem", "joint"], ["con", "box"], ["str", "run"], ["lvl", "run"]];
  const steps = SEQ.pvc.steps, order = shuffle(TOOLS.map((t, i) => i)), ZN = { wall: "the wall", run: "the conduit run", box: "the boxes", end: "the cut ends", joint: "the joints" };
  let n = 0, mist = 0, sel = null, hints = !opt.mock, msg = "";
  const nm = id => TOOLS.find(t => t[0] === id)[1];
  function board() {
    const P = [], add = (min, s) => { if (n >= min) P.push(s.replace("<", `<${""}`).replace(/^<(\w+)/, (m, tag) => `<${tag}${n === min ? ' class="nw"' : ""}`)); };
    const zone = (min, z, s) => { if (n >= min) P.push(s.replace(/^<(\w+)/, `<$1 data-z="${z}" class="zone"`)); };
    P.push(`<rect data-z="wall" class="wall" x="0" y="0" width="640" height="290"/>`, `<text x="12" y="20" class="cap">Wall elevation</text>`);
    add(1, `<g><path class="mark" d="M104 140H536"/><path class="mark" d="M104 126v28M536 126v28"/></g>`);
    add(2, `<g><rect class="bx" x="40" y="118" width="64" height="104" rx="3"/><rect class="bx" x="536" y="118" width="64" height="104" rx="3"/><circle class="sc" cx="52" cy="130" r="3"/><circle class="sc" cx="52" cy="210" r="3"/><circle class="sc" cx="588" cy="130" r="3"/><circle class="sc" cx="588" cy="210" r="3"/><text class="cap" x="52" y="240">Box A</text><text class="cap" x="548" y="240">Box B</text></g>`);
    if (n >= 3 && n < 5) add(3, `<g><path class="pipe" d="M150 140H316M322 140H490"/></g>`);
    if (n >= 5) add(5, `<g><path class="pipe" d="M105 170H130L150 140H316M322 140H490L510 170H535"/></g>`);
    if (n === 4) P.push([150, 316, 322, 490].map(x => `<circle class="ring nw" cx="${x}" cy="140" r="10"/>`).join(""));
    add(6, `<rect class="cp" x="308" y="130" width="22" height="20" rx="3"/>`);
    add(7, `<g><rect class="jt" x="304" y="129" width="5" height="22"/><rect class="jt" x="329" y="129" width="5" height="22"/></g>`);
    add(8, `<g><rect class="cn" x="98" y="162" width="14" height="16" rx="2"/><rect class="cn" x="528" y="162" width="14" height="16" rx="2"/></g>`);
    add(9, `<g>${[122, 232, 408, 518].map(x => `<path class="sr" d="M${x - 7} ${x < 200 || x > 500 ? 171 : 141}v-14h14v14"/>`).join("")}</g>`.replace(/M(\d+) 171/g, "M$1 176").replace(/ 141v/g, " 148v"));
    add(10, `<g><path class="wr" d="M92 170H130L150 140H490L510 170H548"/><rect class="lv" x="250" y="106" width="140" height="16" rx="3"/><circle class="bb" cx="320" cy="114" r="5"/></g>`);
    zone(2, "run", `<rect x="130" y="124" width="380" height="32"/>`); zone(2, "box", `<rect x="40" y="118" width="64" height="104"/>`); zone(2, "box", `<rect x="536" y="118" width="64" height="104"/>`);
    if (n >= 3) (n >= 5 ? [105, 319, 535] : [150, 319, 490]).forEach(x => zone(3, "end", `<circle cx="${x}" cy="${n >= 5 && x !== 319 ? 170 : 140}" r="${x === 319 ? 9 : 11}"/>`));
    zone(6, "joint", `<circle cx="319" cy="140" r="18"/>`);
    return `<svg class="pv ${sel ? "sel" : ""}" viewBox="0 0 640 260" role="img" aria-label="Conduit run board">${P.join("")}</svg>`;
  }
  function draw() {
    const done = n >= steps.length, pass = mist <= (opt.maxMist ?? 2);
    el.innerHTML = `<p class="mute">${esc(SEQ.pvc.intro)}</p>
      <div class="pvbar"><span class="sm"><b>Step ${Math.min(n + 1, steps.length)} of ${steps.length}</b> · Mistakes: ${mist}</span>${opt.mock ? "" : `<button class="btn alt sm hb">Hints: ${hints ? "On" : "Off"}</button>`}</div>
      <div class="bar"><i style="width:${(n / steps.length) * 100}%"></i></div>
      <p class="pvhint sm">${done ? "Run complete." : hints ? `<b>Next:</b> ${esc(steps[n])}` : sel ? `Selected: <b>${esc(nm(sel))}</b>. Tap where it is used on the board.` : "Pick equipment from the tray, then tap or drop it on the board."}</p>
      ${board()}
      <div class="fb">${msg}</div>
      <h3 class="pvh">Equipment tray</h3>
      <div class="pickgrid pvtray">${order.map(i => { const [id, name, use] = TOOLS[i]; return `<button class="pick ${sel === id ? "on" : ""}" data-t="${id}" draggable="true"><b>${esc(name)}</b><br><span class="sm mute">${esc(use)}</span></button>`; }).join("")}</div>
      ${n ? `<h3 class="pvh">Job log</h3><ol class="seqdone">${steps.slice(0, n).map(s => `<li>${esc(s)}</li>`).join("")}</ol>` : ""}
      ${done ? `<div class="res ${pass ? "ok" : "no"}"><b>Done with ${mist} mistake${mist === 1 ? "" : "s"}.</b> ${pass ? "Good order." : "Practise this order again."}</div>${opt.onDone ? "" : `<button class="btn again">Start again</button>`}` : ""}`;
    const hb = $(".hb", el); if (hb) hb.onclick = () => { hints = !hints; draw(); };
    const ag = $(".again", el); if (ag) ag.onclick = () => runPvc(el, opt);
    if (done) { if (opt.report) opt.report({ mist, pass }); if (opt.onDone) opt.onDone({ mist, pass }); return; }
    $$(".pvtray .pick", el).forEach(b => { b.onclick = () => { sel = sel === b.dataset.t ? null : b.dataset.t; msg = ""; draw(); }; b.ondragstart = e => { e.dataTransfer.setData("text/plain", b.dataset.t); sel = b.dataset.t; }; });
    const svg = $(".pv", el);
    svg.onclick = e => { if (sel) apply(sel, (e.target.closest("[data-z]") || {}).dataset?.z || "wall"); };
    svg.ondragover = e => e.preventDefault();
    svg.ondrop = e => { e.preventDefault(); const t = e.dataTransfer.getData("text/plain"); if (t) apply(t, (e.target.closest("[data-z]") || {}).dataset?.z || "wall"); };
  }
  function apply(tool, z) {
    const [pt, pz] = PLAN[n];
    if (tool === pt && z === pz) { n++; sel = null; msg = `<div class="note good">${esc(steps[n - 1])}: done.</div>`; return draw(); }
    const j = PLAN.findIndex(([t, zz]) => t === tool && zz === z); mist++;
    if (j > n) msg = `<div class="note warn">Not yet. Something has to happen before “${esc(steps[j])}”.</div>`;
    else if (j >= 0 && j < n) { mist--; msg = `<div class="note">That part is already done.</div>`; }
    else if (!PLAN.some(p => p[0] === tool)) msg = `<div class="note warn">${esc(nm(tool))} is not used for installing a PVC run.</div>`;
    else if (tool === pt) msg = `<div class="note warn">Right equipment, wrong place. Use it on ${ZN[pz] && hints ? ZN[pz] : "a different part of the board"}.</div>`;
    else msg = `<div class="note warn">Not that one. ${hints ? `This job needs the ${esc(nm(pt))}.` : "Check what the current step needs."}</div>`;
    sel = null; draw();
  }
  draw();
}
