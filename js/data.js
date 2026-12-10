/* Content: scenes, question banks, sequences, pick lists */
const V = ' <span class="tag" style="background:var(--warnbg);color:var(--warn)">verify in PEC</span>';
const li = a => "<ul>" + a.map(x => `<li>${x}</li>`).join("") + "</ul>";
const sec = (h, a) => `<h3>${h}</h3>` + li(a);

/* ---------- Booth scene (based on the training booth photos) ---------- */
const BOOTH_SVG = `
<rect width="360" height="600" fill="var(--board)"/>
<line x1="0" y1="300" x2="360" y2="300" stroke="#1d4c72" stroke-width="2"/>
<path d="M0,6 C40,8 66,12 88,20" stroke="#111" stroke-width="2" fill="none"/><path d="M0,14 C40,16 66,20 88,26" stroke="#111" stroke-width="2" fill="none"/>
<path d="M82,16 h26 l-5,16 h-16 z" fill="#9ca3af" stroke="#4b5563"/>
<rect x="91" y="32" width="8" height="50" fill="#e8692a"/><rect x="85" y="52" width="20" height="5" rx="2" fill="#b87333"/>
<circle cx="95" cy="112" r="31" fill="#9aa1a8" stroke="#4b5563" stroke-width="2"/><circle cx="95" cy="112" r="21" fill="#d1d5db"/>
<rect x="85" y="100" width="5" height="9" fill="#6b7280"/><rect x="100" y="100" width="5" height="9" fill="#6b7280"/><rect x="85" y="116" width="5" height="9" fill="#6b7280"/><rect x="100" y="116" width="5" height="9" fill="#6b7280"/>
<line x1="95" y1="143" x2="95" y2="192" stroke="#e8692a" stroke-width="10" stroke-dasharray="3 2"/>
<rect x="55" y="192" width="84" height="88" fill="#8d949b" stroke="#4b5563" stroke-width="2"/>
<rect x="68" y="204" width="26" height="28" fill="#111"/><rect x="100" y="204" width="26" height="28" fill="#111"/><rect x="68" y="240" width="26" height="28" fill="#111"/><rect x="100" y="240" width="26" height="28" fill="#111"/>
<rect x="73" y="210" width="8" height="7" fill="#3b82f6"/><rect x="105" y="210" width="8" height="7" fill="#3b82f6"/><rect x="73" y="246" width="8" height="7" fill="#3b82f6"/><rect x="105" y="246" width="8" height="7" fill="#3b82f6"/>
<line x1="80" y1="280" x2="80" y2="322" stroke="#e8692a" stroke-width="9" stroke-dasharray="3 2"/><line x1="114" y1="280" x2="114" y2="322" stroke="#e8692a" stroke-width="9" stroke-dasharray="3 2"/>
<rect x="58" y="322" width="282" height="16" fill="#eef0f2" stroke="#9aa3ad"/><line x1="58" y1="330" x2="340" y2="330" stroke="#cbd5e1"/>
<line x1="80" y1="338" x2="80" y2="470" stroke="#e8692a" stroke-width="9" stroke-dasharray="3 2"/><line x1="114" y1="338" x2="114" y2="470" stroke="#e8692a" stroke-width="9" stroke-dasharray="3 2"/>
<rect x="64" y="470" width="32" height="44" fill="#e8692a" stroke="#9a3412"/><rect x="98" y="470" width="32" height="44" fill="#e8692a" stroke="#9a3412"/>
<rect x="68" y="476" width="24" height="32" rx="2" fill="#f8fafc"/><rect x="76" y="484" width="8" height="14" rx="2" fill="#94a3b8"/>
<rect x="102" y="476" width="24" height="32" rx="2" fill="#f8fafc"/><rect x="108" y="482" width="2" height="6" fill="#334155"/><rect x="117" y="482" width="2" height="7" fill="#334155"/><rect x="108" y="495" width="2" height="6" fill="#334155"/><rect x="117" y="495" width="2" height="7" fill="#334155"/>
<polygon points="252,115 245,132 228,139 211,132 204,115 211,98 228,91 245,98" fill="#ea7a32" stroke="#9a3412"/><circle cx="228" cy="115" r="14" fill="#f8fafc" stroke="#94a3b8"/><circle cx="228" cy="115" r="6" fill="#cbd5e1"/>
<polygon points="334,115 327,132 310,139 293,132 286,115 293,98 310,91 327,98" fill="#ea7a32" stroke="#9a3412"/><circle cx="310" cy="115" r="5" fill="#9a3412"/>
<rect x="224" y="139" width="8" height="183" fill="#e8692a"/><rect x="218" y="198" width="20" height="5" rx="2" fill="#b87333"/><rect x="218" y="262" width="20" height="5" rx="2" fill="#b87333"/>
<path d="M300,338 V384 L272,412 V470" stroke="#e8692a" stroke-width="8" fill="none"/><rect x="290" y="358" width="20" height="5" rx="2" fill="#b87333"/><rect x="262" y="444" width="20" height="5" rx="2" fill="#b87333"/>
<rect x="258" y="470" width="30" height="44" fill="#e8692a" stroke="#9a3412"/><rect x="262" y="476" width="22" height="32" rx="2" fill="#f8fafc"/><rect x="269" y="484" width="8" height="14" rx="2" fill="#94a3b8"/>
<path d="M58,276 C36,330 28,470 30,560" stroke="#16a34a" stroke-width="2.5" fill="none"/>
<line x1="0" y1="566" x2="90" y2="566" stroke="#a16207" stroke-width="2"/><rect x="27" y="560" width="6" height="40" fill="#b87333"/>
<text x="40" y="592" font-size="9" fill="#fff">ground rod (add it: not in the photo)</text>`;

