/* Day 1–26 training notes (merged from the Interactive Study Notes), plus calculators, flashcards, quiz,
   PEC quick reference and the achievement chart. Pages: #days, #day1..#day26, #calc, #cards, #quiz, #pec */

/* Tags on code values: p = matched to a scan of PEC 2017 Part 1; v = study-note value, verify */
const CHK = { p: "matched to PEC 2017 scan", v: "verify in PEC" };

const DATES = ["Dec 8", "Dec 9", "Dec 10", "Dec 11", "Dec 12", "Dec 14", "Dec 15", "Dec 16", "Dec 17", "Dec 18", "Dec 19", "Dec 21", "Dec 22", "Dec 23", "Dec 28", "Dec 29", "Dec 30", "Jan 4", "Jan 5", "Jan 6", "Jan 7", "Jan 8", "Jan 9", "Jan 11", "Jan 12", "TBA after Jan 12"];

/* Each day: t title, s summary, k key points, p code cards [label, text, p|v], c checklist,
   go practice links {h: route, s: "subTabKey:index", t: label}, q quick-check questions */
const DAYS = [
  { t: "Training induction program", s: "Orientation to the qualification, assessment and center rules.",
    k: ["EIM NC II = 196 nominal hours: basic 18, common 24, core 154.", "Core units: (1) roughing-in, wiring and cabling for single-phase systems; (2) protective devices, lightning protection and grounding; (3) wiring devices, fixtures, switches and outlets.", "Assessment is competency-based: competent or not yet competent."],
    p: [["PEC 1.0.1.1(A) Purpose", "The Code is for the practical safeguarding of persons and property from hazards arising from the use of electricity. It is a safety standard, not a design manual.", "p"]],
    c: ["Bring ID, notebook, pen, PPE", "Ask the trainer: tool list, assessment fee and documents", "Ask which PEC edition the center uses"],
    go: [{ h: "people" }, { h: "basic", t: "Basic competencies and achievement chart" }],
    q: [{ q: "Nominal hours of EIM NC II?", o: ["196 h: 18 basic, 24 common, 154 core", "120 h", "240 h", "154 h"], a: 0, e: "Core takes most of the time." },
      { q: "What result does each unit get in the assessment?", o: ["Competent or not yet competent", "A grade from 1 to 5", "Pass at 75 %", "A percent score"], a: 0, e: "Competency-based assessment." },
      { q: "The PEC exists for…", o: ["The practical safeguarding of persons and property", "Designing the cheapest installation", "Setting electricity rates", "Licensing contractors"], a: 0, e: "PEC 1.0.1.1(A)." }] },
  { t: "Electron theory, Ohm's law, power and energy", s: "Voltage, current, resistance, power, kWh.",
    k: ["V = IR", "P = VI = I²R = V²/R", "kWh = kW × hours", "R = ρL/A, ρ(Cu) ≈ 1.72 × 10⁻⁸ Ω·m = 0.0172 Ω·mm²/m", "Conductors pass current easily (copper, aluminum); insulators do not (PVC, rubber)."],
    p: [], c: ["Use the Ohm's law calculator", "Work 3 practice problems by hand"],
    go: [{ h: "calc", s: "calc:0", t: "Ohm's law and power calculator" }, { h: "measure" }],
    q: [{ q: "230 V across 11.5 Ω. Current?", o: ["20 A", "10 A", "26.5 A", "2 A"], a: 0, e: "I = V/R = 230/11.5 = 20 A." },
      { q: "Power of 5 A through 8 Ω?", o: ["200 W", "40 W", "64 W", "1.6 W"], a: 0, e: "P = I²R = 25 × 8 = 200 W." },
      { q: "Energy of a 3 kW heater running 2 h?", o: ["6 kWh", "1.5 kWh", "5 kWh", "6 kW"], a: 0, e: "kWh = kW × h = 3 × 2 = 6 kWh." }] },
  { t: "Safety; hand and power tools", s: "Hazards, lockout/tagout, PPE, tool use.",
    k: ["Hierarchy of controls: eliminate, substitute, engineer, administrative, PPE.", "Lockout/tagout: plan, inform, shut down, isolate, lock and tag, release stored energy, verify dead (test the tester, test the circuit, test the tester), then work.", "Energized electrical fire = Class C: CO₂ or dry chemical, never water.", "Shock rescue: cut the power first; do not touch a victim in contact."],
    p: [], c: ["Memorize the 8 LOTO steps", "List PPE for electrical work", "Know PASS: Pull, Aim, Squeeze, Sweep"],
    go: [{ h: "hazards" }, { h: "loto" }, { h: "ppe" }, { h: "ohs" }],
    q: [{ q: "Extinguisher for energized electrical equipment?", o: ["CO₂ or dry chemical", "Water", "Foam", "Wet sack"], a: 0, e: "Class C fire." },
      { q: "How do you verify a circuit is dead?", o: ["Test the tester, test the circuit, test the tester again", "Touch the wire quickly", "Look at the breaker handle", "Ask a classmate"], a: 0, e: "Live-dead-live check." },
      { q: "Someone is being shocked. First action?", o: ["Cut the power before touching the victim", "Pull the victim by the arm", "Pour water on the victim", "Wait for the trainer"], a: 0, e: "Never become a second victim." }] },
  { t: "5S; tools workshop", s: "Housekeeping system and tool handling.",
    k: ["Sort (Seiri), Set in order (Seiton), Shine (Seiso), Standardize (Seiketsu), Sustain (Shitsuke).", "Inspect a tool before use, cut away from the body, unplug before changing bits, report damaged tools."],
    p: [], c: ["For each tool: use, hazard, defect check, maintenance step"],
    go: [{ h: "tools" }, { h: "quality" }],
    q: [{ q: "Which 5S step is 'a place for everything, everything in its place'?", o: ["Set in order (Seiton)", "Sort (Seiri)", "Shine (Seiso)", "Sustain (Shitsuke)"], a: 0, e: "Seiton." },
      { q: "A screwdriver's insulated handle is cracked. What do you do?", o: ["Tag it defective and report it", "Wrap it in tape and use it", "Use it on low voltage only", "Put it back in the box"], a: 0, e: "Report and remove from service." }] },
  { t: "Tool care; skinning conductors", s: "Maintain tools; strip insulation without nicking copper.",
    k: ["Strip methods: wire stripper, pencil (taper) cut, ring cut.", "A nicked conductor can break or overheat: cut back and redo.", "Small copper sizes: 2.0, 3.5, 5.5, 8.0 mm² (about 14, 12, 10, 8 AWG)."],
    p: [["PEC 2.10.2.2(A)(4) Minimum branch wire", "Branch-circuit conductors not smaller than 2.0 mm² copper.", "p"]],
    c: ["Strip 10 samples with no nicks"],
    go: [{ h: "terminate" }, { h: "tools" }],
    q: [{ q: "You nicked the copper while stripping. What now?", o: ["Cut back and strip again", "Solder over the nick", "Tape over it", "Use it anyway"], a: 0, e: "A nick reduces the area and can break or overheat." },
      { q: "2.0 mm² copper is about which AWG?", o: ["14 AWG", "12 AWG", "10 AWG", "16 AWG"], a: 0, e: "2.0 ≈ 14, 3.5 ≈ 12, 5.5 ≈ 10, 8.0 ≈ 8." }] },
  { t: "Series and parallel circuits", s: "Total resistance, current and voltage in both.",
    k: ["Series: R = R1 + R2 + …, same current, voltages add.", "Parallel: 1/R = 1/R1 + 1/R2 + …, same voltage, currents add.", "Building loads are in parallel; switches and breakers are in series with their loads."],
    p: [], c: ["Use the series/parallel calculator", "Example: 10, 20, 30 Ω on 120 V → series 60 Ω, 2 A; parallel 5.45 Ω, 22 A"],
    go: [{ h: "calc", s: "calc:1", t: "Series and parallel calculator" }],
    q: [{ q: "15 Ω in parallel with 10 Ω?", o: ["6 Ω", "25 Ω", "12.5 Ω", "5 Ω"], a: 0, e: "R1R2/(R1 + R2) = 150/25 = 6 Ω." },
      { q: "10, 20 and 30 Ω in series on 120 V. Current?", o: ["2 A", "6 A", "22 A", "0.5 A"], a: 0, e: "R = 60 Ω; I = 120/60 = 2 A." },
      { q: "House loads are connected in…", o: ["Parallel, so each gets full voltage", "Series", "Series-parallel", "Delta"], a: 0, e: "Each load sees the supply voltage." }] },
  { t: "Splices, taps and joints", s: "Pigtail, Western Union, duplex, Britannia, taps.",
    k: ["A splice joins ends; a tap joins a branch to a running wire.", "Joints must be mechanically and electrically secure before soldering.", "Cover with insulation equal to the conductor's. Splice in boxes, never inside conduit."],
    p: [["PEC 1.10.1.14(B) Splices", "Splices made mechanically and electrically secure before soldering, and covered with insulation equivalent to that of the conductors.", "p"]],
    c: ["Make a pigtail and a Western Union splice", "Pull-test each joint"],
    go: [{ h: "terminate", s: "term:0", t: "Splices and terminations quiz" }],
    q: [{ q: "Where may a splice be made?", o: ["Inside a box or enclosure", "Inside the conduit", "Anywhere if taped", "Inside the wall without a box"], a: 0, e: "No splices inside raceways." },
      { q: "Before soldering, a splice must be…", o: ["Mechanically and electrically secure", "Taped", "Heated red hot", "Coated with acid flux"], a: 0, e: "PEC 1.10.1.14(B)." },
      { q: "Splice vs tap?", o: ["A splice joins ends; a tap joins a branch to a running wire", "They are the same", "A tap joins ends", "A splice is only for aluminum"], a: 0 }] },
  { t: "Soldering and insulating", s: "Solder technique and taping.",
    k: ["Heat the joint, feed solder to the joint, hold still. Use rosin flux, never acid flux.", "Bright smooth joint = good; dull lumpy = cold joint.", "Tape: overlap about half, stretch slightly, end on insulation, no bare copper showing."],
    p: [], c: ["Solder 3 joints and inspect", "Tape 3 joints"],
    go: [{ h: "terminate", s: "term:1", t: "Device termination order" }, { h: "quality" }],
    q: [{ q: "Which flux for electrical joints?", o: ["Rosin flux", "Acid flux", "Any flux", "Grease"], a: 0, e: "Acid flux corrodes copper." },
      { q: "A dull, lumpy solder joint is…", o: ["A cold joint: reheat and redo", "A good joint", "Stronger than a bright one", "Normal for copper"], a: 0 }] },
  { t: "How to draw a complete electrical plan", s: "Sheets and symbols.",
    k: ["Plan set: title block, legend, lighting layout, power layout, riser diagram, schedule of loads, load computation, notes.", "Order: scaled floor plan, lamps, switches, outlets, circuits, home runs, legend, riser, schedule, notes, title block.", "Plan notes usually state that work follows the latest PEC Part 1, the local building official and the electric utility."],
    p: [], c: ["Draw a legend of every symbol you use"],
    go: [{ h: "drawings" }],
    q: [{ q: "Which sheet shows the service, panel and feeders in one-line form?", o: ["Riser (single-line) diagram", "Lighting layout", "Title block", "Legend"], a: 0 },
      { q: "Where do you list every symbol used?", o: ["Legend", "Title block", "Schedule of loads", "Notes"], a: 0 }] },
  { t: "Floor plan and load computation", s: "Area load, small-appliance and laundry circuits, demand factor.",
    k: ["Area × unit load → add small-appliance, laundry, fixed loads → connected → demand → current → breaker and wire.", "Voltage drop Vd = 2Iρ L/A."],
    p: [["PEC Table 2.20.2.3", "Dwelling general lighting 24 VA/m².", "p"],
      ["PEC 2.10.1.11(C)(1),(2) and 2.20.3.13", "One or more 20 A small-appliance circuits and at least one 20 A laundry circuit, each counted at 1,500 VA. The examples here use two small-appliance circuits.", "p"],
      ["PEC Table 2.20.3.3", "Dwelling demand: first 3,000 VA at 100 %, 3,001 to 120,000 VA at 35 %, the rest at 25 %.", "p"]],
    c: ["Use the dwelling load calculator for a 60 m² house (5,940 VA connected, 4,029 VA demand, 17.5 A at 230 V)"],
    go: [{ h: "calc", s: "calc:3", t: "Dwelling load calculator" }, { h: "calc", s: "calc:2", t: "Breaker for a load" }],
    q: [{ q: "General lighting load of a 40 m² dwelling at 24 VA/m²?", o: ["960 VA", "480 VA", "1,440 VA", "2,400 VA"], a: 0, e: "40 × 24 = 960 VA (Table 2.20.2.3)." },
      { q: "Demand load for 8,000 VA of dwelling lighting and appliance load?", o: ["4,750 VA", "8,000 VA", "2,800 VA", "3,000 VA"], a: 0, e: "3,000 + 0.35 × 5,000 = 4,750 VA (Table 2.20.3.3)." },
      { q: "Each small-appliance or laundry circuit is counted at…", o: ["1,500 VA", "180 VA", "1,000 VA", "3,000 VA"], a: 0, e: "2.20.3.13(A),(B)." }] },
  { t: "Schedule of loads; table connections", s: "Circuit schedule and switch wiring.",
    k: ["Breakers must be standard ratings and must not exceed the wire limit: 15, 20, 30 A for 2.0, 3.5, 5.5 mm² copper.", "Continuous loads (3 h or more): breaker and wire at least 125 % of the load current.", "The switch breaks Line 1, never the neutral.", "Three-way: line to common of A, two travelers, common of B to the lamp."],
    p: [["PEC Table 2.40.1.6(A)", "Standard breaker ratings: 15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80, 90, 100 A and up.", "p"],
      ["PEC 2.40.1.4(D)", "Max overcurrent device for copper: 15 A on 2.0 mm², 20 A on 3.5 mm², 30 A on 5.5 mm².", "p"]],
    c: ["Draw S1, S2, S3W wiring from memory"],
    go: [{ h: "panel", s: "panel:1", t: "Breaker sizing lab" }, { h: "calc", s: "calc:2", t: "Breaker for a load" }, { h: "wiring" }],
    q: [{ q: "Max breaker for 2.0 mm² copper?", o: ["15 A", "10 A", "20 A", "30 A"], a: 0, e: "PEC 2.40.1.4(D)." },
      { q: "Wires between two three-way switches?", o: ["Two travelers", "One traveler", "Three travelers", "None"], a: 0 },
      { q: "A 4 kW water heater (continuous) at 230 V needs a breaker of at least…", o: ["25 A", "20 A", "15 A", "17 A"], a: 0, e: "I = 4,000/230 = 17.39 A; × 1.25 = 21.74 A; next standard size 25 A." }] },
  { t: "Evaluating the electrical plan", s: "Checklist review of a plan.",
    k: ["Check: title block, legend, circuit numbers, required circuits, breaker vs wire, schedule vs layout, grounding, main disconnect, conduit fill, notes."],
    p: [["Conduit fill (Chapter 10 table)", "Max fill: 1 conductor 53 %, 2 conductors 31 %, more than 2 conductors 40 %.", "v"]],
    c: ["Review a classmate's plan with the checklist"],
    go: [{ h: "drawings" }, { h: "quality" }],
    q: [{ q: "A plan shows a 30 A breaker on 3.5 mm² copper for receptacles. Verdict?", o: ["Reject: 3.5 mm² allows at most 20 A", "Accept", "Accept if the run is short", "Accept if the wire is THHN"], a: 0, e: "PEC 2.40.1.4(D)." },
      { q: "Conduit fill limit for more than 2 conductors?", o: ["40 %", "31 %", "53 %", "60 %"], a: 0, e: "Study-note value: verify in your PEC." }] },
  { t: "Estimating materials", s: "Quantity takeoff with waste.",
    k: ["Count items; measure runs plus drops; add fittings; add waste (10 % assumed); round up.", "Example: 24 m run, 3 conductors, 6 boxes: 24 × 3 + 6 × 3 × 0.3 = 77.4 m; +10 % = 85.1 m wire; conduit 9 pieces of 3 m."],
    p: [["PEC 3.0.1.14 Free conductor", "At least 150 mm of free conductor at each outlet, junction and switch point.", "p"]],
    c: ["Prepare a bill of materials for a 2-room plan"],
    go: [{ h: "calc", s: "calc:7", t: "Materials with waste" }],
    q: [{ q: "3 m conduit pieces for 36 m plus 10 % waste?", o: ["14", "12", "13", "15"], a: 0, e: "36 × 1.1 / 3 = 13.2, round up to 14." },
      { q: "Free conductor to leave at each box?", o: ["At least 150 mm", "50 mm", "100 mm", "Exactly 300 mm"], a: 0, e: "PEC 3.0.1.14." }] },
  { t: "Estimating labor", s: "Man-hours, daily wage, per-point.",
    k: ["Man-hours = quantity × hours per unit; days = man-hours ÷ (crew × hours per day).", "Example (assumed): 20 outlets × 1.5 = 30 man-hours; crew of 2 × 8 h = 16 per day; about 2 days.", "Ask your trainer for real local rates."],
    p: [], c: ["Compute labor for your own plan"],
    go: [{ h: "calc", s: "calc:7", t: "Materials with waste" }],
    q: [{ q: "20 outlets × 1.5 man-hours, crew of 2 working 8 h a day. Days?", o: ["About 2", "1", "4", "15"], a: 0, e: "30 ÷ (2 × 8) = 1.9, so 2 days." },
      { q: "Where do you get real labor rates?", o: ["Your trainer or local contractors", "The PEC", "Any guess", "The kWh meter"], a: 0 }] },
  { t: "Bending techniques", s: "PVC and metal conduit bends and offsets.",
    k: ["PVC: heat evenly while rotating, bend, hold until set. Reject kinks and scorching.", "Offset spacing multipliers: 22.5° → 2.613, 30° → 2.000, 45° → 1.414.", "Metal conduit: stub-up, offset, back-to-back, three-point saddle."],
    p: [["PEC 3.52.2.17 Bends in one run (PVC)", "Not more than the equivalent of four quarter bends (360° total) between pull points.", "p"],
      ["PEC 3.52.2.21 and Table 3.52.2.21 (PVC)", "Fasten within 900 mm of each box. Supports at most every 900 mm for metric 16–27, 1,500 mm for 35–53, 1,800 mm for 63–78.", "p"]],
    c: ["Use the offset bender and the offset calculator", "Bend 3 PVC offsets"],
    go: [{ h: "rough", s: "rough:0", t: "Offset bender" }, { h: "rough", s: "rough:1", t: "Bend counter" }, { h: "rough", s: "rough:2", t: "Strap checker" }, { h: "calc", s: "calc:5", t: "Offset calculator" }],
    q: [{ q: "Offset 150 mm at 45°. Distance between bends?", o: ["212.1 mm", "150 mm", "300 mm", "391.9 mm"], a: 0, e: "150 × 1.414 = 212.1 mm." },
      { q: "Maximum bends between pull points?", o: ["360° total", "90°", "180°", "270°"], a: 0, e: "PEC 3.52.2.17 for PVC." },
      { q: "PVC conduit must be fastened within … of each box.", o: ["900 mm", "300 mm", "1,500 mm", "2,400 mm"], a: 0, e: "PEC 3.52.2.21(A)." }] },
  { t: "Meters and metering", s: "Voltmeter, ammeter, clamp, ohmmeter, wattmeter, kWh meter.",
    k: ["Voltmeter in parallel, ammeter in series, clamp around one conductor, ohmmeter only on dead circuits.", "kWh meter power: P(kW) = rev × 3600 / (K × t seconds).", "Never measure voltage with the leads in the current jack."],
    p: [], c: ["Practice DMM range selection", "Solve 3 meter-constant problems"],
    go: [{ h: "measure" }, { h: "calc", s: "calc:6", t: "kWh meter calculator" }],
    q: [{ q: "A 600 rev/kWh meter turns 12 times in 72 s. Load?", o: ["1.0 kW", "0.5 kW", "2.0 kW", "0.1 kW"], a: 0, e: "P = 12 × 3600 / (600 × 72) = 1.0 kW." },
      { q: "An ammeter is connected…", o: ["In series", "In parallel", "Across the source", "Only on dead circuits"], a: 0 },
      { q: "When may you use the ohmmeter?", o: ["Only on a de-energized circuit", "On live circuits", "Any time", "Only above 230 V"], a: 0 }] },
  { t: "Special meters", s: "Insulation tester, earth tester, others.",
    k: ["Megger: de-energize, isolate electronics, test, discharge.", "Earth tester: three-point (fall-of-potential) method.", "New-circuit test order: visual, continuity, insulation, polarity, ground continuity, energize."],
    p: [], c: ["Know the new-circuit test order"],
    go: [{ h: "panel", s: "panel:5", t: "Tests before energizing" }, { h: "panel", s: "panel:2", t: "Ground rod lab" }],
    q: [{ q: "Order of tests on a new circuit?", o: ["Visual, continuity, insulation, polarity, ground continuity, then energize", "Energize first, then test", "Insulation, energize, visual", "Polarity only"], a: 0 },
      { q: "After an insulation resistance test you must…", o: ["Discharge the circuit", "Leave the tester connected", "Energize at once", "Cut the conductors"], a: 0 }] },
  { t: "Roughing-in, part 1", s: "Boxes, layout, supports.",
    k: ["Mark a reference line; boxes level, plumb, flush.", "Octagonal boxes for ceiling lamps; square or 2-gang for devices.", "Typical heights are design practice: switches 1.2–1.4 m, outlets about 0.3 m."],
    p: [], c: ["Lay out and fix 4 boxes level and plumb"],
    go: [{ h: "booth" }, { h: "rough", s: "rough:3", t: "PVC run steps" }],
    q: [{ q: "Which box for a ceiling lamp?", o: ["Octagonal box", "No box", "Square 2-gang only", "Panelboard"], a: 0 },
      { q: "First step when laying out boxes?", o: ["Mark a level reference line", "Drill every hole", "Pull the wire", "Mount the panel cover"], a: 0 }] },
  { t: "Roughing-in and grounding", s: "System grounding, equipment grounding, electrodes.",
    k: ["Where a grounded conductor (neutral) is delivered, bond it to ground once, at the service, with the main bonding jumper.", "Rod: at least 2.4 m in contact with the soil, top flush with or below grade unless protected; use a listed clamp; test and record.", "Lightning protection: air terminals, down conductors, grounding."],
    p: [["PEC 2.50.3.3(A)(5)", "Rod electrode at least 2.4 m long; iron or steel rod at least 16 mm diameter unless listed.", "p"],
      ["PEC 2.50.3.4(A)(2),(3)", "A single rod of 25 Ω or less needs no supplemental electrode; otherwise add one, at least 1.8 m away.", "p"],
      ["PEC Table 2.50.3.17", "Copper GEC: 8.0 mm² for copper service conductors up to 30 mm²; 14 mm² for 38–50 mm²; 22 mm² for 60–80 mm².", "p"],
      ["PEC 2.0.1.6(A)", "Grounded conductor: white or gray insulation, or three continuous white or gray stripes.", "p"]],
    c: ["Memorize 2.4 m × 16 mm and 25 Ω", "Note: one DPWH spec says rod not less than 12.5 mm; ask your trainer which spec applies"],
    go: [{ h: "panel", s: "panel:2", t: "Ground rod lab" }, { h: "panel", s: "panel:4", t: "Grounding steps" }, { h: "panel", s: "panel:0", t: "Panel anatomy" }],
    q: [{ q: "One rod measures 40 Ω. What do you do?", o: ["Add a supplemental electrode at least 1.8 m away", "Accept it", "Pour salt and accept it", "Use a longer GEC"], a: 0, e: "PEC 2.50.3.4(A)(2),(3)." },
      { q: "Copper service conductors are 22 mm². Copper GEC?", o: ["8.0 mm²", "3.5 mm²", "14 mm²", "22 mm²"], a: 0, e: "Table 2.50.3.17: service conductors up to 30 mm² → 8.0 mm²." },
      { q: "Minimum rod length?", o: ["2.4 m", "1.2 m", "1.8 m", "3.0 m"], a: 0, e: "PEC 2.50.3.3(A)(5)." }] },
  { t: "Roughing-in part 2: conduit", s: "PVC conduit installation.",
    k: ["Cut square, ream, dry-fit, cement, support, add expansion fittings on long runs, keep bends ≤ 360°, leave a draw wire.", "PVC is light and cheap but weak against impact and needs a separate equipment grounding conductor."],
    p: [["PEC 3.52.2.19 and 3.52.2.51 (PVC)", "Trim every cut end inside and outside. Where equipment grounding is required, run a separate EGC in the conduit.", "p"]],
    c: ["Install a 3 m PVC run with 2 bends"],
    go: [{ h: "rough", s: "rough:3", t: "PVC run steps" }, { h: "rough", s: "rough:2", t: "Strap checker" }],
    q: [{ q: "Why does a PVC run need a separate EGC?", o: ["PVC does not conduct", "Only outdoors", "It is optional", "PVC is a conductor"], a: 0, e: "PEC 3.52.2.51." },
      { q: "What do you do to every cut end of PVC?", o: ["Trim it inside and outside", "Paint it", "Heat it", "Nothing"], a: 0, e: "PEC 3.52.2.19." }] },
  { t: "Roughing-in and troubleshooting", s: "Method and fault table.",
    k: ["Ask, observe, isolate, verify dead, test by halves, repair, retest, record.", "Open = no continuity; short = near 0 Ω line to neutral; ground fault = low insulation to ground; overload = trips after a while."],
    p: [], c: ["Find 3 planted faults"],
    go: [{ h: "wiring", t: "Wiring lab: find and fix faults" }],
    q: [{ q: "The breaker trips the instant it is switched on. Most likely?", o: ["Short circuit", "Open circuit", "Loose lamp", "Slow overload"], a: 0 },
      { q: "The lamp does not light and there is no continuity through the switch. Fault?", o: ["Open circuit", "Short circuit", "Ground fault", "Overvoltage"], a: 0 }] },
  { t: "Wiring installation", s: "Pulling wire, devices, panel.",
    k: ["Fish tape, tapered head, one pulls, one feeds. No splices in conduit.", "Outlet: line to brass, neutral (N/L2) to silver, ground to green.", "The breaker protects the wire; the GFCI protects people.", "Before energizing: visual, continuity, polarity, insulation, grounding, permission."],
    p: [["PEC 3.0.1.14 Free conductor", "At least 150 mm at each box.", "p"], ["PEC 2.10.1.8(A)", "GFCI protection for dwelling bathroom, kitchen-counter, laundry and outdoor receptacles, among others.", "p"]],
    c: ["Wire a 2-outlet, 1-switch circuit"],
    go: [{ h: "wiring" }, { h: "rough", s: "rough:4", t: "Wire pulling steps" }, { h: "terminate" }],
    q: [{ q: "On a receptacle, the line conductor goes to…", o: ["The brass screw", "The silver screw", "The green screw", "Any screw"], a: 0 },
      { q: "Which device protects people from shock by ground fault?", o: ["GFCI", "Standard breaker", "Fuse", "Surge arrester"], a: 0 },
      { q: "Where may conductors be spliced?", o: ["Only in boxes or enclosures", "At conduit couplings", "Anywhere if taped", "Every 3 m"], a: 0 }] },
  { t: "Roughing-in practice and mock test", s: "Timed task.",
    k: ["Plan 10, tools and PPE 10, layout 20, boxes and conduit 60, wiring 50, terminations and tests 20, cleanup 10 minutes (3 h example)."],
    p: [], c: ["Complete a timed mock task"],
    go: [{ h: "mock" }, { h: "oral" }],
    q: [{ q: "Installation finished. Before energizing you…", o: ["Test, then ask the assessor's permission", "Energize to see if it works", "Leave the booth", "Only clean up"], a: 0 },
      { q: "End-of-task housekeeping includes…", o: ["Returning tools and disposing of scraps safely", "Leaving scraps for the next trainee", "Only sweeping", "Nothing"], a: 0 }] },
  { t: "Institutional evaluation, part 1", s: "Written, oral, practical.",
    k: ["Safety first, follow the plan, test before energizing, state the standard when answering."],
    p: [], c: ["Take the full quiz", "Review every yellow verify item"],
    go: [{ h: "quiz" }, { h: "oral" }, { h: "mock" }],
    q: [{ q: "A good oral answer gives…", o: ["The step, the reason and the standard", "Yes or no only", "A fast guess", "Nothing until asked twice"], a: 0 },
      { q: "Which conductor must a switch interrupt?", o: ["Line (ungrounded)", "Neutral", "Ground", "Any"], a: 0 }] },
  { t: "Institutional evaluation, part 2", s: "Continue evaluation and review.",
    k: ["Repeat weak areas. Redo the mock practical."], p: [], c: ["Review missed quiz questions"],
    go: [{ h: "quiz" }, { h: "cards" }, { h: "mock" }],
    q: [{ q: "Voltage drop: 15 A, 3.5 mm², 20 m one way, 230 V. About…", o: ["1.3 %", "0.3 %", "3 %", "6 %"], a: 0, e: "Vd = 2 × 15 × 0.0172 × 20 / 3.5 = 2.95 V = 1.28 %." },
      { q: "A single rod electrode is accepted alone at or below…", o: ["25 Ω", "5 Ω", "10 Ω", "50 Ω"], a: 0, e: "PEC 2.50.3.4(A)(2)." }] },
  { t: "FDAS and CCTV installation", s: "Fire detection and surveillance basics.",
    k: ["FDAS: panel, detectors, pull stations, horns/strobes, battery, end-of-line resistor. Conventional = zones; addressable = per device.", "CCTV: analog (coax, DVR, 12 V dc) vs IP (Cat5e/6, NVR, PoE); Ethernet run limit 100 m.", "Follow the approved plan, RA 9514 and the manufacturer's manual."],
    p: [], c: ["Draw an FDAS zone diagram"],
    go: [{ h: "oral" }],
    q: [{ q: "Maximum Ethernet cable run for an IP camera?", o: ["100 m", "30 m", "300 m", "1 km"], a: 0 },
      { q: "The end-of-line resistor in a conventional FDAS zone…", o: ["Lets the panel supervise the zone wiring", "Limits horn volume", "Grounds the panel", "Charges the battery"], a: 0 },
      { q: "PoE lets an IP camera…", o: ["Get power through the network cable", "Record without an NVR", "Run without power", "Use coax"], a: 0 }] }
];

