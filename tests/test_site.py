"""Smoke tests for the EIM NC II simulator.
Run: python tests/test_site.py   (needs: pip install playwright && python -m playwright install chromium)
Optional: set CHROME=/path/to/chrome to use an installed Chrome instead.
"""
import asyncio
import os
import pathlib
import sys

from playwright.async_api import async_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
URL = (ROOT / "index.html").as_uri()
ROUTES = ["about", "home", "basic", "common", "core", "mock", "hazards", "loto", "ppe", "ohs", "people", "tools",
          "measure", "drawings", "quality", "terminate", "booth", "rough", "wiring", "sets", "panel", "oral",
          "days", "calc", "quiz", "cards", "pec"] + [f"day{i}" for i in range(1, 27)]

FAULTS_JS = """() => {
  const mk = w => ({wires: w.map(([a,b,c]) => ({a,b,c})), sw:{}, br:{}, trip:{}});
  const T = WL.TASKS, o = {};
  o.switchOnNeutral = WL.check(mk([['CB1','L1.c','black'],['L1.s','S1.COM','white'],['S1.L','N','white']]), T.t1).ok;
  o.reversedShell   = WL.check(mk([['CB1','S1.COM','black'],['S1.L','L1.s','red'],['N','L1.c','white']]), T.t1).ok;
  o.shortCircuit    = WL.check(mk([['CB1','S1.COM','black'],['S1.L','N','red']]), T.t1).ok;
  o.noGround        = WL.check(mk([['CB2','CO1.L','black'],['N','CO1.N','white'],['CO1.L','CO2.L','black'],['CO1.N','CO2.N','white']]), T.t4).ok;
  o.badThreeWay     = WL.check(mk([['CB1','A.T1','black'],['A.COM','B.COM','yellow'],['A.T2','B.T2','yellow'],['B.T1','L1.c','red'],['N','L1.s','white']]), T.t3).ok;
  return o;
}"""