const BOOTH_SPOTS = [
  { x: 122, y: 22, t: "Service entrance cap and service drop", el: "Core 1 · Install electrical metallic/non-metallic (PVC) conduit",
    body: `<p>The utility's service drop conductors enter here. The cap (weatherhead) faces down so rain cannot run into the conduit.</p>` +
      sec("How it is done", ["Mount the cap above the point where the service drop attaches.", "Run the service conduit down to the meter base.", "Leave drip loops in the conductors below the cap.", "The utility, not the trainee, connects the drop to the line."]) +
      sec("What the assessor looks at", ["Cap faces down, conduit plumb and strapped.", "Drip loops present.", "Conductors not damaged at the cap bushing."]) + `<p class="sm">Service rules: PEC Article 2.30.${V}</p>` },
  { x: 122, y: 56, t: "Rigid PVC conduit and straps", el: "Core 1 · Install PVC conduit",
    body: `<p>Rigid PVC protects the conductors. Joints use solvent cement. Straps (clamps) hold the run to the board.</p>` +
      sec("Performance criteria (TESDA TR)", ["Fittings fully inserted and tightened.", "Each bend does not exceed 90°.", "Safety procedures followed."]) +
      sec("Tricks", ["Cut square, then ream the inside burr so it cannot skin the wire.", "Dry-fit first, then cement with a quarter turn and hold a few seconds.", "Keep straps evenly spaced: it looks professional and the assessor notices."]) +
      `<p class="sm">PVC conduit: PEC Article 3.52. Total bends between pull points: 360° max.${V}</p>` },
  { x: 140, y: 112, t: "Meter base (kWh meter socket)", el: "Core 1 · Install auxiliary terminal cabinet and distribution panel",
    body: `<p>Holds the utility's kWh meter. The <b>line</b> side (from the utility) lands on the top jaws, the <b>load</b> side (to your panel) on the bottom jaws.</p>` +
      sec("Common mistakes", ["Line and load reversed: the jaws stay live when the meter is pulled.", "Loose lugs: heat and arcing.", "Base not level or not secured."]) + `<p class="sm">Follow your utility's metering requirements and your trainer's layout.${V}</p>` },
  { x: 124, y: 168, t: "Flexible conduit", el: "Core 1 · Install PVC conduit / raceways",
    body: `<p>The orange corrugated tubing is flexible non-metallic conduit. It is used for short runs and where rigid bends are awkward.</p>` +
      sec("Do it right", ["Use the matching connector at each box.", "No kinks or flattened bends.", "Support it so it does not sag.", "Use it only where your plan and the code allow."]) + `<p class="sm">Flexible non-metallic raceways have their own PEC articles and support rules.${V}</p>` },
  { x: 164, y: 236, t: "Panelboard and circuit breakers", el: "Core 1 · Install distribution panel; Core 2 · Install electrical protective devices",
    body: `<p>Main and branch breakers, a neutral (L2) bar and a ground bar sit inside. Every branch circuit starts here.</p>` +
      sec("Install sequence", ["Lock out the supply.", "Mount the enclosure level at the plan height.", "Knock out only the holes you need and fit connectors.", "Terminate the feeder on the main breaker.", "Neutrals to the neutral bar, grounds to the ground bar.", "Install branch breakers, land the branch conductors, tighten every screw.", "Fill in the circuit directory and fit the cover."]) +
      sec("Rules you must say out loud", ["Breaker must not exceed the wire's limit: 15 A for 2.0 mm², 20 A for 3.5 mm², 30 A for 5.5 mm² copper.", "One conductor per breaker terminal.", "No bare copper outside the terminal."]) + `<p class="sm">Table 2.40.1.6 standard ratings; ampacity table footnote limits.${V}</p>` },
  { x: 200, y: 312, t: "Wireway (surface raceway)", el: "Core 1 · Install wire ways and cable tray",
    body: `<p>The white channel collects several circuits along the board. Its cover snaps off so conductors can be laid in and inspected.</p>` +
      sec("Steps", ["Mark a level line.", "Cut with a fine-tooth saw; miter or use fittings at corners.", "Fix the base at even spacing.", "Lay conductors in without crossing; do not overfill.", "Snap the cover on and check alignment."]) + `<p class="sm">Wireway fill and splice limits are set in the PEC wireway article.${V}</p>` },
  { x: 262, y: 92, t: "Octagonal box and lampholder", el: "Core 2 · Install lighting fixture; Core 3 · Install lighting fixture/switches",
    body: `<p>Lighting outlets use octagonal boxes. The receptacle-type lampholder screws to the box ears.</p>` +
      sec("Wiring", ["Center contact (brass) ← switched line from the switch.", "Screw shell (silver) ← neutral/L2.", "Leave enough free conductor to make the splice comfortably."]) +
      sec("Assessor checks", ["Box level and flush.", "Polarity correct: shell never live.", "Lampholder tight, no exposed copper."]) },
  { x: 252, y: 232, t: "Straps and supports", el: "Core 1 · Install PVC conduit",
    body: `<p>Each run must be strapped near every box and along its length.</p>` +
      sec("Code minimum (as reported)", ["Secure within 900 mm of each box or termination.", "PVC 15–25 mm: support every 900 mm; 32–50 mm: every 1.5 m; 65–90 mm: every 1.8 m."]) +
      sec("Workmanship trick", ["Put the first strap about 150–300 mm from each box, then space the rest evenly.", "Use the Strap checker in the Roughing-in lab."]) + `<p class="sm">PEC 3.52 support table.${V}</p>` },
  { x: 322, y: 398, t: "Offset bend", el: "Core 1 · Install PVC conduit (bend as job requires)",
    body: `<p>Two equal bends shift the conduit sideways so it enters the box straight, like the run into the switch box in your booth photo.</p>` +
      sec("Numbers to remember", ["Distance between bend marks = offset × multiplier.", "22.5° → 2.613, 30° → 2.000, 45° → 1.414.", "Example: 100 mm offset at 30° → marks 200 mm apart."]) +
      sec("Heat-bending PVC", ["Heat evenly while rotating: no scorch marks.", "Use a bending spring or fill with sand to keep the bore round.", "Hold the shape and cool with a damp rag.", "Both bends the same angle, in the same plane."]) },
  { x: 152, y: 492, t: "Utility boxes, switch and outlet", el: "Core 3 · Select and install wiring devices",
    body: `<p>Rectangular utility boxes take switches and convenience outlets.</p>` +
      sec("Install", ["Box level and plumb at the plan height.", "Switch breaks Line 1. Outlet: line to brass, neutral/L2 to silver, ground to green.", "Loop wire clockwise under screws; no copper showing.", "Fold conductors neatly, mount the device straight, fit the plate."]) +
      sec("Assessor checks", ["Correct device rating and type for the plan.", "Device and plate level.", "Polarity and grounding correct."]) },
  { x: 307, y: 492, t: "Pulling wires and free conductor", el: "Core 1 · Prepare for cable pulling; Perform wiring and cabling layout",
    body: sec("Steps", ["Check the raceway is complete and clear.", "Push the fish tape from box to box.", "Hook the conductors, tape the head smooth.", "One pulls, one feeds; no kinks; respect bending radius.", "Leave at least 150 mm free conductor at every box.", "Label each conductor by circuit."]) +
      `<p>No splices inside conduit: splices only in boxes, wireways or enclosures.</p><p class="sm">Free conductor length per PEC wiring methods.${V}</p>` },
  { x: 60, y: 540, t: "Grounding conductor and ground rod", el: "Core 2 · Install protective devices, lightning protection and grounding",
    body: `<p>Not visible in the photo, but every service needs a grounding electrode system.</p>` +
      sec("Rules (as reported)", ["Rod at least 2.4 m in contact with the soil; iron or steel rod at least 16 mm diameter unless listed.", "One rod at 25 Ω or less is enough; otherwise add a supplemental electrode at least 1.8 m away.", "Copper grounding electrode conductor: 8.0 mm² for copper service conductors up to 30 mm²; 14 mm² for 38–50 mm²; 22 mm² for 60–80 mm².", "Neutral bonded to ground only once, at the service."]) +
      `<p class="sm">PEC 2.50.3.3(A)(5), 2.50.3.4(A)(2),(3) and (G), Table 2.50.3.17. One DPWH spec says 12.5 mm rod.${V}</p>` }
];