/* Review quiz (all days) */
const QUIZ = [
  ["230 V across 11.5 Ω. Current?", ["10 A", "20 A", "26.5 A", "2 A"], 1, "I = V/R = 230/11.5 = 20 A."],
  ["Energy of a 3 kW heater running 2 h?", ["1.5 kWh", "5 kWh", "6 kWh", "6 kW"], 2, "kWh = 3 × 2 = 6."],
  ["15 Ω in parallel with 10 Ω?", ["25 Ω", "6 Ω", "12.5 Ω", "5 Ω"], 1, "150/25 = 6 Ω."],
  ["Maximum breaker for 2.0 mm² copper?", ["10 A", "15 A", "20 A", "30 A"], 1, "PEC 2.40.1.4(D): 15 A for 2.0, 20 A for 3.5, 30 A for 5.5 mm²."],
  ["General lighting load of a 40 m² dwelling at 24 VA/m²?", ["480 VA", "960 VA", "1,440 VA", "2,400 VA"], 1, "40 × 24 = 960 VA."],
  ["Wires between two three-way switches?", ["One traveler", "Two travelers", "Three travelers", "None"], 1, "Two travelers."],
  ["Offset 150 mm at 45°. Distance between bends?", ["150 mm", "212.1 mm", "300 mm", "391.9 mm"], 1, "150 × 1.414 = 212.1 mm."],
  ["Demand load for 8,000 VA of dwelling load?", ["8,000 VA", "4,750 VA", "2,800 VA", "3,000 VA"], 1, "3,000 + 0.35 × 5,000 = 4,750 VA (Table 2.20.3.3)."],
  ["3 m conduit pieces for 36 m plus 10 %?", ["12", "13", "14", "15"], 2, "36 × 1.1 / 3 = 13.2, round up to 14."],
  ["Minimum ground rod?", ["1.2 m × 10 mm", "2.4 m × 16 mm (unless listed)", "3 m × 20 mm", "1.8 m × 13 mm"], 1, "PEC 2.50.3.3(A)(5)."],
  ["Fill limit for 3 conductors in a conduit?", ["31 %", "40 %", "53 %", "60 %"], 1, "1 → 53 %, 2 → 31 %, over 2 → 40 % (study-note value, verify)."],
  ["A 600 rev/kWh meter turns 12 times in 72 s. Load?", ["0.5 kW", "1.0 kW", "2.0 kW", "0.1 kW"], 1, "P = 12 × 3600 / (600 × 72) = 1.0 kW."],
  ["Power of 5 A through 8 Ω?", ["40 W", "200 W", "64 W", "1.6 W"], 1, "I²R = 25 × 8 = 200 W."],
  ["Maximum bends between pull points?", ["90°", "180°", "270°", "360°"], 3, "Four quarter bends (PEC 3.52.2.17 for PVC)."],
  ["Extinguisher for energized electrical equipment?", ["Water", "Foam", "CO₂ or dry chemical", "None"], 2, "Class C."],
  ["Which conductor must a switch interrupt?", ["Neutral", "Ground", "Line", "Any"], 2, "Line (ungrounded)."],
  ["A single rod electrode is accepted alone at or below?", ["5 Ω", "10 Ω", "25 Ω", "50 Ω"], 2, "PEC 2.50.3.4(A)(2); otherwise add a supplemental electrode at least 1.8 m away."],
  ["Free conductor at a box?", ["50 mm", "100 mm", "150 mm", "300 mm"], 2, "PEC 3.0.1.14: at least 150 mm."],
  ["Offset spacing multiplier at 30°?", ["1.414", "2.000", "2.613", "3.864"], 1, "Cosecant of 30° = 2."],
  ["Voltage drop: 15 A, 3.5 mm², 20 m one way, 230 V. About?", ["0.3 %", "1.3 %", "3 %", "6 %"], 1, "2.95 V = 1.28 %."],
  ["Continuous load (3 h or more) of 16 A. Minimum breaker?", ["16 A", "20 A", "25 A", "30 A"], 1, "16 × 1.25 = 20 A, a standard size."],
  ["1/2 hp, 230 V single-phase motor: maximum inverse-time breaker?", ["10 A", "15 A", "20 A", "30 A"], 1, "FLC 4.9 A × 250 % = 12.25 A; next standard size 15 A (Table 4.30.4.2, 4.30.4.2(C)(1) Exc. 1)."],
  ["Copper service conductors are 30 mm². Copper GEC?", ["5.5 mm²", "8.0 mm²", "14 mm²", "22 mm²"], 1, "Table 2.50.3.17: up to 30 mm² → 8.0 mm²."]
].map(([q, o, a, e]) => ({ q, o, a, e }));

