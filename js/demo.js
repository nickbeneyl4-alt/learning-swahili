// The public demo on GitHub Pages (or ?demo when testing). Claude isn't available there, so visitors get an example conversation
// and can look at the course with sample progress. None of this runs in the real course or in the offline copy.
const DEMO = !window.EMBED && !window.claude && (/\.github\.io$/.test(location.hostname) || new URLSearchParams(location.search).has("demo"));
const DEMO_CHAT = [
  { sw: "Mimi ni Njeri. Unatoka wapi, Alex?", en: "I'm Njeri. Where are you from, Alex?" },
  { me: "Ninatoka Ulaya, lakini sasa mimi kukaa Nairobi." },
  { fix: "Ninatoka Ulaya, lakini sasa ninakaa Nairobi.", why: "Kukaa means \"to live\". For \"I live\", say ninakaa.", sw: "Na wewe unafanya kazi gani?", en: "And what work do you do?" },
  { me: "Siku hizi ninajifunza Kiswahili." },
  { sw: "Ninapika. Karibu jioni!", en: "I'm cooking. Come over this evening!" },
  { me: "Asante sana!" },
  { sw: "Haya, tutaonana.", en: "All right, see you." }];

function demoBar() {
  const at = S.sample, fresh = !Object.keys(S.cards).length && !Object.keys(S.done).length && !Object.keys(S.part).length;
  const btn = at ? `<button class="btn" type="button" id="dz">Start from zero</button>` : fresh ? `<button class="btn" type="button" id="ds">See day 25 with sample progress</button>` : "";
  $("#main").insertAdjacentHTML("afterbegin", `<div class="wrap" style="padding-block:16px"><div class="note"><p><b>This is a demo.</b> ${at ? "You're looking at sample progress, as if 24 days were done." : "Lessons, audio, reviews and drills all work. Conversations with Claude are shown as an example."}</p><div class="row">${btn}<a class="link" style="color:inherit" href="#demo">See an example conversation</a><a class="link" style="color:inherit" href="https://github.com/nickbeneyl4-alt/learning-swahili">See the code</a></div></div></div>`);
  const set = x => { S = x; loadCustom(); save(); viewToday(); scrollTo(0, 0); };
  if ($("#ds")) $("#ds").onclick = () => set(demoState());
  if ($("#dz")) $("#dz").onclick = () => set({ ...blank(), epoch: Date.now() });
}

function demoState() {
  const s = { ...blank(), epoch: Date.now(), sample: 1 }, now = today(), ago = n => Date.now() - n * 864e5;
  ORDER.slice(0, 24).forEach((j, i) => {
    const age = 24 - i; s.done[j] = { t: ago(age) };
    DAYS[j].p.forEach((p, k) => { s.cards["p:" + p[0]] ||= { i: Math.max(1, Math.round(age * .7)), e: 2.3, n: Math.min(5, 1 + Math.floor(age / 4)), x: 0, d: now + (k === 0 && i % 2 ? 0 : 1 + (i * 3 + k) % 9), t: ago(Math.min(age, 1 + k % 3)) }; });
  });
  for (let n = 1; n <= 24; n++) s.log[now - n] = { s: 2700, r: 15 };
  return s;
}

function demoChat() {
  nav("talk");
  const line = (t, i) => t.me ? `<div class="ln me"><small>You</small><b>${esc(t.me)}</b></div>` : `${t.fix ? `<div class="fix"><b>${esc(t.fix)}</b><br>${esc(t.why)}</div>` : ""}<div class="ln"><small>Njeri</small><b>${esc(t.sw)}</b><small>${esc(t.en)}</small><div class="row">${icb("play", "Play", `data-dp="${i}"`)}${icb("slow", "Play slowly", `data-dp="${i}" data-s`)}</div></div>`;
  screen(`<div class="wrap narrow"><h1>A conversation with Njeri</h1><p class="en" style="margin:12px 0 18px">This is a written example. In the full version Claude plays the part live, answers whatever you say and matches your level.</p><div class="dlg">${DEMO_CHAT.map(line).join("")}</div><div class="row" style="margin-top:22px"><a class="btn go" style="text-decoration:none" href="#today">Back to today</a></div></div>`);
  $$("[data-dp]").forEach(b => b.onclick = () => speak(DEMO_CHAT[b.dataset.dp].sw, { voice: "F", slow: "s" in b.dataset }));
  scrollTo(0, 0);
}