/* ---------- Panel anatomy ---------- */
const PANEL_SVG = `
<rect width="300" height="370" fill="var(--board)"/>
<path d="M95,0 V30" stroke="#111" stroke-width="3"/><path d="M101,0 V30" stroke="#dc2626" stroke-width="3"/>
<rect x="45" y="30" width="210" height="290" rx="6" fill="#9aa1a8" stroke="#374151" stroke-width="2"/>
<circle cx="98" cy="30" r="8" fill="#6b7280"/><circle cx="160" cy="30" r="8" fill="#6b7280"/><circle cx="120" cy="320" r="8" fill="#6b7280"/><circle cx="180" cy="320" r="8" fill="#6b7280"/>
<path d="M95,30 C95,45 130,40 135,52" stroke="#111" stroke-width="3" fill="none"/><path d="M101,30 C101,45 160,40 165,52" stroke="#dc2626" stroke-width="3" fill="none"/>
<rect x="115" y="52" width="70" height="44" rx="3" fill="#111"/><rect x="140" y="60" width="20" height="28" rx="2" fill="#e5e7eb"/><text x="150" y="104" text-anchor="middle" font-size="8" fill="#111">MAIN</text>
<rect x="100" y="112" width="46" height="26" rx="2" fill="#1f2937"/><rect x="154" y="112" width="46" height="26" rx="2" fill="#1f2937"/><rect x="100" y="144" width="46" height="26" rx="2" fill="#1f2937"/><rect x="154" y="144" width="46" height="26" rx="2" fill="#1f2937"/><rect x="100" y="176" width="46" height="26" rx="2" fill="#1f2937"/><rect x="154" y="176" width="46" height="26" rx="2" fill="#1f2937"/>
<rect x="116" y="118" width="14" height="14" fill="#cbd5e1"/><rect x="170" y="118" width="14" height="14" fill="#cbd5e1"/><rect x="116" y="150" width="14" height="14" fill="#cbd5e1"/><rect x="170" y="150" width="14" height="14" fill="#cbd5e1"/><rect x="116" y="182" width="14" height="14" fill="#cbd5e1"/><rect x="170" y="182" width="14" height="14" fill="#cbd5e1"/>
<rect x="58" y="110" width="14" height="148" fill="#d1d5db" stroke="#6b7280"/><circle cx="65" cy="125" r="3" fill="#6b7280"/><circle cx="65" cy="150" r="3" fill="#6b7280"/><circle cx="65" cy="175" r="3" fill="#6b7280"/><circle cx="65" cy="200" r="3" fill="#6b7280"/><circle cx="65" cy="225" r="3" fill="#6b7280"/>
<rect x="90" y="262" width="120" height="12" fill="#16a34a"/><circle cx="105" cy="268" r="3" fill="#14532d"/><circle cx="130" cy="268" r="3" fill="#14532d"/><circle cx="155" cy="268" r="3" fill="#14532d"/><circle cx="180" cy="268" r="3" fill="#14532d"/>
<line x1="65" y1="258" x2="92" y2="268" stroke="#16a34a" stroke-width="5"/>
<rect x="222" y="196" width="26" height="50" fill="#fef3c7" stroke="#a16207"/><line x1="226" y1="206" x2="244" y2="206" stroke="#a16207"/><line x1="226" y1="214" x2="244" y2="214" stroke="#a16207"/><line x1="226" y1="222" x2="244" y2="222" stroke="#a16207"/>
<path d="M195,274 V315 C195,340 232,336 240,344" stroke="#16a34a" stroke-width="3" fill="none"/><rect x="237" y="344" width="6" height="26" fill="#b87333"/>`;
const PANEL_SPOTS = [
  { x: 205, y: 50, t: "Main breaker", body: `<p>Disconnects and protects the whole panel. The feeder from the meter's load side lands here.</p>` + sec("Remember", ["It is your lockout point: OFF, lock and tag before work.", "Rating chosen from the computed demand load and the feeder size."]) },
  { x: 226, y: 124, t: "Branch circuit breakers", body: `<p>One per branch circuit: lighting, convenience outlets, appliances.</p>` + sec("Sizing rule", ["Breaker ≥ the load current (125% for continuous loads).", "Breaker ≤ the wire's limit: 15 A (2.0 mm²), 20 A (3.5 mm²), 30 A (5.5 mm²).", "Use standard ratings: 15, 20, 30, 40… A."]) + `<p class="sm">PEC Table 2.40.1.6 and the ampacity table footnote.${V}</p>` },
  { x: 34, y: 185, t: "Neutral (grounded conductor) bar", body: `<p>All neutral/L2 conductors return here. White or gray insulation identifies the grounded conductor.</p><p>If your center uses Line 1 and Line 2 (both live), branch circuits may use 2-pole breakers instead: ask your trainer.</p>` },
  { x: 230, y: 284, t: "Equipment ground bar", body: `<p>Green (or bare) equipment grounding conductors land here: outlet ground screws, metal boxes, appliance frames.</p><p>The ground carries current only during a fault, long enough to trip the breaker.</p>` },
  { x: 36, y: 270, t: "Main bonding jumper", body: `<p>Bonds neutral to ground <b>once</b>, at the service equipment only. Downstream panels keep neutral and ground separate.</p>` },
  { x: 268, y: 336, t: "Grounding electrode conductor and rod", body: sec("Rules (as reported)", ["8.0 mm² copper GEC for copper service conductors up to 30 mm² (14 mm² for 38–50 mm²).", "Rod ≥ 2.4 m × 16 mm (unless listed); ≤ 25 Ω or add a supplemental electrode ≥ 1.8 m away.", "Use a listed clamp; keep the connection accessible."]) + `<p class="sm">PEC 2.50.3.3(A)(5), 2.50.3.4(A)(2),(3), Table 2.50.3.17.${V}</p>` },
  { x: 70, y: 14, t: "Knockouts and connectors", body: `<p>Remove only the knockouts you will use. Each conduit enters with a proper connector or locknut and bushing so the conductors are not cut by sharp edges. Unused openings must be closed.</p>` },
  { x: 272, y: 220, t: "Circuit directory", body: `<p>Label every breaker: “CB1 Lighting”, “CB2 Convenience outlets”. An unlabeled panel is an easy point lost.</p>` }
];

