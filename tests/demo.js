// The public demo. Usage: node tests/demo.js [address] [folder for pictures]
const { chromium } = require("playwright"), assert = require("assert");
const U = process.argv[2] || "http://localhost:8123/index.html", D = process.argv[3];
(async () => {
  const b = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } }), e = [];
  p.on("pageerror", x => e.push(x.message)); p.on("response", r => { if (r.status() >= 400) e.push(r.status() + " " + r.url()); });
  const shot = n => D && p.screenshot({ path: `${D}/demo_${n}.png` }), wide = () => p.evaluate(() => document.documentElement.scrollWidth > innerWidth), text = () => p.innerText("#main");
  const go = async h => { await p.evaluate(h => { location.hash = h; }, h); await p.waitForTimeout(120); };
  await p.goto(U + "?demo"); await p.waitForSelector("#ds"); await shot("start"); assert(!await wide());
  await p.click("#ds"); await p.waitForSelector("#dz"); const t = await text(); assert(/Day 25/.test(t) && /24\s*of 84/.test(t) && /waiting/.test(t), t.slice(0, 900)); await shot("day25");
  await p.reload(); await p.waitForSelector("#dz");
  await p.click("text=See an example conversation"); await p.waitForSelector("[data-dp]"); assert(!await wide()); await shot("chat");
  assert.deepEqual(await p.evaluate(() => DEMO_CHAT.filter(x => x.sw && !clipFor(x.sw, "F")).map(x => x.sw)), []);
  await p.click("[data-dp]"); await p.waitForTimeout(700);
  for (const h of ["chat-61", "chat-3"]) { await go(h); assert(/written example/.test(await text())); }
  await go("talk"); await p.click("#free"); await p.waitForTimeout(120); assert(/written example/.test(await text()));
  await go("review"); assert(!/Nothing here yet/.test(await text())); await shot("review");
  await go("today"); await p.click("#dz"); await p.waitForSelector("#ds"); assert(/Start here/.test(await text()));
  const q = await b.newPage(); await q.goto(U); await q.waitForSelector("#big"); const pub = new URL(U).hostname.endsWith(".github.io"); assert.equal(!!await q.$("#ds"), pub, pub ? "the public page must show the demo bar" : "the demo bar must not show in the real course");
  assert.deepEqual(e, []); console.log("DEMO PASS"); await b.close();
})().catch(e => { console.log("FAIL", e.message); process.exit(1); });
