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
ROUTES = ["home", "basic", "common", "core", "mock", "hazards", "loto", "ppe", "ohs", "people", "tools",
          "measure", "drawings", "quality", "terminate", "booth", "rough", "wiring", "panel", "oral"]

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

        await mcq(); await pick("ppe"); await pick("tools"); await mcq(); await seq("pvc")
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

        if errs: fails.append("page errors: " + "; ".join(errs))
        await browser.close()

    print("ALL PASS" if not fails else "FAILED: " + ", ".join(fails))
    sys.exit(1 if fails else 0)


asyncio.run(main())