const CARDS = [
  ["Ohm's law", "V = IR"], ["Power forms", "P = VI = I²R = V²/R"], ["Two resistors in parallel", "R1R2/(R1 + R2)"],
  ["Voltage drop (1φ)", "Vd = 2Iρ L / A, ρ = 0.0172 Ω·mm²/m"], ["Dwelling lighting load", "24 VA/m² (Table 2.20.2.3)"],
  ["Dwelling demand", "3,000 VA at 100 %, next to 120 kVA at 35 %, rest at 25 % (Table 2.20.3.3)"],
  ["Continuous load", "3 h or more: breaker and wire ≥ 125 % of the load current"],
  ["Max breaker 2.0 / 3.5 / 5.5 mm² Cu", "15 / 20 / 30 A (2.40.1.4(D))"], ["Conduit fill 1 / 2 / >2", "53 % / 31 % / 40 % (verify)"],
  ["Motor breaker (inverse time)", "≤ 250 % of table FLC; next standard size up allowed"], ["Motor overload relay", "115 % of nameplate (125 % if SF ≥ 1.15 or rise ≤ 40 °C)"],
  ["Ground rod", "2.4 m × 16 mm; ≤ 25 Ω or add a supplemental electrode ≥ 1.8 m away"], ["Cu GEC for service up to 30 mm²", "8.0 mm² (Table 2.50.3.17)"],
  ["EGC for 15 / 20 / 30–60 A", "2.0 / 3.5 / 5.5 mm² (Table 2.50.6.13)"], ["Free conductor at box", "150 mm (3.0.1.14)"],
  ["Max bends between pull points", "360°"], ["Offset multipliers 22.5 / 30 / 45", "2.613 / 2.000 / 1.414"],
  ["Wire sizes mm² to AWG", "2.0 = 14, 3.5 = 12, 5.5 = 10, 8.0 = 8"], ["Switch interrupts", "Line 1, never the neutral"],
  ["Electrical fire class and agent", "Class C: CO₂ or dry chemical"], ["5S", "Sort, Set in order, Shine, Standardize, Sustain"],
  ["Verify dead", "Test the tester, test the circuit, test the tester"], ["EIM NC II hours", "196 total: 18 basic, 24 common, 154 core"]
];