/* ---------- Hazard scene ---------- */
const HAZ_SVG = `
<rect width="360" height="300" fill="var(--board)"/><rect y="226" width="360" height="74" fill="#9c8f7a"/>
<rect x="40" y="60" width="72" height="92" fill="#8d949b" stroke="#374151" stroke-width="2"/>
<polygon points="112,60 146,48 146,164 112,152" fill="#b4bac1" stroke="#374151"/>
<path d="M52,72 C62,100 72,90 80,130" stroke="#dc2626" stroke-width="3" fill="none"/><path d="M60,72 C70,95 90,95 96,138" stroke="#111" stroke-width="3" fill="none"/>
<path d="M88,104 l6,-6 l-2,8 l7,-5" stroke="#facc15" stroke-width="2.5" fill="none"/>
<ellipse cx="80" cy="252" rx="48" ry="11" fill="#60a5fa" opacity=".8"/>
<rect x="245" y="100" width="34" height="42" fill="#ea7a32" stroke="#9a3412"/><path d="M262,142 C262,160 270,165 276,170" stroke="#111" stroke-width="3" fill="none"/>
<line x1="276" y1="170" x2="284" y2="176" stroke="#b45309" stroke-width="3"/><path d="M286,172 l6,-3 l-3,7 l6,-2" stroke="#facc15" stroke-width="2" fill="none"/>
<path d="M160,240 C190,232 196,262 168,268" stroke="#334155" stroke-width="5" fill="none"/><path d="M168,268 l10,6" stroke="#ef4444" stroke-width="6"/>
<rect x="200" y="256" width="40" height="6" rx="2" fill="#f59e0b"/><rect x="238" y="257" width="18" height="4" fill="#9ca3af"/>
<path d="M120,236 C200,232 250,290 300,272 C320,266 340,276 358,286" stroke="#111" stroke-width="4" fill="none"/>
<path d="M294,268 l5,8 l4,-9 l5,9" stroke="#f97316" stroke-width="2" fill="none"/>
<rect x="276" y="186" width="84" height="10" fill="#7c4a1e"/><rect x="282" y="196" width="6" height="30" fill="#7c4a1e"/><rect x="348" y="196" width="6" height="30" fill="#7c4a1e"/>
<rect x="318" y="180" width="18" height="6" fill="#111"/><path d="M336,182 L356,176 L356,184 Z" fill="#d1d5db"/>`;
const HAZ_SPOTS = [
  { x: 85, y: 105, r: 42, t: "Open panel with live parts exposed", why: "Keep the cover on or barricade it. Work on it only when locked out." },
  { x: 80, y: 252, r: 40, t: "Water on the floor near the panel", why: "Wet floor plus electricity: dry it and stand on a dry insulating mat before any work." },
  { x: 205, y: 258, r: 34, t: "Tools left on the floor", why: "Trip hazard. Keep tools on the bench or in the tool box (5S)." },
  { x: 276, y: 166, r: 26, t: "Bare conductor end hanging from a box", why: "Cap or tape every loose end and treat it as live until tested." },
  { x: 302, y: 272, r: 24, t: "Damaged extension cord insulation", why: "Tag it out and replace it. Never tape over a damaged cord and keep using it." },
  { x: 342, y: 180, r: 22, t: "Open knife at the bench edge", why: "Close or sheathe blades and keep them away from edges." }
];