async def main():
    fails = []
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=os.environ.get("CHROME") or None)
        pg = await browser.new_page(viewport={"width": 390, "height": 844})
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(URL)

        sol = await pg.evaluate("""() => Object.fromEntries(Object.entries(WL.TASKS).map(([k,t]) =>
          [k, WL.check({wires:t.sol.map(([a,b,c])=>({a,b,c})), sw:{}, br:{}, trip:{}}, t).ok]))""")
        for k, ok in sol.items():
            print(f"answer {k}: {'PASS' if ok else 'FAIL'}")
            if not ok: fails.append(f"answer {k}")

        for k, ok in (await pg.evaluate(FAULTS_JS)).items():
            print(f"fault {k}: {'caught' if not ok else 'MISSED'}")
            if ok: fails.append(f"fault {k}")

        for r in ROUTES:
            await pg.evaluate(f"location.hash='#{r}'")
            await pg.wait_for_timeout(120)
        print(f"routes loaded: {len(ROUTES)}")

        await pg.evaluate("location.hash='#rough'"); await pg.wait_for_timeout(200)
        await pg.click("text=PVC run")
        for tool, zone, pos in [("mark","wall",None),("box","wall",None),("saw","run",(60,16)),("ream","end",None),("heat","run",(60,16)),("fit","run",(60,16)),("cem","joint",None),("con","box",None),("str","run",(60,16)),("lvl","run",(60,16))]:
            await pg.click(f".pvtray [data-t={tool}]")
            await pg.locator(f".pv [data-z={zone}]").first.click(force=True, position={"x": pos[0], "y": pos[1]} if pos else None)
        res = await pg.inner_text(".res")
        print("pvc board:", res[:28])
        if "0 mistakes" not in res: fails.append("pvc board")

        # Day pages: every day renders notes and a quick check; passing one stores it
        n_days = await pg.evaluate("DAYS.length")
        if n_days != 26: fails.append(f"days: {n_days}")
        await pg.evaluate("location.hash='#day19'"); await pg.wait_for_timeout(150)
        while await pg.query_selector(".dq h3.q"):
            q = await pg.inner_text(".dq h3.q")
            ans = await pg.evaluate("(q) => { const x = DAYS[18].q.find(z => z.q === q); return x.o[x.a]; }", q)
            await pg.click(f'.dq .opt:text-is("{ans}")'); await pg.click(".dq .nx")
        ok = await pg.evaluate("Store.get('dayq.19')")
        print(f"day 19 quick check stored: {ok}")
        if not ok: fails.append("day quick check")
        links = await pg.evaluate("[...document.querySelectorAll('.golinks a')].map(a => a.getAttribute('href'))")
        bad = [h for h in links if not await pg.evaluate(f"!!(MODS.find(m => '#' + m.id === '{h}') || ['#calc','#quiz','#cards','#mock','#basic','#common','#core','#pec'].includes('{h}'))")]
        if bad: fails.append("bad practice links " + ",".join(bad))

        # Achievement chart on a group page
        await pg.evaluate("location.hash='#core'"); await pg.wait_for_timeout(150)
        boxes = await pg.evaluate("document.querySelectorAll('.chart input[type=checkbox]').length")
        print(f"core chart elements: {boxes}")
        if boxes != 14: fails.append("core chart")

        # Breaker calculator: 4 kW continuous -> 25 A, 5.5 mm2; 1/2 hp motor -> up to 15 A, 2.0 mm2
        await pg.evaluate("Store.set('sub.calc', 2); location.hash='#home'"); await pg.wait_for_timeout(80)
        await pg.evaluate("location.hash='#calc'"); await pg.wait_for_timeout(150)
        await pg.fill(".bva", "4000"); await pg.select_option(".bt", "c"); await pg.click(".subbody .go")
        t1 = await pg.inner_text(".subbody .out")
        await pg.select_option(".bt", "m"); await pg.select_option(".bhp", "1/2"); await pg.click(".subbody .go")
        t2 = await pg.inner_text(".subbody .out")
        c1 = "25 A" in t1 and "5.5 mm²" in t1 and "21.74 A" in t1
        c2 = "up to 15 A" in t2 and "4.9 A" in t2 and "2.0 mm²" in t2
        print(f"breaker calc continuous: {'ok' if c1 else 'WRONG'}; motor: {'ok' if c2 else 'WRONG'}")
        if not (c1 and c2): fails.append("breaker calc")

        # Mock assessment end to end
        await pg.evaluate("location.hash='#mock'"); await pg.wait_for_timeout(150)
        await pg.click(".bgo")

        async def mcq():
            while await pg.query_selector("h3.q"):
                q = await pg.inner_text("h3.q")
                ans = await pg.evaluate("""(q) => {
                  const opts=[...document.querySelectorAll('.opt')].map(b=>b.textContent);
                  const extra={q:'Before you touch any tool, what do you do?',o:['Read the plan, confirm the instructions with the assessor and check the materials','Start cutting PVC to save time','Energize the panel to see if it works','Copy the booth beside you'],a:0};
                  const x=[...Q.drawings,...Q.oral,extra].find(z=>z.q===q&&opts.every(o=>z.o.includes(o))); return x.o[x.a]; }""", q)
                await pg.click(f'.opt:text-is("{ans}")'); await pg.click(".nx")
            await pg.click("text=Continue →")

        async def pick(key):
            for t in await pg.evaluate(f"PICK.{key}.items.filter(i=>i.ok).map(i=>i.t)"):
                await pg.click(f'.pick:text-is("{t}")')
            await pg.click("[data-act=chk]"); await pg.click("text=Continue →")

        async def seq(key):
            for s in await pg.evaluate(f"SEQ.{key}.steps"):
                await pg.click(f'.seqpool .opt:text-is("{s}")')
            await pg.click("text=Continue →")

        async def pvc():
            for tool, zone, pos in [("mark","wall",None),("box","wall",None),("saw","run",(60,16)),("ream","end",None),("heat","run",(60,16)),("fit","run",(60,16)),("cem","joint",None),("con","box",None),("str","run",(60,16)),("lvl","run",(60,16))]:
                await pg.click(f".pvtray [data-t={tool}]")
                await pg.locator(f".pv [data-z={zone}]").first.click(force=True, position={"x": pos[0], "y": pos[1]} if pos else None)
            await pg.click("text=Continue →")

        await mcq(); await pick("ppe"); await pick("tools"); await mcq(); await pvc()
        for a, b, c in await pg.evaluate("WL.TASKS.t5.sol"):
            await pg.click(f".cbtn[data-c={c}]"); await pg.click(f"[data-term='{a}']"); await pg.click(f"[data-term='{b}']")
        await pg.click("[data-a=donewire]")
        await seq("tests")
        await pg.click("[data-a=perm]")
        for br in ["MB", "CB1", "CB2"]:
            await pg.click(f"[data-br={br}]")
        await pg.click("[data-a=check]"); await pg.click("text=Submit for inspection")
        await seq("notify"); await mcq()
        result = await pg.inner_text("#main h2")
        print("mock:", result)
        if "COMPETENT" not in result or "NOT YET" in result: fails.append("mock")


        # ---- Job orders (plywood board) ----
        jv = await pg.evaluate("() => Object.fromEntries(Object.keys(JO.JOBS).map(k => [k, JO.verify(k).ok]))")
        for k, ok in jv.items():
            print(f"job {k} answer: {'PASS' if ok else 'FAIL'}")
            if not ok: fails.append(f"job {k} answer")
        if (await pg.evaluate("JO.verify('j5', true).ok")): fails.append("j5 preset should fail")
        CLICK = "(s) => document.querySelector(s).dispatchEvent(new MouseEvent('click', {bubbles: true}))"
        await pg.goto(URL + "#rough"); await pg.wait_for_timeout(500)
        await pg.click("text=Board job order")
        j1 = await pg.evaluate("JO.JOBS.j1"); nodes = list(j1["nodes"]); seqs = [("mark", None)] + [(j1["nodes"][n]["k"], n) for n in nodes]
        for r in j1["runs"]: seqs += [("pipe", r["id"]), ("str", r["id"]), ("pull", r["id"])]
        for tool, tg in seqs:
            await pg.click(f'.tool[data-t="{tool}"]')
            await pg.evaluate(CLICK, ".jb" if tg is None else (f".jb [data-node={tg}]" if tg in nodes else f".jb [data-run={tg}]"))
        mist = await pg.inner_text(".dots span")
        print("job board rough-in:", mist)
        if "Mistakes: 0" not in mist or not await pg.query_selector(".stepcard.ok"): fails.append("job rough-in")
        for jid in ["j1", "j2", "j3", "j4", "j5", "j6", "j7"]:
            await pg.goto(URL + "#wiring"); await pg.wait_for_timeout(300)
            await pg.click("text=Job orders"); await pg.click(f'[data-j={jid}]')
            sol = await pg.evaluate(f"JO.JOBS.{jid}.sol"); pre = await pg.evaluate(f"JO.JOBS.{jid}.preset || []")
            if jid == "j5":
                await pg.click(".bt")
                if "Not yet" not in await pg.inner_text(".bres"): fails.append("j5 preset should be failing")
                await pg.evaluate(CLICK, ".jb [data-node=O1]")
                for _ in range(2):
                    await pg.evaluate("() => { const w = [...document.querySelectorAll('.cchip')].find(c => /L1|center|shell|\\.s|\\.c/.test(c.textContent) && /L1/.test(c.textContent)); w.querySelector('.rm').click(); }")
            for a, b in sol:
                node = await pg.evaluate("(t) => { const j = JO.JOBS['%s']; if (t.includes('~')) { const [r, x] = t.split('~'); const run = j.runs.find(q => q.id === r); return x.endsWith('a') ? run.a : run.b; } if (!t.includes('.')) return 'P'; const id = t.split('.')[0]; return Object.keys(j.devs).find(n => j.devs[n].some(d => d.id === id)); }" % jid, a)
                if await pg.query_selector(".jc") is None or await pg.evaluate("document.querySelector('.jc').getAttribute('aria-label')") != "Inside " + (await pg.evaluate(f"JO.JOBS.{jid}.nodes['{node}'].label")):
                    await pg.evaluate(CLICK, f".jb [data-node={node}]")
                await pg.evaluate(CLICK, f'.jc .hit[data-t="{a}"]'); await pg.evaluate(CLICK, f'.jc .hit[data-t="{b}"]')
            await pg.click(".bt")
            txt = await pg.inner_text(".bres")
            print(f"job {jid} UI wiring:", "PASS" if "PASS" in txt else "FAIL")
            if "PASS" not in txt: fails.append(f"job {jid} UI wiring")


        # ---- Assessment sets ----
        await pg.goto(URL + "#sets"); await pg.wait_for_timeout(400)
        await pg.click(".sub button:nth-child(2)"); await pg.wait_for_timeout(200)
        n = await pg.evaluate("document.querySelectorAll('.asm [data-id]').length")
        bq = await pg.evaluate("[ASM.boq('A'), ASM.boq('B')].map(o => Object.values(o).reduce((a, b) => a + b, 0) > 5)")
        print("sets plan items:", n, "boq ok:", bq)
        if n < 15 or not all(bq): fails.append("sets plan")
        await pg.evaluate("document.querySelector('.asm [data-id=SD1]').dispatchEvent(new MouseEvent('click',{bubbles:true}))")
        if "smoke" not in (await pg.inner_text(".asminfo")).lower(): fails.append("sets info")
        for i in range(1, 6):
            await pg.click(f".sub button:nth-child({i + 1})"); await pg.wait_for_timeout(150)
        await pg.click(".sub button:nth-child(6)"); await pg.click("[data-w=f]")
        await pg.wait_for_selector(".subbody .opt, .subbody button", timeout=3000)


        # ---- Practical run (tool room -> rough-in -> wiring) ----
        CLICKP = "(s) => document.querySelector(s).dispatchEvent(new MouseEvent('click', {bubbles: true}))"
        for setk in ["A", "B"]:
            await pg.goto(URL + "#sets"); await pg.wait_for_timeout(300)
            await pg.click(".sub button:nth-child(1)"); await pg.click(f"[data-k={setk}]")
            await pg.click(".go")
            if "missing" not in await pg.inner_text(".rb"): fails.append(f"set {setk} tool room should block")
            need = await pg.evaluate(f"ASM.needs('{setk}').map(t => t.id)")
            for tid in need: await pg.evaluate(CLICKP, f'[data-p="{tid}"]')
            await pg.click(".go")
            steps = await pg.evaluate(f"ASM.stepsFor('{setk}').map(s => [s.tool, s.tg])")
            for tool, tg in steps:
                await pg.click(f'.tool[data-t="{tool}"]')
                await pg.evaluate(CLICKP, ".asm" if tg == "board" else f'.asm [data-id="{tg}"]')
            ok = await pg.query_selector(".stepcard.ok")
            mist = await pg.inner_text(".dots span")
            print(f"set {setk} practical rough-in:", mist)
            if not ok or "Mistakes: 0" not in mist: fails.append(f"set {setk} rough-in")

        if errs: fails.append("page errors: " + "; ".join(errs))
        await browser.close()

    print("ALL PASS" if not fails else "FAILED: " + ", ".join(fails))
    sys.exit(1 if fails else 0)


asyncio.run(main())