/* Achievement chart: [group, competency, [[element, days]]] */
const CHART = [
  ["basic", "Participate in workplace communication", [["Obtain and convey workplace information", "1"], ["Participate in workplace meetings and discussion", "1"], ["Complete relevant work-related documents", "1, 9"]]],
  ["basic", "Work in a team environment", [["Describe work as a team", "1, 4"]]],
  ["basic", "Practice career professionalism", [["Integrate personal objectives with organization goals", "1"], ["Set and meet work priorities", "1, 23"], ["Maintain professional growth and development", "1"]]],
  ["basic", "Practice occupational health and safety", [["Identify hazard and risks", "3"], ["Evaluate hazard and risks", "3"], ["Control hazard and risks", "3"], ["Maintain occupational health and safety awareness", "3, 4"]]],
  ["common", "Use hand tools", [["Identify materials and tools applicable to a specific job", "3, 5"], ["Request appropriate materials and tools", "13"], ["Receive and inspect materials", "13"]]],
  ["common", "Perform mensuration and calculations", [["Select measuring instruments", "16"], ["Carry out measurements and calculations", "2, 6, 16"], ["Maintain measuring instruments", "16, 17"]]],
  ["common", "Prepare and interpret technical drawings and plans", [["Identify different kinds of technical drawings", "9"], ["Interpret technical drawings", "9, 12"], ["Prepare/make changes to electrical schematics and drawings", "9, 10, 11"], ["Store technical drawings and equipment/instruments", "9"]]],
  ["common", "Apply quality standards", [["Assess quality of received materials or components", "13"], ["Perform basic preventive maintenance", "4, 5"], ["Store tools and equipment", "4"]]],
  ["common", "Terminate and connect electrical wiring and electronic circuits", [["Plan and prepare for termination/connection", "7"], ["Terminate/connect electrical wiring and circuits", "7, 8"], ["Test terminations of wiring and circuits", "17, 21"]]],
  ["core", "Roughing-in, wiring and cabling for single-phase systems", [["Install PVC conduit", "15, 20"], ["Install wireways and cable tray", "18, 20"], ["Install auxiliary terminal cabinet and distribution panel", "22"], ["Prepare for cable pulling and installation", "22"], ["Perform wiring and cabling layout", "18, 22"], ["Notify completion of work", "23"]]],
  ["core", "Install protective devices, lightning protection and grounding", [["Plan and prepare for work", "10, 11, 19"], ["Install electrical protective devices", "11, 19, 22"], ["Install lighting fixture and auxiliary outlet", "22"], ["Notify completion of work", "23"]]],
  ["core", "Install wiring devices, fixtures, switches and outlets", [["Select wiring devices", "11, 22"], ["Install wiring devices", "22"], ["Install lighting fixture/switches", "11, 22"], ["Notify completion of work", "23"]]]
];