const SCENES = {
  booth: { id: "booth", vb: "0 0 360 600", svg: BOOTH_SVG, spots: BOOTH_SPOTS, title: "Training booth", hint: "Drawn from your booth photos. Tap each numbered part." },
  panel: { id: "panel", vb: "0 0 300 370", svg: PANEL_SVG, spots: PANEL_SPOTS, title: "Panelboard anatomy" },
  hazards: { id: "hazards", vb: "0 0 360 300", svg: HAZ_SVG, spots: HAZ_SPOTS, hint: "Tap every hazard you can see in this workshop booth. There are 6." }
};

/* ---------- Symbols for drawing questions ---------- */
const SYM = {
  s: `<svg viewBox="0 0 80 60"><text x="40" y="40" text-anchor="middle" font-size="28" font-weight="700" fill="currentColor">S</text></svg>`,
  s3: `<svg viewBox="0 0 80 60"><text x="36" y="40" text-anchor="middle" font-size="28" font-weight="700" fill="currentColor">S<tspan font-size="15" dy="7">3</tspan></text></svg>`,
  co: `<svg viewBox="0 0 80 60" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="40" cy="30" r="12"/><line x1="20" y1="25" x2="60" y2="25"/><line x1="20" y1="35" x2="60" y2="35"/></svg>`,
  lo: `<svg viewBox="0 0 80 60" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="40" cy="30" r="15"/></svg>`,
  pb: `<svg viewBox="0 0 80 60" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="14" y="18" width="52" height="24"/><polygon points="14,42 66,18 66,42" fill="currentColor"/></svg>`,
  hr: `<svg viewBox="0 0 80 60" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="8" y1="30" x2="66" y2="30"/><polyline points="58,23 68,30 58,37"/><line x1="24" y1="22" x2="30" y2="38"/><line x1="32" y1="22" x2="38" y2="38"/><line x1="40" y1="22" x2="46" y2="38"/></svg>`,
  gnd: `<svg viewBox="0 0 80 60" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="40" y1="8" x2="40" y2="30"/><line x1="24" y1="30" x2="56" y2="30"/><line x1="30" y1="38" x2="50" y2="38"/><line x1="36" y1="46" x2="44" y2="46"/></svg>`
};

