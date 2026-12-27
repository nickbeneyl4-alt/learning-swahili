// Saved progress, audio, microphone. Views are in app.js.
const $ = (q, el = document) => el.querySelector(q), $$ = (q, el = document) => [...el.querySelectorAll(q)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const toast = t => { $("#toast").textContent = t; clearTimeout(toast.t); toast.t = setTimeout(() => $("#toast").textContent = "", 4200); };
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const cap = s => s[0].toUpperCase() + s.slice(1);

// ---- everything you can learn, by id ----
const ITEMS = {};
const POS = []; ORDER.forEach((j, p) => POS[j] = p); // where each lesson stands in the course
ORDER.forEach(i => DAYS[i].p.forEach(([sw, en, note, alt]) => ITEMS["p:" + sw] ||= { id: "p:" + sw, sw, en, note, alt: alt || [], day: i, kind: "p" }));
for (const k in SETS) SETS[k][1].forEach(([sw, en, note, pl, ex, exEn]) => ITEMS["w:" + k + ":" + sw] = { id: "w:" + k + ":" + sw, sw, en, note: [note, pl && "Plural: " + pl].filter(Boolean).join(" "), pl, alt: [], day: ORDER.find(j => (DAYS[j].w || []).includes(k)) ?? -1, kind: "w", set: k, ex: ex && [ex, exEn] });
{ // two Swahili words with the same English: either one is a right answer
  const by = {}; Object.values(ITEMS).forEach(x => (by[x.en.toLowerCase()] ||= []).push(x));
  Object.values(by).forEach(g => g.forEach(x => g.forEach(y => { if (y.sw !== x.sw && !x.alt.includes(y.sw)) x.alt = [...x.alt, y.sw]; }))); }
const packOf = k => SETS[k][1][0][4] ? "w-" + k : "words";
const setIds = k => SETS[k][1].map(w => "w:" + k + ":" + w[0]);

// the example sentence split around the word, if the word stands in it unchanged
const gapOf = it => { if (!it.ex) return null; const t = it.ex[0], i = t.toLowerCase().search(new RegExp("(^|[^a-z'])" + it.sw.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![a-z'])")); if (i < 0) return null; const s = i + (/[a-z]/i.test(t[i]) ? 0 : 1); return [t.slice(0, s), t.slice(s, s + it.sw.length), t.slice(s + it.sw.length)]; };

// ---- look up any word: course words first, then take a verb apart ----
const GLOSS = `kwa|for, by, with, at
meupe|white
meusi|black
ila|except, but
ajili|kwa ajili ya: for the sake of
hali|condition, state
pamoja|together
miiba|thorns
mwa|of
kati|between, in the middle
upande|side
pa|of (places)
kituoni|at the station
kimoja|one
mzima|whole, also healthy
ana|he or she has
yu|is (he, she)
baadhi|some
mara|times, also: suddenly
tamaa|hope, desire
familia|family
kuna|there is, there are
huo|that
nayo|with it, and it
naye|with him or her, and he or she
walio|those who are
jambo|matter, thing
wagonjwa|sick people
matunda|fruit
maridadi|beautiful, stylish
mshangao|surprise
wanakijiji|villagers
umbo|shape
na|and, with
ni|is, are
si|is not
ya|of
wa|of
za|of
la|of (or: no!)
cha|of
vya|of
kwenye|in, on, at
katika|in
kwani|because, or: so?
bali|but rather
hadi|until, up to
kisha|then
halafu|then
ghafla|suddenly
baadaye|later
pia|also
tu|only, just
sana|very
mno|too, far too
tena|again
kama|if, like
au|or
wala|nor
je|marks a question
kwamba|that
kuwa|that, or: to be
ambao|who, which
ambapo|where
jinsi|how, the way
namna|how, the way
huko|there
pale|there
ndani|inside
yule|that person
wale|those people
hao|those people
huyo|that person
ule|that
ile|that, those
lile|that
kile|that
zile|those
vile|those, or: like that
hii|this
hiyo|that
hilo|that
hili|this
hiki|this
hizi|these
siku|day
jina|name
mama|mother
mamangu|my mother
baba|father
mke|wife
bwana|Mr, husband
bi|Ms
mmoja|one
moja|one
yeye|he, she
mimi|I, me
wewe|you
sisi|we, us
wao|they
nyote|all of you
sote|all of us
yote|all
zote|all
wote|all
wengi|many
nyingi|many
mengi|many
mingi|many
jingi|much
kila|every
wenzake|their companions
kwao|to their home
kwenda|to go
zake|his, her
fremu|frame
mpini|handle
madoa|spots
sare|uniform
kituo|station, stop
njaa|hunger
sofa|sofa
bluu|blue
mashamba|farms, fields
upinde|rainbow, also a bow
mayowe|shouts
angani|in the sky
mfereji|tap, ditch
kisima|well
tawi|branch
foleni|queue
shida|problem, trouble
jozi|pair
usiku|night
msisimko|excitement
helikoputa|helicopter
tofaa|apple
wauzaji|sellers
kondakta|conductor
wachuuzi|hawkers
abiria|passengers
tuzo|prize
miche|seedlings
ulimwengu|the world
kivuli|shade
masomo|studies
giza|darkness
mkeka|mat
vipepeo|butterflies
shauku|eagerness
bibi|grandmother
wajukuu|grandchildren
uvuvi|fishing
ugomvi|quarrelling
runinga|television
kucha|claws, nails; also dawn`;
const POSS = { angu: "my", ako: "your", ake: "his, her, its", etu: "our", enu: "your (all of you)", ao: "their" };
let LEX = null; const lex = () => { if (LEX) return LEX; LEX = { w: {}, v: [] }; const put = (k, x) => { k = k.toLowerCase(); LEX.w[k] ||= x; };
  Object.values(ITEMS).filter(x => x.kind === "w").forEach(x => { put(x.sw, x); if (x.pl) put(x.pl, { ...x, sw: x.pl, en: x.en + " (plural)" }); if (/^kw?[ue]?[a-z]+$/.test(x.sw) && /^to /.test(x.en)) { const st = x.sw === "kwenda" ? "enda" : x.sw.replace(/^ku/, ""); if (st.length > 1) LEX.v.push([st, x]); } });
  GLOSS.split("\n").forEach(l => { const [sw, en] = l.split("|"); put(sw, { sw, en }); }); VERBS.forEach(v => { const x = { sw: v[0] === "enda" ? "kwenda" : "ku" + v[0], en: "to " + v[1] }; if (!LEX.v.some(y => y[0] === v[0])) LEX.v.push([v[0], x]); put(x.sw, x); });
  DAYS.flatMap(d => d.p).filter(p => !/\s/.test(p[0].trim())).forEach(p => put(p[0].replace(/[.,!?]/g, ""), { sw: p[0], en: p[1] })); [["jali", "to care, to mind"], ["taja", "to mention, to name"], ["chelewa", "to be late"], ["angalia", "to look at"], ["waza", "to think"], ["karibia", "to come close"], ["wasili", "to arrive"], ["kimbilia", "to run to"], ["toroka", "to run away"], ["wasiliana", "to communicate"], ["chuma", "to pick (fruit)"], ["andamana", "to go along with"], ["sinzia", "to doze"], ["kumbatia", "to hug"], ["geukia", "to turn to"], ["amsha", "to wake someone"], ["leta", "to bring"]].forEach(([st, en]) => { if (!LEX.v.some(y => y[0] === st)) LEX.v.push([st, { sw: "ku" + st, en }]); }); LEX.v.sort((a, b) => b[0].length - a[0].length); return LEX; };
const PRE = /^(?:ha|si|hu)?(?:ni|u|a|tu|mw|m|wa|w|i|li|ki|vi|zi|ya|y|ku|pa|mu)?(?:na|li|ta|taka|me|mesha|ka|ki|ja|nge|singe|si|sipo|ku|po)*(?:ye|o|cho|lo|yo|vyo|zo|po|mo)?(?:kw|ku)?(?:ni|ku|mw|mu|m|tu|wa|i|u|ki|vi|li|zi|ya|ji)?$/;
function lookup(word) { const w = word.toLowerCase().replace(/[^a-z']/g, ""), L = lex(); if (!w) return null; if (L.w[w]) return { exact: true, x: L.w[w] };
  for (const [st, x] of L.v) { const base = st.slice(0, -1), last = st.slice(-1), ends = last === "a" ? ["a", "e", "i", "eni"] : [last, last + "ni"]; for (const e of ends) if ((st.length > 2 || w.length < 9) && w.endsWith(base + e) && PRE.test(w.slice(0, w.length - base.length - e.length)) && (st.length > 2 || /(na|li|ta|me|ka|ki|nge|ku|si|ha|hu)/.test(w.slice(0, -2)))) return { x }; }
  const m = w.match(/^(?:w|y|z|l|ch|vy|kw|mw|p)(angu|ako|ake|etu|enu|ao)$/); if (m) return { exact: true, x: { sw: w, en: POSS[m[1]] } };
  const n = w.replace(/ni$/, ""); if (n !== w && L.w[n]) return { x: L.w[n], place: true };
  for (const a of ADJ.map(a => a[0])) if (w.endsWith(a) && w.length - a.length < 4) return { x: { sw: "-" + a, en: ADJ.find(b => b[0] === a)[1] } };
  return null; }

// ---- saved state ----
const KEY = "sokoni-1", today = () => dayNo();
const blank = () => ({ epoch: 0, prefs: { name: "", leave: "", t: 0 }, start: today(), cards: {}, done: {}, part: {}, fav: {}, custom: [], log: {}, price: {}, read: {}, journal: {}, games: {}, run: null, chat: null });
let S = blank();
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch {}
const loadCustom = () => S.custom.filter(c => !c.off).forEach(c => ITEMS["c:" + c.sw] = { id: "c:" + c.sw, sw: c.sw, en: c.en, note: c.note || "", alt: [], day: -1, kind: "c", ex: c.ex });
loadCustom();
const bestGames = (x = {}, y = {}) => { const o = { ...x }; for (const k in y) o[k] = o[k] ? { best: Math.max(o[k].best, y[k].best), n: Math.max(o[k].n, y[k].n), t: Math.max(o[k].t, y[k].t) } : y[k]; return o; };
function merge(a, b) { // two devices: keep the newest of each thing
  if ((a.epoch || 0) !== (b.epoch || 0)) return (a.epoch || 0) > (b.epoch || 0) ? a : b;
  const newest = (x = {}, y = {}) => { const o = { ...x }; for (const k in y) if (!o[k] || (y[k].t || 0) > (o[k].t || 0)) o[k] = y[k]; return o; };
  const part = { ...a.part }; for (const k in b.part || {}) part[k] = { m: { ...part[k]?.m, ...b.part[k].m }, t: Math.max(part[k]?.t || 0, b.part[k].t || 0) };
  const log = { ...a.log }; for (const k in b.log) { const p = log[k] || {}, q = b.log[k]; log[k] = { s: Math.max(p.s || 0, q.s || 0), r: Math.max(p.r || 0, q.r || 0), p: Math.max(p.p || 0, q.p || 0), c: Math.max(p.c || 0, q.c || 0), l: Math.max(p.l || 0, q.l || 0), w: Math.max(p.w || 0, q.w || 0), d: Math.max(p.d || 0, q.d || 0), g: Math.max(p.g || 0, q.g || 0) }; }
  return { ...blank(), ...a, start: Math.min(a.start, b.start), prefs: (b.prefs?.t || 0) > (a.prefs?.t || 0) ? b.prefs : a.prefs, cards: newest(a.cards, b.cards), done: newest(a.done, b.done), part, fav: newest(a.fav, b.fav), log,
    custom: Object.values(newest(Object.fromEntries(a.custom.map(c => [c.sw, c])), Object.fromEntries(b.custom.map(c => [c.sw, c])))), price: newest(a.price, b.price), read: newest(a.read, b.read), journal: newest(a.journal, b.journal), games: bestGames(a.games, b.games), run: (b.run?.t || 0) > (a.run?.t || 0) ? b.run : a.run, chat: a.chat };
}
const Cloud = { ref: null, busy: false, again: false, timer: 0,
  async start(onChange) { try {
      const c = window.claude; if (!c?.use) return;
      const [db, user] = await Promise.all([c.use("db"), c.use("user")]); if (!db || !user) return;
      const id = await user.id(); if (!id) return;
      const ref = db.doc("data/users/" + id + "/progress"), snap = await ref.get();
      if (snap.metadata?.fromCache) return;            // never judge what's saved from a cached answer
      if (snap.exists) { S = merge(S, JSON.parse(snap.data().json)); loadCustom(); local(); onChange(); }
      Cloud.ref = ref; Cloud.push();
    } catch (e) { console.warn("Sync unavailable", e?.code || e); } },
  push() { clearTimeout(Cloud.timer); if (Cloud.ref) Cloud.timer = setTimeout(Cloud.write, 2500); },
  async write() { if (Cloud.busy) { Cloud.again = true; return; } Cloud.busy = true;
    try { const snap = await Cloud.ref.get(); if (!snap.metadata?.fromCache) { if (snap.exists) { S = merge(S, JSON.parse(snap.data().json)); loadCustom(); local(); } const { chat, ...rest } = S; await Cloud.ref.set({ json: JSON.stringify(rest), at: Date.now() }); } } catch (e) { console.warn("Save to cloud failed", e?.code || e); }
    Cloud.busy = false; if (Cloud.again) { Cloud.again = false; Cloud.push(); } } };
const local = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
let lastAct = 0;
function save() { const now = Date.now(), L = logToday(); if (lastAct) L.s = (L.s || 0) + Math.min(45, (now - lastAct) / 1000); lastAct = now; local(); Cloud.push(); }
const logToday = () => S.log[today()] ||= { s: 0, r: 0, p: 0, c: 0, l: 0 };
const nextLesson = () => ORDER.find(j => !S.done[j]) ?? DAYS.length; // DAYS.length means all finished
const daysLeft = () => S.prefs.leave ? Math.round((new Date(S.prefs.leave + "T12:00") - new Date(new Date().toDateString() + " 12:00")) / 864e5) : null;
const gapCap = () => { const d = daysLeft(); return d > 0 ? Math.max(2, Math.min(12, Math.round(d / 2))) : 60; }; // see everything again before the flight
const dueIds = () => Object.keys(S.cards).filter(id => ITEMS[id] && S.cards[id].d <= today()).sort((a, b) => S.cards[a].d - S.cards[b].d || S.cards[a].i - S.cards[b].i);
function gradeCard(id, g) { S.cards[id] = { ...grade(S.cards[id], g, today(), gapCap()), t: Date.now() }; }
function addCard(id, missed) { if (!S.cards[id]) S.cards[id] = { i: 1, e: 2.3, n: missed ? 0 : 1, x: 0, d: today() + (missed ? 0 : 1), t: Date.now() }; }

// ---- audio: recorded clips first, then the in-browser voice, then the device's own ----
const Sound = { el: new Audio(), packs: {}, seq: 0, url: null };
const SILENCE = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEAIlYAAESsAAACABAAZGF0YQQAAAAAAA==";
addEventListener("pointerdown", () => { if (!Sound.on) { Sound.on = true; Sound.el.src = SILENCE; Sound.el.play().catch(() => {}); } }, { once: true, capture: true });
const pack = n => Sound.packs[n] ||= (window.EMBED ? Promise.resolve(Uint8Array.from(atob(EMBED[n]), c => c.charCodeAt(0)).buffer) : fetch("audio/" + n + ".mp3").then(r => { if (!r.ok) throw r.status; return r.arrayBuffer(); })).catch(e => { delete Sound.packs[n]; throw e; });
const FEMALE = /^(mama|wanjiku|fatuma|achieng|mercy|dr\. amina|amina|cashier|a cashier|clerk|njeri|akinyi|nurse)/i;
const voiceOf = who => !who || who === "me" ? "" : FEMALE.test(who) ? "F" : "M";
const clipFor = (t, v) => CLIPS[v + "|" + t] || CLIPS[t];
function stopSound() { Sound.seq++; Sound.el.pause(); try { speechSynthesis.cancel(); } catch {} Sound.end?.(); }
function playBlob(blob, rate, my) { return new Promise(res => { const a = Sound.el; if (my !== Sound.seq) return res(false); if (Sound.url) URL.revokeObjectURL(Sound.url);
  Sound.url = URL.createObjectURL(blob); const end = ok => { a.onended = a.onerror = null; Sound.end = null; res(ok); }; Sound.end = () => end(false);
  a.onended = () => end(true); a.onerror = () => end(false); a.src = Sound.url; a.preservesPitch = true; a.defaultPlaybackRate = a.playbackRate = rate; a.play().catch(() => end(false)); }); }
// Resolves true once spoken. opt: {slow, fast, voice}
async function speak(text, opt = {}) {
  stopSound(); const my = ++Sound.seq, rate = opt.slow ? .68 : opt.fast ? 1.25 : 1, c = clipFor(text, opt.voice || "");
  if (c) try { const b = await pack(c[0]); return await playBlob(new Blob([b.slice(c[1], c[1] + c[2])], { type: "audio/mpeg" }), rate, my); } catch { toast("Couldn't load the audio. Check your connection and tap again."); return false; }
  if (Voice.state === "ready") try { return await playBlob(await Voice.say(text, opt.voice), rate, my); } catch {}
  const v = window.speechSynthesis && speechSynthesis.getVoices().find(v => /^sw/i.test(v.lang));
  if (v && my === Sound.seq) return new Promise(r => { const u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = v.lang; u.rate = opt.slow ? .6 : .9; u.onend = () => r(true); u.onerror = () => r(false); speechSynthesis.speak(u); });
  return false;
}
const canSpeak = t => !!clipFor(t, "") || Voice.state === "ready" || !!(window.speechSynthesis && speechSynthesis.getVoices().some(v => /^sw/i.test(v.lang)));

// ---- the voice that can say anything (Piper model, runs on this device) ----
const Voice = { state: "off", got: 0, total: 43170000, jobs: {}, n: 0, cb: null,
  async bytes(name) { const r = await fetch("voice/" + name); if (!r.ok) throw new Error("HTTP " + r.status); if (!r.body) { const b = new Uint8Array(await r.arrayBuffer()); Voice.got += b.length; return b; }
    const rd = r.body.getReader(), parts = []; let n = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; Voice.got += value.length; Voice.cb?.(); }
    const o = new Uint8Array(n); let p = 0; for (const x of parts) { o.set(x, p); p += x.length; } return o; },
  async load() { if (Voice.state === "loading" || Voice.state === "ready" || window.EMBED) return; Voice.state = "loading"; Voice.got = 0; Voice.cb?.();
    try { const [a, b, w] = await Promise.all([Voice.bytes("model00.bin"), Voice.bytes("model01.bin"), Voice.bytes("ort.wasm")]);
      const m = new Uint8Array(a.length + b.length); m.set(a); m.set(b, a.length);
      Voice.w = new Worker("voice/worker.js"); Voice.w.onerror = e => { Object.values(Voice.jobs).forEach(j => j[1](e)); Voice.jobs = {}; };
      Voice.w.onmessage = ({ data }) => { const j = Voice.jobs[data.id]; delete Voice.jobs[data.id]; if (j) data.error ? j[1](new Error(data.error)) : j[0](data); };
      await Voice.ask({ load: m.buffer, wasm: w.buffer }, [m.buffer, w.buffer]); Voice.state = "ready"; try { localStorage.setItem("sokoni-voice", "1"); } catch {}
    } catch (e) { console.warn("Voice failed", e?.message || e); Voice.state = "failed"; } Voice.cb?.(); },
  ask(m, tr) { return new Promise((a, b) => { m.id = ++Voice.n; Voice.jobs[m.id] = [a, b]; Voice.w.postMessage(m, tr || []); }); },
  async say(text, voice) { const k = { F: 1.17, M: .9 }[voice] || 1, { wave } = await Voice.ask({ text, slow: 1.1 * k }), n = wave.length, b = new DataView(new ArrayBuffer(44 + n * 2)), sr = Math.round(22050 * k);
    const s = (o, t) => [...t].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0))); s(0, "RIFF"); b.setUint32(4, 36 + n * 2, true); s(8, "WAVEfmt "); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, sr, true); b.setUint32(28, sr * 2, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); s(36, "data"); b.setUint32(40, n * 2, true);
    for (let i = 0; i < n; i++) b.setInt16(44 + i * 2, Math.max(-1, Math.min(1, wave[i])) * 32767, true); return new Blob([b], { type: "audio/wav" }); } };

// ---- microphone ----
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const Mic = { ok: !!SR, rec: !!(window.MediaRecorder && navigator.mediaDevices?.getUserMedia), live: null };
const micWhy = { "not-allowed": "The microphone isn't available here. Open this page in Chrome or Edge and allow the microphone.", "service-not-allowed": "Voice checking isn't available here. Open this page in Chrome or Edge.", "audio-capture": "No microphone found.", "language-not-supported": "This browser can't recognise Swahili. Use Chrome or Edge, or record yourself and compare.", "network": "Voice checking needs an internet connection.", "no-speech": "I didn't hear anything. Tap and speak right away." };
function listen(onText, onEnd) { // onText(text, final); onEnd(problem or null). Tap again to stop.
  if (Mic.live) { Mic.live.stop(); return; }
  stopSound(); const r = new SR(); r.lang = "sw-KE"; r.interimResults = true; r.maxAlternatives = 1; let bad = null, got = "";
  r.onresult = e => { got = [...e.results].map(x => x[0].transcript).join(" ").trim(); onText(got, e.results[e.results.length - 1].isFinal); };
  r.onerror = e => { bad = e.error; }; r.onend = () => { Mic.live = null; if (bad === "not-allowed" || bad === "service-not-allowed" || bad === "language-not-supported") Mic.ok = false; onEnd(bad && bad !== "aborted" && !got ? micWhy[bad] || "Voice checking stopped. Try again." : null, got); };
  Mic.live = r; try { r.start(); } catch { Mic.live = null; onEnd(micWhy["not-allowed"], ""); }
}
async function record(onState) { // record yourself, then hear it back
  if (Mic.tape) { Mic.tape.stop(); return; }
  stopSound(); try { const st = await navigator.mediaDevices.getUserMedia({ audio: true }), m = new MediaRecorder(st), bits = []; Mic.tape = m;
    m.ondataavailable = e => bits.push(e.data); m.onstop = () => { Mic.tape = null; st.getTracks().forEach(t => t.stop()); clearTimeout(m.t); onState("done", new Blob(bits, { type: m.mimeType })); };
    m.start(); m.t = setTimeout(() => m.state === "recording" && m.stop(), 9000); onState("on"); } catch (e) { Mic.rec = false; onState("no", e?.name === "NotFoundError" ? micWhy["audio-capture"] : micWhy["not-allowed"]); }
}
