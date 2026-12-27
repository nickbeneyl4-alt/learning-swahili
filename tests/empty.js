// Buttons pressed with an empty box must say what's missing, and the bottom menu must never cover the end of a page.
const { chromium } = require("playwright"), assert = require("assert"); const D = process.argv[2];
(async () => { const b = await chromium.launch(), p = await (await b.newContext({ viewport: { width: 390, height: 800 }, colorScheme: D ? "dark" : "light" })).newPage(); p.setDefaultTimeout(5000); const errs = []; p.on("pageerror", x => errs.push(x.message));
  const go = async h => { await p.evaluate(h => { location.hash = h; }, h); await p.waitForTimeout(80); };
  await p.goto("http://localhost:8123/index.html"); await p.waitForSelector("#big"); await p.evaluate(() => { Sound.on = false; ORDER.slice(0, 9).forEach(j => { S.done[j] = { t: 1 }; }); });
  await go("write"); await p.click("#wg"); assert(/first/.test(await p.innerText("#wr")));
  await go("drills-dict"); await p.click("#dn"); assert(/Type what you heard/.test(await p.innerText("#fb")));
  for (const h of ["today", "learn-lessons", "learn-words", "learn-stories", "learn-mine", "learn-other", "review", "talk", "write", "drills", "phrasebook", "words-family2"]) { await go(h); if (await p.evaluate(() => document.body.classList.contains("focus"))) continue;
    const [end, top] = await p.evaluate(() => { scrollTo(0, 1e6); return [document.querySelector("#main").getBoundingClientRect().bottom, document.querySelector("#nav").getBoundingClientRect().top]; }); assert(end <= top + 1, `${h}: page ends under the menu (${end} > ${top})`);
    if (D && /today|other|^drills$/.test(h)) { await p.evaluate(() => scrollTo(0, 0)); await p.screenshot({ path: `${D}/e_${h}.png`, fullPage: h !== "drills" }); } }
  await go("drills-nonsense"); assert(/Word games/.test(await p.innerText("#main")));
  await p.evaluate(() => { setIds("family2").forEach(id => addCard(id)); }); await go("words-family2"); await p.click("[data-quiz]"); await p.waitForSelector("[data-o]"); assert.equal(await p.evaluate(() => G.from), "family2");
  for (const [g, h] of [["drills-sort", "sort"], ["drills-match", "match"]]) { await go(g); if (D) await p.screenshot({ path: `${D}/e_${h}.png` }); }
  const m = await p.evaluate(() => { const a = blank(), c = blank(); a.games = { quiz: { best: 70, n: 4, t: 1 } }; c.games = { quiz: { best: 90, n: 1, t: 2 }, odd: { best: 50, n: 1, t: 2 } }; return [merge(a, c).games, merge(c, a).games]; }); assert.deepEqual(m[0], m[1]); assert.deepEqual(m[0].quiz, { best: 90, n: 4, t: 2 });
  assert.deepEqual(errs, []); console.log("EMPTY AND LAYOUT PASS"); await b.close(); })().catch(e => { console.log("FAIL", e.message.slice(0, 400)); process.exit(1); });