/* ---------- Question banks ---------- */
const Q = {
  ohs: [
    { q: "You switched OFF the breaker. What must you do before touching the conductors?", o: ["Verify dead: test the tester, test the circuit, test the tester again", "Touch the wire quickly with the back of your hand", "Wait 5 minutes", "Ask a classmate if it is off"], a: 0, e: "Never trust the breaker alone. Prove zero voltage with a tester you just proved works." },
    { q: "An energized electrical fire is what class, and what do you use?", o: ["Class C: CO₂ or dry chemical", "Class A: water", "Class B: foam", "Class D: sand only"], a: 0, e: "Never water on live equipment. PASS: Pull, Aim, Squeeze, Sweep." },
    { q: "A classmate is stuck to a live wire. First action?", o: ["Cut the power or push the wire away with a dry non-conductive object", "Pull him away by the arm", "Pour water on him", "Run to look for the trainer first"], a: 0, e: "Touching him makes you a second victim. Remove the source first, then call for help and give first aid if trained." },
    { q: "Which control in the hierarchy is MOST effective?", o: ["Elimination", "PPE", "Warning signs", "Training"], a: 0, e: "Eliminate, substitute, engineering, administrative, then PPE (last line of defense)." },
    { q: "Your screwdriver's insulated handle is cracked. What do you do?", o: ["Tag it out and report it; use a good one", "Wrap it with tape and use it", "Use it only on small circuits", "Hide it in the toolbox"], a: 0, e: "Damaged tools are removed from use and reported (quality and safety)." },
    { q: "Ladder setup rule for a leaning ladder?", o: ["1 m out for every 4 m up, three points of contact", "As steep as possible", "1 m out for every 1 m up", "Stand on the top step"], a: 0, e: "4:1 ratio; face the ladder; keep three points of contact." },
    { q: "Where do cut wire scraps and PVC off-cuts go during work?", o: ["Into the scrap bin as you work", "On the floor, swept at the end", "Into the conduit", "On the panel top"], a: 0, e: "Housekeeping during work prevents trips and cuts and scores in the assessment." },
    { q: "Why remove rings and watches before electrical work?", o: ["Metal conducts and can short or burn you", "They get scratched", "Assessors dislike jewelry", "They affect the meter"], a: 0, e: "Jewelry can bridge live parts or get caught." }
  ],
  people: [
    { q: "The assessor's instruction is unclear. Best response?", o: ["Ask, then repeat the instruction back to confirm", "Guess and start", "Copy the trainee beside you", "Wait until the end"], a: 0, e: "Communicate and confirm instructions: a critical item in the self-assessment guide." },
    { q: "You find a cracked utility box in your materials. What do you do?", o: ["Report it to the supervisor/assessor and ask for a replacement", "Install it anyway", "Glue it", "Throw it away quietly"], a: 0, e: "Identifying and reporting defective materials is a critical item." },
    { q: "Which is the best completion report?", o: ["“Sir, I have finished the task and done my final checks. It is ready for inspection.”", "“Done na.”", "Leave without saying anything", "“I think it works, I didn't test it.”"], a: 0, e: "Notify completion of work: say you finished, you checked, and it is ready." },
    { q: "Midway, you are short of 2 meters of wire. What do you do?", o: ["Inform the supervisor and wait for instructions", "Splice scraps inside the conduit", "Use speaker wire", "Skip that circuit"], a: 0, e: "Unplanned events: seek instructions. Never improvise something unsafe." },
    { q: "Pulling wire as a pair, how do you work as a team?", o: ["One feeds, one pulls, and you call out signals", "Both pull from the same end", "Whoever is faster does it alone", "Pull without talking"], a: 0, e: "Clear roles and signals prevent kinks and injuries." },
    { q: "Correct priority order on the job?", o: ["Safety, then quality, then speed", "Speed, then quality, then safety", "Quality, then speed, then safety", "Speed only"], a: 0, e: "A fast but unsafe job is not competent." },
    { q: "A workplace document you may need to complete during assessment?", o: ["Requisition slip for materials and tools", "Birth certificate", "Bank form", "None"], a: 0, e: "Complete requisition forms based on the list of materials: a self-assessment item." },
    { q: "In a toolbox meeting, you should…", o: ["Listen, contribute, and follow the agreed actions", "Use your phone", "Leave early", "Argue to win"], a: 0, e: "Participate in workplace meetings and discussions." },
    { q: "A good way to keep growing after NC II?", o: ["Keep a skills log and plan further training (e.g., NC III, seminars)", "Stop learning after the certificate", "Only learn from videos", "Avoid feedback"], a: 0, e: "Maintain professional growth and development." }
  ],
  tools: [
    { q: "Best tool to strip 2.0 mm² wire without nicking the copper?", o: ["Wire stripper set to the matching notch", "Lineman's pliers", "Hacksaw", "Teeth"], a: 0 },
    { q: "Tool to cut PVC conduit square?", o: ["PVC cutter or fine-tooth hacksaw", "Electrician's knife", "Side cutter", "Wire stripper"], a: 0 },
    { q: "After cutting PVC, you remove the inside burr with…", o: ["A reamer or knife (deburring)", "Sandpaper on the outside only", "Nothing", "A hammer"], a: 0, e: "Burrs skin the insulation when you pull wires." },
    { q: "Tool to pull conductors through a conduit run?", o: ["Fish tape", "Hacksaw", "Level", "Torpedo"], a: 0 },
    { q: "To form a neat clockwise loop for a terminal screw, use…", o: ["Long-nose pliers", "Hacksaw", "Pipe wrench", "Bender"], a: 0 },
    { q: "To twist a tight pigtail splice, use…", o: ["Lineman's pliers", "Long-nose only", "Stripper", "Screwdriver"], a: 0 },
    { q: "To bend PVC without kinking it…", o: ["Heat evenly and use a bending spring or sand fill", "Bend it cold quickly", "Heat one spot until black", "Cut and tape it"], a: 0 },
    { q: "To check a box is level…", o: ["Spirit or torpedo level", "Your eyes only", "Tape measure", "Multimeter"], a: 0 },
    { q: "To verify a circuit is dead…", o: ["Voltage tester or multimeter on AC V, proved on a live source first", "Ohmmeter on the live wire", "Screwdriver spark test", "Touch test"], a: 0 },
    { q: "Hand tool care at day's end?", o: ["Clean, inspect, oil steel parts lightly, store in the right place", "Leave them on the board", "Wash in water and leave wet", "Lend them out"], a: 0 }
  ],
  measure: [
    { q: "1 inch equals…", o: ["25.4 mm", "2.54 mm", "10 mm", "30.5 mm"], a: 0 },
    { q: "A 3.6 m run using 3 m conduit lengths needs…", o: ["2 lengths", "1 length", "3 lengths", "1.2 lengths"], a: 0, e: "Always round up to whole lengths." },
    { q: "To measure outlet voltage with a DMM, set it to…", o: ["AC volts (V~) on a range above 230 V", "DC volts", "Ohms", "Amps"], a: 0 },
    { q: "Using a clamp meter correctly…", o: ["Clamp around ONE conductor only", "Clamp around the whole cord", "Clamp around line and neutral together", "Touch the probes to the terminals"], a: 0, e: "Line and neutral together cancel to about zero." },
    { q: "An ohmmeter is used only on…", o: ["De-energized circuits", "Live circuits", "Breakers that are ON", "Running motors"], a: 0 },
    { q: "Current of a 1,000 W heater on 230 V?", o: ["4.35 A", "0.23 A", "230 A", "43.5 A"], a: 0, e: "I = P/V = 1000/230 = 4.35 A." },
    { q: "Two 100 Ω resistors in parallel?", o: ["50 Ω", "200 Ω", "100 Ω", "25 Ω"], a: 0 },
    { q: "1.5 kW air conditioner running 8 hours uses…", o: ["12 kWh", "1.5 kWh", "8 kWh", "120 kWh"], a: 0 },
    { q: "0.2 Ω end to end on a wire means…", o: ["Good continuity", "Open circuit", "Short to ground", "Meter broken"], a: 0 },
    { q: "Instrument for insulation resistance?", o: ["Insulation tester (megger)", "Clamp meter", "Lux meter", "Tape measure"], a: 0 },
    { q: "Maintaining your multimeter means…", o: ["Check leads, keep it in its case, replace weak batteries", "Store it in the rain", "Open it to clean inside", "Drop-test it"], a: 0 }
  ],
  drawings: [
    { q: "What does this plan symbol usually mean?", fig: SYM.s, o: ["Single-pole switch", "Service entrance", "Spare circuit", "Speaker"], a: 0, e: "Always check the legend on your plan: symbols vary by designer." },
    { q: "What does this symbol usually mean?", fig: SYM.s3, o: ["Three-way switch", "Three switches", "3 A switch", "Switch at 3 m"], a: 0 },
    { q: "What does this symbol usually mean?", fig: SYM.co, o: ["Duplex convenience outlet", "Ceiling lamp", "Junction box", "Fan"], a: 0 },
    { q: "What does this symbol usually mean?", fig: SYM.lo, o: ["Lighting outlet", "Outlet with ground", "Meter", "Smoke detector"], a: 0 },
    { q: "What does this symbol usually mean?", fig: SYM.pb, o: ["Panelboard", "Window", "Transformer", "Switch"], a: 0 },
    { q: "Home run arrow with 3 tick marks means…", fig: SYM.hr, o: ["Run to the panel with 3 conductors", "3 circuits of lights", "3 meters long", "3-way switch"], a: 0 },
    { q: "What does this symbol mean?", fig: SYM.gnd, o: ["Ground (earth) connection", "Antenna", "Battery", "Fuse"], a: 0 },
    { q: "Scale 1:100. A line 4.5 cm long on the plan is…", o: ["4.5 m", "45 m", "0.45 m", "450 m"], a: 0 },
    { q: "Which drawing shows service, meter, main and panel in one line?", o: ["Riser (one-line) diagram", "Floor plan", "Elevation", "Title block"], a: 0 },
    { q: "Where do you find the project name, sheet number and designer?", o: ["Title block", "Legend", "Schedule of loads", "Riser diagram"], a: 0 }
  ],
  quality: [
    { q: "A utility box with a cracked mounting ear.", o: ["Accept", "Reject and report"], a: 1, keep: true, e: "Identify defective materials and report them to the supervisor." },
    { q: "A PVC bend that is scorched and flattened.", o: ["Accept", "Reject and redo the bend"], a: 1, keep: true, e: "Flattening reduces the bore and makes pulling hard." },
    { q: "Insulation nicked while stripping.", o: ["Accept", "Reject: cut back and strip again"], a: 1, keep: true },
    { q: "Bare copper shows past the tape on a splice.", o: ["Accept", "Reject and re-tape"], a: 1, keep: true },
    { q: "Breaker rating matches the plan and the wire size.", o: ["Accept", "Reject"], a: 0, keep: true },
    { q: "Wire with the size, type and standard mark printed on the insulation.", o: ["Accept", "Reject"], a: 0, keep: true },
    { q: "Utility box mounted visibly out of level.", o: ["Accept", "Reject and adjust"], a: 1, keep: true },
    { q: "Conduit fully seated in the coupling with solvent cement.", o: ["Accept", "Reject"], a: 0, keep: true },
    { q: "Basic preventive maintenance of a cordless drill?", o: ["Clean, check chuck and battery, inspect for damage, store dry", "Oil the motor vents", "Leave it charging overnight on the floor", "None needed"], a: 0 }
  ],
  terminate: [
    { q: "Joining two or more solid wires inside an outlet box: which splice?", o: ["Pigtail (rat-tail) with a connector or tape", "Western Union", "Britannia", "No splice: just hook them"], a: 0 },
    { q: "Straight joint that must hold tension?", o: ["Western Union", "Pigtail", "Fixture joint", "Tap"], a: 0 },
    { q: "Connecting a branch wire to a continuous main wire?", o: ["Tap joint (plain or knotted)", "Pigtail", "Western Union", "Duplex"], a: 0 },
    { q: "Direction to loop a conductor under a screw terminal?", o: ["Clockwise, the same way the screw tightens", "Counter-clockwise", "Straight, no loop", "Any direction"], a: 0 },
    { q: "Before soldering, a splice must be…", o: ["Mechanically and electrically secure", "Already taped", "Hot", "Loose for the solder to enter"], a: 0, e: "Solder is not what holds the joint." },
    { q: "Taping a splice correctly?", o: ["Half-lap, stretched slightly, ending on the insulation", "One loose wrap", "Only on the copper", "Paper tape"], a: 0 },
    { q: "Minimum free conductor left at each box?", o: ["150 mm", "25 mm", "50 mm", "1 m"], a: 0, e: "PEC wiring methods, as reported. Verify in your copy." },
    { q: "How do you test a termination?", o: ["Pull test, visual check, then continuity", "Look only", "Energize and see", "Smell for heat"], a: 0 },
    { q: "Splices are allowed…", o: ["Only in boxes, wireways or enclosures", "Anywhere in the conduit", "Under the plaster", "Inside the lampholder"], a: 0 }
  ],
  oral: [
    { q: "Maximum overcurrent protection for 2.0 mm² copper?", o: ["15 A", "20 A", "30 A", "10 A"], a: 0, e: "15 / 20 / 30 A for 2.0 / 3.5 / 5.5 mm² copper (ampacity table footnote, verify)." },
    { q: "A single-pole switch must interrupt…", o: ["Line 1 (the conductor from the breaker)", "The neutral/L2", "The ground", "Either one"], a: 0 },
    { q: "The lampholder screw shell connects to…", o: ["Neutral/L2", "The switch leg", "Ground", "Line 1 directly"], a: 0, e: "So the shell, which fingers can touch, is never live." },
    { q: "Maximum total bends between pull points?", o: ["360°", "180°", "270°", "450°"], a: 0 },
    { q: "Each single bend per the TESDA performance criteria must not exceed…", o: ["90°", "45°", "120°", "180°"], a: 0 },
    { q: "Ground rod minimum (as reported)?", o: ["2.4 m long, 16 mm diameter", "1.2 m, 10 mm", "3 m, 25 mm", "0.9 m, 12 mm"], a: 0 },
    { q: "One rod measures 40 Ω. What do you do?", o: ["Add a second electrode at least 1.8 m away", "Accept it", "Pour salt and call it done", "Use a longer wire"], a: 0, e: "PEC 2.50.3.4(A)(2) and (3): one rod above 25 Ω needs a supplemental electrode at least 1.8 m away." },
    { q: "Why do we ground metal boxes and outlets?", o: ["To give fault current a low-impedance path so the breaker trips", "To save wire", "To carry normal load current", "To reduce the bill"], a: 0 },
    { q: "How many travelers between two 3-way switches?", o: ["Two", "One", "Three", "None"], a: 0 },
    { q: "Conduit fill limit for more than two conductors?", o: ["40%", "31%", "53%", "60%"], a: 0 },
    { q: "Tests before energizing a new installation?", o: ["Visual, continuity, insulation resistance, polarity, ground continuity", "Energize and look for smoke", "Only voltage", "None"], a: 0 },
    { q: "Circuit breaker vs GFCI/RCD?", o: ["Breaker protects the wire from overload and short; GFCI/RCD protects people from shock", "They are the same", "GFCI protects wires only", "Breaker protects people only"], a: 0 },
    { q: "Why ream PVC after cutting?", o: ["Burrs damage the insulation during pulling", "To make it shiny", "For the cement to dry", "No reason"], a: 0 },
    { q: "Where are neutral and ground bonded?", o: ["Only at the service equipment", "At every outlet", "At every switch", "Nowhere"], a: 0 },
    { q: "What do you do when you finish your task?", o: ["Final check, notify the assessor, clean up, return tools and surplus", "Leave immediately", "Energize without telling anyone", "Start another booth"], a: 0 }
  ]
};