/* PEC quick reference: [topic, value, section, p|v] */
const REF = [
  ["Continuous load", "Maximum current expected for 3 h or more", "Art. 1.1", "p"],
  ["Terminal temperature", "Use the 60 °C ampacity for circuits of 100 A or less (unless marked otherwise)", "1.10.1.14(C)(1)(a)", "p"],
  ["General lighting, dwelling", "24 VA/m²", "Table 2.20.2.3", "p"],
  ["Receptacle outlet", "180 VA per single or multiple receptacle on one yoke", "2.20.2.5(I)", "p"],
  ["Small-appliance circuits", "One or more 20 A; 1,500 VA each", "2.10.1.11(C)(1); 2.20.3.13(A)", "p"],
  ["Laundry circuit", "At least one 20 A; 1,500 VA", "2.10.1.11(C)(2); 2.20.3.13(B)", "p"],
  ["Dwelling demand", "3,000 VA @ 100 %; to 120,000 VA @ 35 %; above @ 25 %", "Table 2.20.3.3", "p"],
  ["Continuous loads", "Breaker and wire ≥ 125 % of continuous load", "2.10.2.2(A)(1); 2.10.2.3(A)", "p"],
  ["Max OCPD small copper", "15 / 20 / 30 A for 2.0 / 3.5 / 5.5 mm²", "2.40.1.4(D)", "p"],
  ["Standard breakers", "15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80, 90, 100 A …", "Table 2.40.1.6(A)", "p"],
  ["Motor branch breaker", "Inverse-time ≤ 250 % of table FLC; next standard size up allowed", "Table 4.30.4.2; 4.30.4.2(C)(1) Exc. 1", "p"],
  ["Motor branch wire", "≥ 125 % of table FLC", "4.30.2.2", "p"],
  ["Motor overload", "115 % of nameplate current (125 % if SF ≥ 1.15 or rise ≤ 40 °C)", "4.30.3.2(A)(1)", "p"],
  ["GFCI (dwellings)", "Bathrooms, garages, outdoors, kitchen counters, laundry and more", "2.10.1.8(A)", "p"],
  ["Free conductor at box", "≥ 150 mm", "3.0.1.14", "p"],
  ["Bends per run (PVC)", "≤ 360° between pull points", "3.52.2.17", "p"],
  ["PVC supports", "Within 900 mm of boxes; 900 / 1,500 / 1,800 mm for 16–27 / 35–53 / 63–78", "3.52.2.21; Table 3.52.2.21", "p"],
  ["Conduit fill", "53 % / 31 % / 40 %", "Chapter 10 table", "v"],
  ["Ground rod", "≥ 2.4 m; iron or steel ≥ 16 mm unless listed", "2.50.3.3(A)(5)", "p"],
  ["Rod installation", "≥ 2.4 m in contact with soil; top flush with or below grade unless protected", "2.50.3.4(G)", "p"],
  ["Single electrode", "≤ 25 Ω, else a supplemental electrode ≥ 1.8 m away", "2.50.3.4(A)(2),(3)", "p"],
  ["Copper GEC", "8.0 mm² (service ≤ 30 mm²); 14 mm² (38–50); 22 mm² (60–80)", "Table 2.50.3.17", "p"],
  ["Copper EGC", "2.0 (15 A), 3.5 (20 A), 5.5 (30–60 A), 8.0 (100 A), 14 mm² (200 A)", "Table 2.50.6.13", "p"],
  ["Grounded conductor colour", "White or gray, or three continuous white or gray stripes", "2.0.1.6(A)", "p"],
  ["Main bonding jumper", "Bonds the grounded conductor to the enclosure at the service", "2.50.2.9", "p"]
];

/* ---------- helpers ---------- */
const dayDone = n => !!Store.get("day.done." + n);
function dayDate(i) {
  const m = /^(Dec|Jan) (\d+)$/.exec(DATES[i]); if (!m) return null;
  return new Date(m[1] === "Dec" ? 2026 : 2027, m[1] === "Dec" ? 11 : 0, +m[2]);
}
function todayDay() {
  const now = new Date(), t = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  for (let i = 0; i < DATES.length; i++) {
    const d = dayDate(i); if (!d) continue;
    if (+d === +t) return { n: i + 1, label: "Today" };
    if (d > t) return { n: i + 1, label: i === 0 ? "First class" : "Next class" };
  }
  return null;
}
function goLink(g) {
  const m = MODS.find(x => x.id === g.h), pages = { calc: "Calculators", quiz: "Review quiz", cards: "Flashcards", mock: "Mock assessment", basic: "Basic competencies", common: "Common competencies", core: "Core competencies", pec: "PEC quick reference" };
  const t = g.t || (m ? m.t : pages[g.h] || g.h), d = m ? (g.t ? m.t : m.d) : "";
  return `<a class="mod" href="#${g.h}" ${g.s ? `data-sub="${g.s}"` : ""}><b>${esc(t)}</b>${d ? `<span>${esc(d)}</span>` : ""}</a>`;
}
function bindSub(el) { el.addEventListener("click", e => { const a = e.target.closest("[data-sub]"); if (a) { const [k, i] = a.dataset.sub.split(":"); Store.set("sub." + k, +i); } }); }
const pecCard = ([a, b, s]) => `<div class="note ${s === "v" ? "warn" : ""}"><b>${esc(a)}</b> <span class="tag" ${s === "v" ? 'style="background:var(--warnbg);color:var(--warn)"' : ""}>${CHK[s]}</span><br>${esc(b)}</div>`;

