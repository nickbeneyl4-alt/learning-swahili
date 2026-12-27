// Walks whole lessons by pressing the one big button, answering from the course data
const { chromium } = require('playwright');
const OUT = process.argv[2], GROUPS = process.argv[3] ? JSON.parse(process.argv[3]) : [[0, 3, 12], [21, 65, 67], [16, 4, 5], [22, 24, 30], [36, 44, 53], [59, 73, 25]];
const errs = [];
let b;
async function open() {
  const c = await b.newContext({ viewport: { width: 390, height: 844 } }), p = await c.newPage();
  p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:8123/index.html');
  await p.waitForTimeout(400);
  await p.evaluate(() => { speak = async () => { await new Promise(r => setTimeout(r, 5)); return true; }; });
  return p;
}
async function run(p, shots) {
  const kinds = {}; let n = 0, stops = 0;
  for (; n < 400; n++) {
    const q = await p.evaluate(() => S.run && document.querySelector('#stage') ? { q: S.run.q[S.run.i], d: S.run.d } : { btn: document.querySelector('.foot .btn')?.textContent || '' });
    if (!q.q) {
      stops++;
      if (!q.btn.startsWith('Go on to step')) break;
      if (stops === 1 && shots) await p.screenshot({ path: OUT + '/n_stepdone.png' });
      await p.click('#nx'); await p.waitForTimeout(50); continue;
    }
    const [t, id] = q.q, wrong = n % 9 === 4;
    kinds[t] = (kinds[t] || 0) + 1;
    if (shots && kinds[t] === 1) { await p.waitForTimeout(120); await p.screenshot({ path: OUT + '/n_' + t + '.png' }); }
    const pair = await p.evaluate(([t, id, d]) => t === 'drill' ? [DAYS[d].d[id][1], ''] : t.startsWith('ex') && id != null ? DEEP[d].e[id] : t === 'mq' ? ['', DEEP[d].q[id][1]] : ITEMS[id] ? [ITEMS[id].sw, ITEMS[id].en] : ['', ''], [t, id, q.d]);
    const pick = () => p.evaluate(([g, w]) => { const o = [...document.querySelectorAll('.opt')]; o.find(x => (x.textContent === g) !== w).click(); return o.length; }, [pair[1], wrong]);
    if (['intro', 'in', 'words', 'rule', 'exs', 'tip', 'dlg', 'mtext', 'listen'].includes(t)) {
      if (t === 'listen') { await p.click('#all'); await p.waitForFunction(() => document.querySelector('#all').textContent === 'Play it again', null, { timeout: 9000 }); }
      await p.click('#nx');
    } else if (['hear', 'exhear', 'mq'].includes(t)) {
      if (await pick() < 3) errs.push('few options ' + id);
      await p.click('#nx');
    } else if (t === 'say') { await p.click('#nx'); await p.click(wrong ? '#n0' : '#n1');
    } else if (t === 'type' || t === 'drill') {
      await p.fill('#ans', wrong ? 'xx' : pair[0]); await p.click('#nx');
      const good = await p.evaluate(() => document.querySelector('.fb').className === 'fb');
      if (good === wrong) errs.push('type grading ' + pair[0]);
      await p.click('#nx');
    } else if (t === 'tiles' || t === 'extiles') {
      const bad = await p.evaluate(a => { for (const x of a.replace(/[.,!?…":]/g, '').split(/\s+/).filter(Boolean)) { const k = [...document.querySelectorAll('#pool .tile:not(.used)')].find(z => z.textContent.toLowerCase() === x.toLowerCase()); if (!k) return x; k.click(); } return ''; }, pair[0]);
      if (bad) errs.push('tile missing ' + bad);
      await p.click('#nx');
      if (await p.evaluate(() => document.querySelector('.fb').className !== 'fb')) errs.push('tiles ' + pair[0]);
      await p.click('#nx');
    } else if (t === 'role' || t === 'mrole') {
      for (let k = 0; k < 60; k++) {
        await p.waitForSelector('#ft #nx', { timeout: 9000 });
        const f = await p.evaluate(() => { const z = document.querySelector('#ft #nx'), s = z.textContent; z.click(); return s; });
        if (f === 'Finish') break;
        await p.waitForTimeout(15);
      }
    } else if (t === 'you') {
      await p.click('#nx');
      if (shots && kinds.you === 1) { await p.waitForTimeout(100); await p.screenshot({ path: OUT + '/n_you2.png' }); }
      await p.click('#nx');
    } else { errs.push('unknown ' + t); break; }
    await p.waitForTimeout(8);
  }
  return n + ' screens ' + JSON.stringify(kinds);
}
async function first() {
  const p = await open();
  await p.click('#big'); await p.waitForTimeout(100);
  console.log('day 1', await run(p, true));
  await p.screenshot({ path: OUT + '/n_daydone.png' });
  console.log(await p.evaluate(() => JSON.stringify({ done: S.done, part: S.part, cards: Object.keys(S.cards).length })));
  await p.click('#hm'); await p.waitForTimeout(100); await p.screenshot({ path: OUT + '/n_after.png', fullPage: true });
  await p.evaluate(() => { for (const k in S.cards) S.cards[k].d = today(); save(); location.hash = 'review'; });
  await p.waitForTimeout(200); await p.click('#nx'); await p.click('[data-g="2"]');
  for (const h of ['learn-lessons', 'talk', 'phrasebook']) { await p.evaluate(h => { location.hash = h; }, h); await p.waitForTimeout(200); await p.screenshot({ path: OUT + '/n_' + h + '.png' }); }
}
async function group(a) {
  const p = await open();
  for (const d of a) {
    await p.evaluate(d => { S.run = null; location.hash = 'lesson-' + (d + 1); }, d);
    await p.waitForTimeout(80); await p.click('#big'); await p.waitForTimeout(80);
    const r = await run(p, false);
    console.log('lesson', d + 1, await p.evaluate(d => !!S.done[d], d) ? 'finished' : 'NOT FINISHED', r.split(' ')[0]);
  }
}
(async () => {
  b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  await Promise.all([first(), ...GROUPS.map(group)].map(x => x.catch(e => errs.push('FAIL ' + e.message.slice(0, 400)))));
  console.log('errors', [...new Set(errs)]);
  await b.close();
})();