/* ---------- Sequences ---------- */
const SEQ = {
  loto: { intro: "Lockout/tagout before working on a circuit.", steps: ["Notify the people affected", "Identify every energy source", "Switch OFF the main or circuit breaker", "Apply your personal lock and tag", "Release any stored energy", "Verify dead: test the tester, test the circuit, test the tester", "Do the work", "Clear tools and people, remove your lock and tag, restore power"] },
  pvc: { intro: "Install a rigid PVC conduit run between two boxes.", steps: ["Read the plan and mark the route with a level line", "Mount the boxes level and plumb", "Measure and cut the conduit square", "Ream (deburr) the cut ends", "Heat-bend the offsets or elbows needed", "Dry-fit the whole run", "Cement the joints, pushing fittings fully in with a quarter turn", "Connect to the boxes with connectors", "Strap the run near each box and at the required spacing", "Check level, plumb and alignment, then leave a pull wire"] },
  pull: { intro: "Pull conductors into a finished conduit run.", steps: ["Confirm the raceway is complete and clear", "Push the fish tape through from box to box", "Strip and hook the conductors onto the fish tape", "Tape the pulling head smooth", "One person pulls while one feeds without kinks", "Leave at least 150 mm of free conductor at each box", "Label each conductor by circuit", "Inspect the insulation for damage"] },
  panel: { intro: "Install a panelboard.", steps: ["Lock out the supply", "Mark the mounting height and level line", "Remove only the knockouts needed and fit connectors", "Mount the enclosure plumb and secure", "Bring the feeder in through its connector", "Terminate the feeder on the main breaker", "Land neutrals on the neutral bar and grounds on the ground bar", "Install branch breakers and terminate branch conductors", "Tighten every terminal and dress the wires neatly", "Fill in the circuit directory and fit the cover"] },
  device: { intro: "Terminate and install a switch or outlet.", steps: ["Confirm the circuit is OFF and verified dead", "Identify line, switched, neutral and ground conductors", "Strip to the length shown on the device strip gauge", "Form a clockwise loop", "Land each conductor on the correct terminal and tighten", "Check: no copper showing, no loose strands", "Fold the conductors neatly into the box", "Mount the device level and fit the cover plate"] },
  tests: { intro: "Testing before you energize (what the assessor wants to see).", steps: ["Visual inspection of every connection and cover", "Continuity test of each circuit with breakers OFF", "Insulation resistance test line-to-ground and line-to-neutral", "Polarity check: switch on Line 1, shell on neutral/L2", "Ground continuity to every outlet and metal box", "Report to the assessor and request permission to energize", "Energize one circuit at a time and function-test every switch and outlet"] },
  notify: { intro: "Notify completion of work.", steps: ["Do the final check against the plan and instructions", "Notify the assessor that the work is complete and ready for inspection", "Clean and check your tools", "Return tools and surplus materials to storage", "Clean the work area and dispose of scraps safely"] },
  ground: { intro: "Install a grounding electrode.", steps: ["Locate the rod position near the service", "Drive the rod until its top is at or below grade", "Attach the grounding electrode conductor with a listed clamp", "Measure the electrode resistance", "If above 25 Ω, drive a second rod at least 1.8 m away and bond it", "Run the conductor to the ground bar and tighten", "Record the test result"] }
};