/* ---------- Days grid ---------- */
function daysPage(main) {
  const n = DAYS.filter((d, i) => dayDone(i + 1)).length, qn = DAYS.filter((d, i) => Store.get("dayq." + (i + 1))).length, td = todayDay();
  main.innerHTML = `<div class="card"><h2>Days 1 to 26</h2>
    <p class="sm mute">Training Dec 8, 2026 to Jan 12, 2027. Dates are tentative (no classes Dec 24–26 and Dec 31–Jan 2); ask your trainer how Day 26 and the assessment fit after Jan 12.</p>
    <div class="bar"><i style="width:${(n / DAYS.length) * 100}%"></i></div><p class="sm mute" style="margin:0">${n} of ${DAYS.length} days done · ${qn} quick checks passed</p>
    ${td ? `<p style="margin:8px 0 0"><a class="btn" href="#day${td.n}">${td.label}: Day ${td.n} · ${esc(DAYS[td.n - 1].t)}</a></p>` : ""}
    <label class="f">Search all days<input type="search" class="ds" placeholder="e.g. grounding, 25 Ω, offset"></label></div>
    <div class="daygrid">${DAYS.map((d, i) => `<a class="dbtn ${dayDone(i + 1) ? "done" : ""} ${td && td.n === i + 1 ? "today" : ""}" href="#day${i + 1}" data-i="${i}"><b>Day ${i + 1}${Store.get("dayq." + (i + 1)) ? " ✓" : ""}</b><small>${DATES[i]}</small><br>${esc(d.t)}</a>`).join("")}
    <a class="dbtn" href="#mock"><b>Assessment</b><small>date TBA</small><br>National assessment: Basic, Common, Core → mock</a></div>`;
  const tiles = $$(".dbtn[data-i]", main), txt = DAYS.map(d => JSON.stringify(d).toLowerCase());
  $(".ds", main).oninput = e => { const q = e.target.value.trim().toLowerCase(); tiles.forEach(t => t.classList.toggle("hide", !!q && !txt[+t.dataset.i].includes(q))); };
}

/* ---------- One day ---------- */
function dayPage(main, n) {
  const d = DAYS[n - 1]; if (!d) return daysPage(main);
  const td = todayDay(), ck = (j) => "day.ck." + n + "-" + j;
  main.innerHTML = `<p style="margin:0 0 8px"><a href="#days">← All days</a></p>
    <div class="card"><p class="sm mute" style="margin:0">Day ${n} of ${DAYS.length} · ${DATES[n - 1]}${td && td.n === n ? ` · <b>${td.label.toLowerCase()}</b>` : ""}${dayDone(n) ? " · done ✓" : ""}</p>
      <h2>${esc(d.t)}</h2><p class="mute" style="margin:0">${esc(d.s)}</p>
      <h3>Key points</h3><ul>${d.k.map(x => `<li>${esc(x)}</li>`).join("")}</ul>${d.p.map(pecCard).join("")}</div>
    ${d.go.length ? `<div class="card"><h3 style="margin-top:0">Practice it</h3><div class="grid golinks">${d.go.map(goLink).join("")}</div></div>` : ""}
    <div class="card"><h3 style="margin-top:0">Quick check ${Store.get("dayq." + n) ? '<span class="tag">passed ✓</span>' : ""}</h3><div class="dq"></div></div>
    <div class="card"><h3 style="margin-top:0">Do today</h3><ul class="ck">${d.c.map((x, j) => `<li><input type="checkbox" id="ck${j}" data-j="${j}" ${Store.get(ck(j)) ? "checked" : ""}><label for="ck${j}">${esc(x)}</label></li>`).join("")}</ul>
      <button class="btn ${dayDone(n) ? "alt" : "ok"} dn">${dayDone(n) ? "Marked done (tap to undo)" : "Mark Day " + n + " done"}</button>
      <p style="margin:10px 0 0">${n > 1 ? `<a class="btn alt" href="#day${n - 1}">← Day ${n - 1}</a>` : ""}${n < DAYS.length ? `<a class="btn alt" href="#day${n + 1}">Day ${n + 1} →</a>` : `<a class="btn alt" href="#mock">Mock assessment →</a>`}</p></div>`;
  if ($(".golinks", main)) bindSub($(".golinks", main));
  runMCQ($(".dq", main), d.q, { passRatio: 1, report: r => { if (r.pass && !Store.get("dayq." + n)) { Store.set("dayq." + n, true); toast("Day " + n + " quick check passed ✓", "good"); } } });
  $$(".ck input", main).forEach(c => c.onchange = () => Store.set(ck(c.dataset.j), c.checked));
  $(".dn", main).onclick = () => { Store.set("day.done." + n, !dayDone(n)); if (dayDone(n)) toast("Day " + n + " done ✓", "good"); dayPage(main, n); };
}

/* ---------- Achievement chart (shown on the Basic, Common and Core pages) ---------- */
function chartCard(el, g) {
  const units = CHART.map((u, i) => [u, i]).filter(([u]) => u[0] === g);
  const keys = units.flatMap(([u, i]) => u[2].map((e, j) => "chart." + i + "-" + j)), n = keys.filter(k => Store.get(k)).length;
  const days = d => d.split(",").map(x => x.trim()).map(x => `<a href="#day${x}">Day ${x}</a>`).join(", ");
  el.innerHTML = `<h2>Achievement chart: self-check</h2><p class="sm mute">Tick an element once you can do it without help. Your trainer marks <b>C</b> on the real chart. Wording was read from a photo of the chart, so confirm it with your trainer.</p>
    <div class="bar"><i style="width:${keys.length ? (n / keys.length) * 100 : 0}%"></i></div><p class="sm mute" style="margin:0">${n} of ${keys.length} elements ticked</p>
    ${units.map(([u, i]) => `<h3>${esc(u[1])}</h3><ul class="ck">${u[2].map((e, j) => { const k = "chart." + i + "-" + j; return `<li><input type="checkbox" id="m${i}-${j}" data-k="${k}" ${Store.get(k) ? "checked" : ""}><label for="m${i}-${j}">${esc(e[0])} <small class="mute">(${days(e[1])})</small></label></li>`; }).join("")}</ul>`).join("")}`;
  $$("input[data-k]", el).forEach(c => c.onchange = () => { Store.set(c.dataset.k, c.checked); chartCard(el, g); });
}

/* ---------- Calculators ---------- */
const f2 = (x, d = 2) => isFinite(x) ? (+x.toFixed(d)).toLocaleString("en-US") : "—";
const num = (el, c) => parseFloat($("." + c, el).value);
const B_STD = [15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80, 90, 100];
const B_WIRE = [["2.0", 15, 15], ["3.5", 20, 20], ["5.5", 30, 30], ["8.0", 40, 0], ["14", 55, 0], ["22", 70, 0], ["30", 85, 0], ["38", 100, 0]]; /* size, 60 °C ampacity, small-conductor max OCPD */
const B_EGC = [[15, "2.0"], [20, "3.5"], [60, "5.5"], [100, "8.0"], [200, "14"]];
const B_FLC = { "1/6": [4.4, 2.2], "1/4": [5.8, 2.9], "1/3": [7.2, 3.6], "1/2": [9.8, 4.9], "3/4": [13.8, 6.9], "1": [16, 8], "1 1/2": [20, 10], "2": [24, 12], "3": [34, 17], "5": [56, 28], "7 1/2": [80, 40], "10": [100, 50] };
const nextStd = x => B_STD.find(b => b >= x - 1e-9);
const egcFor = (b, wire) => { const e = B_EGC.find(r => r[0] >= b)[1], order = B_WIRE.map(w => w[0]); return order.indexOf(e) > order.indexOf(wire) ? wire : e; };
const step = (what, formula, sub, res) => `<tr><td>${what}</td><td>${formula}</td><td>${sub}</td><td><b>${res}</b></td></tr>`;

