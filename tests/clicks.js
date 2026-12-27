// Presses every visible control on every page, each time from a fresh copy of that page, and reports anything that breaks.
// Usage: node tests/clicks.js [part] [parts]   Needs Playwright and the local server.
const { chromium } = require("playwright"); const part = +(process.argv[2] || 0), parts = +(process.argv[3] || 1);
const U = "http://localhost:8123/index.html";
(async () => {
  const b = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] }), errs = new Set(), dead = {}, empty = []; let clicks = 0;
  const c = await b.newContext({ viewport: { width: 390, height: 844 } });
  await c.addInitScript(() => { // a stand-in for Claude, and progress from the middle of the course
    const sample = async () => ({ text: "" }); sample.json = async t => { const q = JSON.stringify(t); return /"better":"my answer/.test(q) ? { ok: false, better: "Mimi ni Alex.", en: "I'm Alex.", why: "Use ni." } : /"why":"\.\.\."/.test(q) ? { why: "Because." } : { sw: "Habari?", en: "How are you?", fix: { better: "Nzuri.", en: "Good.", why: "Say it like this." }, hint: { sw: "Nzuri", en: "Good" }, done: false }; };
    window.claude = { use: async k => k === "sample" ? sample : null }; });
  const p = await c.newPage(); let at = "";
  p.on("pageerror", x => errs.add(at + " :: " + x.message)); p.on("console", m => { if (m.type() === "error" && !/ERR_|Failed to load/.test(m.text())) errs.add(at + " :: console " + m.text()); });
  p.on("response", r => { if (r.status() >= 400) errs.add(at + " :: " + r.status() + " " + r.url()); }); p.on("dialog", d => d.dismiss());
  await p.goto(U); await p.waitForSelector("#big");
  const seed = () => p.evaluate(() => { S = { ...blank(), epoch: Date.now() }; ORDER.slice(0, 30).forEach((j, i) => { S.done[j] = { t: Date.now() - (31 - i) * 864e5 }; DAYS[j].p.slice(0, 5).forEach((x, k) => S.cards["p:" + x[0]] = { i: 3, e: 2.3, n: 2, x: 0, d: today() - (k ? -k : 0), t: Date.now() - 2 * 864e5 }); }); S.custom = []; stopSound(); document.querySelectorAll("dialog[open]").forEach(d => d.close()); });
  const sel = "button, a[href], summary, select, [role=button], input[type=checkbox], input[type=radio]";
  const list = () => p.evaluate(s => [...document.querySelectorAll(s)].filter(x => x.offsetParent && !x.disabled).map((x, i) => (x.getAttribute("aria-label") || x.innerText || x.tagName).trim().replace(/\s+/g, " ").slice(0, 50)), sel);
  let pages = await p.evaluate(() => ["today", "learn-lessons", "learn-words", "learn-stories", "learn-mine", "learn-other", "review", "talk", "write", "phrasebook", "drills",
    ...(window.PRACTICE ? Object.keys(PRACTICE) : ["price", "dict", "free", "verb", "agr", "clock", "sound"]).map(x => "drills-" + x), ...STORIES.map(s => "story-" + s.id), ...Object.keys(SETS).map(k => "words-" + k),
    ...ORDER.map(j => "lesson-" + (j + 1)), ...[0, 5, 20, 40, 73].map(i => ORDER[i]).flatMap(j => ["phrases", "words", "how", "talk", "more", "you"].filter(k => k !== "words" || DAYS[j].w?.length).map(k => `lesson-${j + 1}-${k}`)), "chat-3"]);
  pages = pages.filter((_, i) => i % parts === part);
  const open = async h => { await seed(); await p.evaluate(h => { if (location.hash === "#" + h) route(); else location.hash = h; }, h); await p.waitForTimeout(25); };
  const state = () => p.evaluate(() => location.hash + document.body.innerHTML.length + [...document.querySelectorAll("[aria-pressed],[open]")].map(x => x.getAttribute("aria-pressed") + x.open).join() + scrollY + document.querySelector("#toast").textContent + [...document.querySelectorAll("#main input, #main textarea")].map(x => x.value).join() + document.body.innerText);
  for (const h of pages) { at = h; await open(h); const L = await list(); if ((await p.innerText("#main")).trim().length < 20) empty.push(h);
    const many = {}; // pages with long lists of the same thing: press the first few of each kind
    const kinds = await p.evaluate(s => [...document.querySelectorAll(s)].filter(x => x.offsetParent && !x.disabled).map(x => x.closest("nav") ? "nav" : x.tagName + x.className.replace(/done|now|on/g, "") + [...x.attributes].filter(a => a.name.startsWith("data-")).map(a => a.name) + (x.id || "")), sel);
    for (let i = 0; i < L.length; i++) { const k = kinds[i]; if (k === "nav" && h !== "today") continue; many[k] = (many[k] || 0) + 1; if (many[k] > (/chip/.test(k) ? 12 : 3)) continue; at = h + " > " + L[i];
      await open(h); const before = await state(); const ok = await p.evaluate(([s, i]) => { const x = [...document.querySelectorAll(s)].filter(x => x.offsetParent && !x.disabled)[i]; if (!x) return false; window.__snd = 0; const o = window.__play || (window.__play = HTMLMediaElement.prototype.play); HTMLMediaElement.prototype.play = function () { window.__snd++; return o.call(this); }; if (x.target === "_blank" || /^https?:/.test(x.getAttribute("href") || "")) return "ext"; x.click(); return true; }, [sel, i]);
      if (!ok || ok === "ext") continue; clicks++; await p.waitForTimeout(20); let after = await state(); if (after === before) { await p.waitForTimeout(260); after = await state(); if (after === before && !(await p.evaluate(() => window.__snd))) (dead[L[i]] ||= new Set()).add(h); }
      if ((await p.innerText("body")).match(/undefined|NaN|\[object/)) errs.add(at + " :: shows undefined/NaN"); } }
  console.log(JSON.stringify({ part, pages: pages.length, clicks, empty, errs: [...errs].slice(0, 40), dead: Object.fromEntries(Object.entries(dead).map(([k, v]) => [k, [...v].slice(0, 4)])) }, null, 1)); await b.close();
})().catch(e => { console.log("FAIL", e.message); process.exit(1); });