/* ---------- Pick sets ---------- */
const PICK = {
  ppe: { prompt: "Pick ALL the PPE you should wear for the EIM practical, and nothing else.", items: [
    { t: "Safety helmet / hard hat", ok: true }, { t: "Safety glasses", ok: true }, { t: "Insulated (rated) gloves", ok: true }, { t: "Safety shoes", ok: true },
    { t: "Long-sleeve cotton work clothes", ok: true }, { t: "Ring and wristwatch", ok: false, why: "metal conducts" }, { t: "Slippers / sandals", ok: false, why: "no protection" },
    { t: "Loose necktie or lanyard", ok: false, why: "can get caught" }, { t: "Earphones playing music", ok: false, why: "you must hear instructions" }] },
  tools: { prompt: "Pick the tools you need to rough-in PVC and terminate devices in the booth.", items: [
    { t: "PVC cutter or hacksaw", ok: true }, { t: "Heat gun or blowtorch", ok: true }, { t: "Bending spring", ok: true }, { t: "Tape measure", ok: true }, { t: "Spirit level", ok: true },
    { t: "Lineman's pliers", ok: true }, { t: "Long-nose pliers", ok: true }, { t: "Wire stripper", ok: true }, { t: "Screwdrivers (flat and Phillips)", ok: true }, { t: "Multimeter / tester", ok: true },
    { t: "Pipe wrench", ok: false, why: "for threaded metal pipe" }, { t: "RJ45 crimper", ok: false, why: "for LAN cable" }, { t: "Chainsaw", ok: false, why: "not an electrical tool" }] }
};