function calcOhm(el) {
  el.innerHTML = `<p class="sm mute">Fill any two of V, I, R, P.</p><div class="row"><label class="f">V (volts)<input type="number" class="ov"></label><label class="f">I (amps)<input type="number" class="oi"></label><label class="f">R (ohms)<input type="number" class="or"></label><label class="f">P (watts)<input type="number" class="op"></label></div>
    <button class="btn go">Solve</button><div class="out"></div>`;
  $(".go", el).onclick = () => {
    let V = num(el, "ov"), I = num(el, "oi"), R = num(el, "or"), P = num(el, "op"); const h = x => !isNaN(x);
    if ([V, I, R, P].filter(h).length < 2) return ($(".out", el).innerHTML = `<div class="note warn">Fill at least two values.</div>`);
    if (h(V) && h(I)) { R = V / I; P = V * I; } else if (h(V) && h(R)) { I = V / R; P = V * V / R; } else if (h(I) && h(R)) { V = I * R; P = I * I * R; }
    else if (h(V) && h(P)) { I = P / V; R = V * V / P; } else if (h(I) && h(P)) { V = P / I; R = P / (I * I); } else { I = Math.sqrt(P / R); V = Math.sqrt(P * R); }
    $(".out", el).innerHTML = `<div class="res ok">V = ${f2(V)} V · I = ${f2(I)} A · R = ${f2(R)} Ω · P = ${f2(P)} W</div>`;
  };
}
function calcSP(el) {
  el.innerHTML = `<label class="f">Resistors in ohms, comma separated<input type="text" class="sp" value="10, 20, 30"></label><label class="f">Supply voltage<input type="number" class="sv" value="120"></label>
    <button class="btn go">Compute</button><div class="out"></div>`;
  $(".go", el).onclick = () => {
    const r = $(".sp", el).value.split(",").map(parseFloat).filter(x => x > 0), V = num(el, "sv");
    if (!r.length) return ($(".out", el).innerHTML = `<div class="note warn">Enter resistors.</div>`);
    const s = r.reduce((a, b) => a + b, 0), p = 1 / r.reduce((a, b) => a + 1 / b, 0);
    $(".out", el).innerHTML = `<div class="res ok"><b>Series:</b> R = ${f2(s)} Ω, I = ${f2(V / s)} A, P = ${f2(V * V / s)} W; drops ${r.map(x => f2(V / s * x)).join(", ")} V<br><b>Parallel:</b> R = ${f2(p)} Ω, I = ${f2(V / p)} A, P = ${f2(V * V / p)} W; branches ${r.map(x => f2(V / x)).join(", ")} A</div>`;
  };
}
function calcBreaker(el) {
  el.innerHTML = `<p class="sm mute">Pick a load and get the breaker, wire and equipment ground step by step (copper THHN/TW, 60 °C column, 100 A or less).</p>
    <div class="row"><label class="f">Load type<select class="bt"><option value="nc">Non-continuous (VA)</option><option value="c" selected>Continuous, 3 h or more (VA)</option><option value="m">Single-phase motor (hp)</option></select></label>
    <label class="f lva">Load (VA or W)<input type="number" class="bva" value="4000"></label>
    <label class="f lhp hide">Motor (hp)<select class="bhp">${Object.keys(B_FLC).map(k => `<option ${k === "1/2" ? "selected" : ""}>${k}</option>`).join("")}</select></label>
    <label class="f">Voltage<select class="bv"><option>230</option><option>115</option></select></label></div>
    <button class="btn go">Size it</button><div class="out"></div>
    <div class="note warn sm">Values from PEC 2017: 125 % rule (2.10.2.2, 2.10.2.3), Table 2.40.1.6(A), 2.40.1.4(D), ampacity Table 3.10.2.6(B)(16) at 60 °C (1.10.1.14(C)), EGC Table 2.50.6.13, motor Table 4.30.14.2, 4.30.2.2, Table 4.30.4.2. Check your answer against the trainer's method.</div>`;
  const tog = () => { const m = $(".bt", el).value === "m"; $(".lva", el).classList.toggle("hide", m); $(".lhp", el).classList.toggle("hide", !m); };
  $(".bt", el).onchange = tog;
  $(".go", el).onclick = () => {
    const t = $(".bt", el).value, V = +$(".bv", el).value, o = $(".out", el);
    let rows = "", note = "";
    if (t === "m") {
      const hp = $(".bhp", el).value, FLC = B_FLC[hp][V === 115 ? 0 : 1], Iw = 1.25 * FLC, w = B_WIRE.find(x => x[1] >= Iw - 1e-9);
      const bmax = 2.5 * FLC, b = B_STD.includes(+bmax.toFixed(2)) ? bmax : nextStd(bmax);
      if (!w || !b) return (o.innerHTML = `<div class="note warn">Outside this calculator's range.</div>`);
      rows = step("Full-load current", "Table 4.30.14.2", `${hp} hp, ${V} V`, `${f2(FLC)} A`) +
        step("Wire ampacity", "≥ 1.25 × FLC (4.30.2.2)", `1.25 × ${f2(FLC)}`, `${f2(Iw)} A → ${w[0]} mm² (${w[1]} A)`) +
        step("Breaker, inverse time", "≤ 2.5 × FLC (Table 4.30.4.2)", `2.5 × ${f2(FLC)} = ${f2(bmax)} A`, `up to ${b} A${b > bmax + 1e-9 ? " (next standard size)" : ""}`) +
        step("Overload relay", "nameplate × 1.15 (or 1.25)", "4.30.3.2(A)(1)", "use the nameplate current") +
        step("EGC", "Table 2.50.6.13", `${b} A breaker`, `${egcFor(b, w[0])} mm²`);
      note = `A motor circuit may have a breaker above the small-wire limit (2.40.1.4(G)): the overload relay protects the wire from overload, the breaker clears short circuits. Choose the smallest standard breaker that does not trip on starting, up to ${b} A.`;
    } else {
      const VA = num(el, "bva"); if (!(VA > 0)) return (o.innerHTML = `<div class="note warn">Enter the load.</div>`);
      const I = VA / V, Ir = t === "c" ? 1.25 * I : I, b = nextStd(Ir);
      if (!b) return (o.innerHTML = `<div class="note warn">${f2(Ir)} A is above 100 A: use the 75 °C column and a full feeder design.</div>`);
      const w = B_WIRE.find(x => x[1] >= Ir - 1e-9 && (x[2] ? b <= x[2] : b <= x[1] || (b === nextStd(x[1]) && Ir <= x[1])));
      rows = step("Load current", "I = P / V", `${f2(VA, 0)} / ${V}`, `${f2(I)} A`) +
        (t === "c" ? step("Continuous", "× 1.25 (2.10.2.3(A))", `1.25 × ${f2(I)}`, `${f2(Ir)} A`) : "") +
        step("Breaker", "next standard ≥ required (Table 2.40.1.6(A))", `≥ ${f2(Ir)} A`, `${b} A`) +
        step("Wire, 60 °C", "ampacity ≥ required, and breaker ≤ wire limit (2.40.1.4)", `≥ ${f2(Ir)} A, ${b} A breaker`, `${w[0]} mm² (${w[1]} A)`) +
        step("EGC", "Table 2.50.6.13", `${b} A breaker`, `${egcFor(b, w[0])} mm²`);
      note = t === "c" ? "Continuous = runs 3 h or more (water heater, lighting left on). The 125 % applies to both breaker and wire." : "If the load runs 3 h or more, switch to Continuous.";
    }
    o.innerHTML = `<div class="tw"><table class="t"><tr><th>Step</th><th>Formula</th><th>Substitution</th><th>Result</th></tr>${rows}</table></div><div class="note sm">${note}</div>`;
    Store.set("done.calc", true);
  };
}
function calcLoad(el) {
  el.innerHTML = `<div class="row"><label class="f">Floor area m²<input type="number" class="la" value="60"></label><label class="f">Voltage<input type="number" class="lv" value="230"></label><label class="f">Small-appliance circuits<input type="number" class="ls" value="2"></label><label class="f">Laundry circuits<input type="number" class="ll" value="1"></label><label class="f">Extra loads VA<input type="number" class="le" value="0"></label></div>
    <button class="btn go">Compute</button><div class="out"></div>
    <div class="note warn sm">24 VA/m² (Table 2.20.2.3), 1,500 VA per small-appliance or laundry circuit (2.20.3.13), demand per Table 2.20.3.3. Extra loads are added to the demand base here for simplicity; real sizing treats aircon, water heaters, ranges and motors by their own rules (see the notes PDF, Section 6).</div>`;
  $(".go", el).onclick = () => {
    const a = num(el, "la"), V = num(el, "lv"), sa = num(el, "ls"), lc = num(el, "ll"), ex = num(el, "le") || 0;
    const lt = a * 24, conn = lt + sa * 1500 + lc * 1500 + ex, dem = conn <= 3000 ? conn : conn <= 120000 ? 3000 + 0.35 * (conn - 3000) : 3000 + 0.35 * 117000 + 0.25 * (conn - 120000);
    $(".out", el).innerHTML = `<div class="tw"><table class="t">${step("General lighting", "area × 24", `${a} × 24`, `${f2(lt, 0)} VA`)}${step("Small-appliance + laundry", "n × 1,500", `${sa + lc} × 1,500`, `${f2((sa + lc) * 1500, 0)} VA`)}${step("Connected", "sum", "", `${f2(conn, 0)} VA`)}${step("Demand", "3,000 + 35 % of the rest", conn > 3000 ? `3,000 + 0.35 × ${f2(conn - 3000, 0)}` : "all at 100 %", `${f2(dem, 0)} VA`)}${step("Current", "I = S / V", `${f2(dem, 0)} / ${V}`, `${f2(dem / V)} A`)}</table></div>`;
  };
}
function calcVD(el) {
  el.innerHTML = `<div class="row"><label class="f">Current A<input type="number" class="vi" value="15"></label><label class="f">One-way length m<input type="number" class="vl" value="20"></label><label class="f">Wire mm²<select class="va"><option>2.0</option><option selected>3.5</option><option>5.5</option><option>8.0</option><option>14</option><option>22</option></select></label><label class="f">Supply V<input type="number" class="vv" value="230"></label></div>
    <button class="btn go">Compute</button><div class="out"></div>`;
  $(".go", el).onclick = () => {
    const I = num(el, "vi"), L = num(el, "vl"), A = parseFloat($(".va", el).value), V = num(el, "vv"), Vd = 2 * I * 0.0172 * L / A, pc = Vd / V * 100;
    $(".out", el).innerHTML = `<div class="res ${pc > 3 ? "no" : "ok"}">Vd = 2 × ${I} × 0.0172 × ${L} / ${A} = <b>${f2(Vd)} V</b> = <b>${f2(pc)} %</b> of ${V} V<br>${pc > 3 ? "Above the 3 % branch target (2.10.2.2(A) FPN No. 4). Use a larger wire or a shorter run." : "Within the 3 % branch target (2.10.2.2(A) FPN No. 4); keep branch + feeder within 5 %."}</div>`;
  };
}
function calcOffset(el) {
  el.innerHTML = `<div class="row"><label class="f">Offset height mm<input type="number" class="fh" value="100"></label><label class="f">Angle<select class="fa"><option value="22.5">22.5°</option><option value="30" selected>30°</option><option value="45">45°</option></select></label></div>
    <button class="btn go">Compute</button><div class="out"></div>`;
  $(".go", el).onclick = () => {
    const h = num(el, "fh"), a = $(".fa", el).value, M = { "22.5": [2.613, 0.199], "30": [2, 0.268], "45": [1.414, 0.414] }[a];
    $(".out", el).innerHTML = `<div class="res ok">Distance between bends = ${h} × ${M[0]} = <b>${f2(h * M[0], 1)} mm</b><br>Shrink = ${h} × ${M[1]} = <b>${f2(h * M[1], 1)} mm</b></div>`;
  };
}
function calcKWh(el) {
  el.innerHTML = `<div class="row"><label class="f">Revolutions<input type="number" class="mr" value="12"></label><label class="f">Meter constant (rev/kWh)<input type="number" class="mk" value="600"></label><label class="f">Time (s)<input type="number" class="mt" value="72"></label></div>
    <button class="btn go">Compute</button><div class="out"></div>`;
  $(".go", el).onclick = () => { const r = num(el, "mr"), k = num(el, "mk"), t = num(el, "mt"); $(".out", el).innerHTML = `<div class="res ok">P = ${r} × 3600 / (${k} × ${t}) = <b>${f2(r * 3600 / (k * t))} kW</b></div>`; };
}
function calcMat(el) {
  el.innerHTML = `<div class="row"><label class="f">Run length m<input type="number" class="wl" value="24"></label><label class="f">Conductors<input type="number" class="wc" value="3"></label><label class="f">Box entries<input type="number" class="wb" value="6"></label><label class="f">Extra per conductor per box m<input type="number" class="we" value="0.3"></label><label class="f">Waste %<input type="number" class="ww" value="10"></label></div>
    <button class="btn go">Compute</button><div class="out"></div>`;
  $(".go", el).onclick = () => {
    const L = num(el, "wl"), c = num(el, "wc"), b = num(el, "wb"), x = num(el, "we"), w = num(el, "ww"), raw = L * c + b * c * x, tot = raw * (1 + w / 100), pc = Math.ceil(L * (1 + w / 100) / 3);
    $(".out", el).innerHTML = `<div class="res ok">Wire = ${L} × ${c} + ${b} × ${c} × ${x} = ${f2(raw, 1)} m; with ${w} % waste <b>${f2(tot, 1)} m</b><br>3 m conduit pieces = ⌈${L} × ${f2(1 + w / 100)} / 3⌉ = <b>${pc}</b></div>`;
  };
}
function calcWire(el) {
  el.innerHTML = `<div class="row"><label class="f">Wire (copper)<select class="bw"><option value="15">2.0 mm²</option><option value="20" selected>3.5 mm²</option><option value="30">5.5 mm²</option></select></label><label class="f">Breaker A<input type="number" class="bb" value="20"></label></div>
    <button class="btn go">Check</button><div class="out"></div>`;
  $(".go", el).onclick = () => {
    const lim = +$(".bw", el).value, b = num(el, "bb"), std = B_STD.includes(b);
    $(".out", el).innerHTML = b > lim ? `<div class="res no"><b>Too big.</b> Max for this wire is ${lim} A (2.40.1.4(D)).</div>` : `<div class="res ${std ? "ok" : "no"}"><b>${std ? "OK." : "Not a standard rating."}</b> ${b} A does not exceed ${lim} A.${std ? "" : " Pick a rating from Table 2.40.1.6(A)."}</div>`;
  };
}
const CALCS = [{ t: "Ohm's law", run: calcOhm }, { t: "Series / parallel", run: calcSP }, { t: "Breaker for a load", run: calcBreaker }, { t: "Dwelling load", run: calcLoad },
  { t: "Voltage drop", run: calcVD }, { t: "Conduit offset", run: calcOffset }, { t: "kWh meter", run: calcKWh }, { t: "Materials", run: calcMat }, { t: "Breaker vs wire", run: calcWire }];
function calcPage(main) {
  main.innerHTML = `<div class="card"><h2>Calculators</h2><p class="sm mute">Each shows the formula, the substitution and the result, like a worked solution.</p><div class="cb"></div></div>`;
  subTabs($(".cb", main), CALCS, "calc");
}

/* ---------- Flashcards ---------- */
function cardsPage(main) {
  let order = CARDS.map((c, i) => i), ci = 0, flip = false;
  main.innerHTML = `<div class="card fc" tabindex="0" role="button" aria-label="Flashcard, tap to flip"></div>
    <p><button class="btn alt cp">← Previous</button><button class="btn cf">Flip</button><button class="btn alt cn">Next →</button><button class="btn alt cs">Shuffle</button> <span class="cc mute sm"></span></p>`;
  const draw = () => { const c = CARDS[order[ci]]; $(".fc", main).innerHTML = flip ? `<div><small class="mute">Answer</small><br><b>${esc(c[1])}</b></div>` : `<div><small class="mute">Question</small><br>${esc(c[0])}</div>`; $(".cc", main).textContent = `${ci + 1} / ${CARDS.length}`; };
  const fl = () => { flip = !flip; draw(); };
  $(".fc", main).onclick = fl; $(".cf", main).onclick = fl;
  $(".fc", main).onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fl(); } if (e.key === "ArrowRight") $(".cn", main).click(); if (e.key === "ArrowLeft") $(".cp", main).click(); };
  $(".cn", main).onclick = () => { ci = (ci + 1) % CARDS.length; flip = false; draw(); };
  $(".cp", main).onclick = () => { ci = (ci - 1 + CARDS.length) % CARDS.length; flip = false; draw(); };
  $(".cs", main).onclick = () => { order = shuffle(order); ci = 0; flip = false; draw(); };
  draw();
}

/* ---------- Review quiz ---------- */
function quizPage(main) {
  const best = Store.get("quiz.best", null);
  main.innerHTML = `<div class="card"><h2>Review quiz: all days</h2><p class="sm mute">${QUIZ.length} questions in random order.${best !== null ? ` Best on this device: ${best} / ${QUIZ.length}.` : ""}</p><div class="qz"></div></div>`;
  runMCQ($(".qz", main), QUIZ, { report: r => { Store.set("quiz.best", Math.max(Store.get("quiz.best", 0), r.score)); if (r.pass) Store.set("done.quiz", true); } });
}

/* ---------- PEC quick reference ---------- */
function pecPage(main) {
  main.innerHTML = `<div class="note"><b>How to read this.</b> Rows tagged <span class="tag">${CHK.p}</span> were matched to a scan of PEC 2017 Part 1 (OCR and page crops). Rows tagged <span class="tag" style="background:var(--warnbg);color:var(--warn)">${CHK.v}</span> come from study notes. Confirm every value in your own copy and follow your trainer.</div>
    <div class="card"><label class="f">Filter<input type="search" class="rf" placeholder="e.g. rod, GFCI, 125"></label><div class="tw"><table class="t"><thead><tr><th>Topic</th><th>Value</th><th>Section</th></tr></thead><tbody class="rb"></tbody></table></div></div>`;
  const draw = () => {
    const s = $(".rf", main).value.toLowerCase();
    $(".rb", main).innerHTML = REF.filter(r => r.join(" ").toLowerCase().includes(s)).map(r => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])} <span class="tag" ${r[3] === "v" ? 'style="background:var(--warnbg);color:var(--warn)"' : ""}>${r[3] === "v" ? "verify" : "PEC 2017 scan"}</span></td></tr>`).join("");
  };
  $(".rf", main).oninput = draw; draw();
}
