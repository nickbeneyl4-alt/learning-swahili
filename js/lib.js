// Swahili engine: numbers, verb building, answer checking, review scheduling. No page code here, so it can be tested in Node.
const ONES = ["sifuri","moja","mbili","tatu","nne","tano","sita","saba","nane","tisa"];
const TENS = ["","kumi","ishirini","thelathini","arobaini","hamsini","sitini","sabini","themanini","tisini"];
function numSw(n) {                       // 0 to 99,999, read the way prices are read
  if (n < 10) return ONES[n];
  if (n < 100) return TENS[n / 10 | 0] + (n % 10 ? " na " + ONES[n % 10] : "");
  const parts = [];
  if (n >= 1000) { parts.push("elfu " + numSw(n / 1000 | 0)); n %= 1000; }
  if (n >= 100) { parts.push("mia " + ONES[n / 100 | 0]); n %= 100; }
  if (n >= 10) { parts.push(TENS[n / 10 | 0]); n %= 10; }
  if (n) parts.push(ONES[n]);
  const last = parts[parts.length - 1];
  // "na" goes before the last piece, except between a thousand and a round hundred
  if (parts.length === 1) return last;
  return parts.slice(0, -1).join(" ") + (last.startsWith("mia ") ? " " : " na ") + last;
}
const PRICES = (() => { const s = new Set(); const add = (a, b, k) => { for (let i = a; i <= b; i += k) s.add(i); };
  add(5, 100, 5); add(110, 500, 10); add(550, 1000, 50); add(1100, 3000, 100);
  [1050,1250,1350,1750,2250,2750,3500,4000,4500,5000,6000,7000,7500,8000,9000,10000,12000,12500,15000,18000,20000,25000,30000].forEach(x => s.add(x)); return [...s]; })();

const SUBJ = [["ni","si","I"],["u","hu","you"],["a","ha","he or she"],["tu","hatu","we"],["m","ham","you all"],["wa","hawa","they"]];
const TENSE = ["now","past","future","done","should","habit","if","would"];
const OBJ = [["ni","me"],["ku","you"],["m","him or her"],["tu","us"],["wa","them"],["i","it (simu, nyumba)"],["ki","it (kitabu)"],["u","it (mti, mfuko)"],["li","it (tunda, gari)"],["zi","them (nguo, simu)"],["vi","them (vitabu)"],["ya","them (matunda)"]];
const OBJ_EN = ["me","you","him or her","us","them","it","it","it","it","them","them","them"];
const vowel = c => "aeiou".includes(c);
// obj: index into OBJ, or null. An object marker replaces the ku- of short verbs and sits right before the root.
function withObj(root, o) { if (o == null) return root; const m = OBJ[o][0]; return (m === "m" && root[0] === "u" ? "mu" : m === "m" && vowel(root[0]) ? "mw" : m) + root; } // nimemwona, nimemuuliza, nimekuona
const CAN = { who: ["penda","ona","saidia","uliza","elewa","jua","tafuta","ngoja","lipa"], what: ["penda","nunua","uza","la","nywa","pika","ona","taka","fanya","elewa","tafuta","pata","leta","jaribu","sema"] }; // which verbs take a person or a thing
const objOk = (verb, person, o) => o == null || (o < 5 ? CAN.who.includes(verb[0]) && !([[0, 3], [1], [], [0, 3], [1], []][person].includes(o)) : CAN.what.includes(verb[0]));
function conj(verb, person, tense, neg, obj = null) { // verb = a row of VERBS
  const has = obj != null, stem = withObj(verb[0], obj), mono = verb[5] === "mono" && !has, arab = verb[5] === "arab";
  const [pos, no] = SUBJ[person], long = mono ? "ku" + stem : stem;
  if (tense === "habit") return neg ? conj(verb, person, "now", true, obj) : "hu" + stem;   // hu- takes no person; its negative is the ordinary "I don't"
  if (tense === "if") return neg ? pos + "sipo" + long : pos + "ki" + stem;                 // nikila, nisipokula
  if (tense === "would") return pos + (neg ? "singe" : "nge") + long;                        // ningekula, nisingekula
  if (tense === "should") {
    let root = arab ? stem : stem.slice(0, -1) + "e";
    let pre = neg ? pos + "si" : pos;
    if (!neg && person === 4 && vowel(root[0])) pre = root[0] === "u" ? "mu" : "mw";
    if (!neg && person === 3 && verb[0] === "enda" && !has) pre = "tw";
    return pre + root;
  }
  if (!neg) return pos + { now: "na", past: "li", future: "ta", done: "me" }[tense] + long;
  if (tense === "now") {
    const root = arab ? stem : stem.slice(0, -1) + "i";
    return (no === "ham" && vowel(root[0]) && root[0] !== "u" && !has ? "hamw" : no === "ham" && vowel(root[0]) ? "hamu" : no) + root;
  }
  if (tense === "past") return no + "ku" + stem;       // sikula, sikununua
  if (tense === "future") return no + "ta" + long;     // sitakula
  return no + "ja" + stem;                             // sijala
}
function conjEn(verb, person, tense, neg, obj = null) {
  const ob = obj == null ? "" : OBJ_EN[obj], put = x => ob ? x + (verb[0] === "ngoja" ? " for " : " ") + ob : x, [base, ing, past, pp] = verb.slice(1, 5).map(put), s = SUBJ[person][2], third = person === 2, S = s[0].toUpperCase() + s.slice(1);
  const w = base.split(" "), v3 = [w[0] + (/(s|sh|ch|x|o)$/.test(w[0]) ? "es" : /[^aeiou]y$/.test(w[0]) ? "" : "s"), ...w.slice(1)].join(" ").replace(/^try\b/, "tries");
  if (tense === "now") {
    if (/^(want|like|see|understand|know|need|think)( |$)/.test(base)) return neg ? `${S} ${third ? "doesn't" : "don't"} ${base}` : `${S} ${third ? v3 : base}`;
    const be = person === 0 ? "I'm" : third ? "He or she is" : person === 4 ? "You all are" : S + "'re";
    return `${be} ${neg ? "not " : ""}${ing}`;
  }
  if (tense === "habit") return neg ? `${S} ${third ? "doesn't" : "don't"} usually ${base}` : `${S} usually ${third ? v3 : base}`;
  if (tense === "if") return neg ? `If ${s} ${third ? "doesn't" : "don't"} ${base}` : `If ${s} ${third ? v3 : base}`;
  if (tense === "would") return `${S} ${neg ? "wouldn't" : "would"} ${base}`;
  if (tense === "past") return neg ? `${S} didn't ${base}` : `${S} ${past}`;
  if (tense === "future") return `${S} ${neg ? "won't" : "will"} ${base}`;
  if (tense === "done") return neg ? `${S} ${third ? "hasn't" : "haven't"} ${pp} yet` : `${S} ${third ? "has" : "have"} already ${pp}`;
  return `${S} should${neg ? "n't" : ""} ${base}`;
}

// ---- noun classes ----
// key: [badge pair name, "this", "that over there", "of", "my", "your", verb prefix, adjective prefix, English number]
const CLS = {
  1: ["m-/wa-, one", "huyu", "yule", "wa", "wangu", "wako", "a", "m"], 2: ["m-/wa-, many", "hawa", "wale", "wa", "wangu", "wako", "wa", "wa"],
  3: ["m-/mi-, one", "huu", "ule", "wa", "wangu", "wako", "u", "m"], 4: ["m-/mi-, many", "hii", "ile", "ya", "yangu", "yako", "i", "mi"],
  5: ["ji-/ma-, one", "hili", "lile", "la", "langu", "lako", "li", "ji"], 6: ["ji-/ma-, many", "haya", "yale", "ya", "yangu", "yako", "ya", "ma"],
  7: ["ki-/vi-, one", "hiki", "kile", "cha", "changu", "chako", "ki", "ki"], 8: ["ki-/vi-, many", "hivi", "vile", "vya", "vyangu", "vyako", "vi", "vi"],
  9: ["n-, one", "hii", "ile", "ya", "yangu", "yako", "i", "n"], 10: ["n-, many", "hizi", "zile", "za", "zangu", "zako", "zi", "n"],
  11: ["u-", "huu", "ule", "wa", "wangu", "wako", "u", "m"] };
const ADJ = [["kubwa", "big"], ["dogo", "small"], ["zuri", "nice"], ["baya", "bad"], ["pya", "new"], ["refu", "long, tall"], ["fupi", "short"], ["zito", "heavy"], ["safi", "clean"], ["ghali", "expensive"], ["eupe", "white"], ["eusi", "black"], ["ekundu", "red"]];
function adjFor(root, c) {
  if (root === "safi" || root === "ghali") return root;            // borrowed: never changes
  const v = vowel(root[0]);
  if (v) return { 1: "mw", 2: "w", 3: "mw", 4: "my", 5: "j", 6: "m", 7: "ch", 8: "vy", 9: "ny", 10: "ny", 11: "mw" }[c] + root;
  if (c === 9 || c === 10) return { kubwa: "kubwa", dogo: "ndogo", zuri: "nzuri", baya: "mbaya", pya: "mpya", refu: "ndefu", fupi: "fupi", zito: "nzito" }[root];
  if (c === 5) return root === "pya" ? "jipya" : root;
  return CLS[c][7] + root;
}
// nouns for the agreement drill: [one, many, class of one, class of many, English one, English many]
const NOUNS = [["mtoto","watoto",1,2,"child","children"],["mgeni","wageni",1,2,"guest","guests"],["mwalimu","walimu",1,2,"teacher","teachers"],["rafiki","marafiki",1,2,"friend","friends"],["mnyama","wanyama",1,2,"animal","animals"],["mbwa","mbwa",1,2,"dog","dogs"],
["mti","miti",3,4,"tree","trees"],["mlango","milango",3,4,"door","doors"],["mfuko","mifuko",3,4,"bag","bags"],["mkate","mikate",3,4,"loaf of bread","loaves of bread"],["mji","miji",3,4,"town","towns"],["mzigo","mizigo",3,4,"piece of luggage","pieces of luggage"],
["embe","maembe",5,6,"mango","mangoes"],["gari","magari",5,6,"car","cars"],["duka","maduka",5,6,"shop","shops"],["shati","mashati",5,6,"shirt","shirts"],["yai","mayai",5,6,"egg","eggs"],["shamba","mashamba",5,6,"farm","farms"],["dirisha","madirisha",5,6,"window","windows"],
["kitu","vitu",7,8,"thing","things"],["kitabu","vitabu",7,8,"book","books"],["kiti","viti",7,8,"chair","chairs"],["chumba","vyumba",7,8,"room","rooms"],["kikombe","vikombe",7,8,"cup","cups"],["kiatu","viatu",7,8,"shoe","shoes"],["kisu","visu",7,8,"knife","knives"],
["nyumba","nyumba",9,10,"house","houses"],["simu","simu",9,10,"phone","phones"],["nguo","nguo",9,10,"piece of clothing","clothes"],["ndizi","ndizi",9,10,"banana","bananas"],["meza","meza",9,10,"table","tables"],["barua","barua",9,10,"letter","letters"],["chupa","chupa",9,10,"bottle","bottles"],["safari","safari",9,10,"journey","journeys"],
["ukuta","kuta",11,10,"wall","walls"],["ufunguo","funguo",11,10,"key","keys"],["wimbo","nyimbo",11,10,"song","songs"]];
// One agreement question. rnd returns 0..1. Gives {sw, en, stem, alt, c, why}
function agree(rnd = Math.random, only) {
  const pick = a => a[rnd() * a.length | 0], N = pick(NOUNS), many = rnd() < .5 ? 1 : 0, n = N[many], c = N[2 + many], e = N[4 + many], C = CLS[c], k = only || pick(["this", "that", "my", "adj", "adj", "verb"]);
  const human = c < 3;
  if (k === "this") return { k, c, sw: n + " " + C[1], en: (many ? "these " : "this ") + e };
  if (k === "that") return { k, c, sw: n + " " + C[2], en: (many ? "those " : "that ") + e };
  if (k === "my") { const r = { sw: n + " " + C[4], en: "my " + e, k, c, alt: [] }; if (/rafiki$/.test(n)) { r.alt = [r.sw]; r.sw = n + (many ? " zangu" : " yangu"); r.note = "An exception: people say rafiki yangu, marafiki zangu."; } if (n === "mbwa") r.alt = [many ? "mbwa zangu" : "mbwa yangu"]; return r; }
  if (k === "verb") return { k, c, sw: n + " " + (human ? (c === 1 ? "amefika" : "wamefika") : C[6] + "meharibika"), en: human ? `the ${e} ${many ? "have" : "has"} arrived` : `the ${e} ${many ? "have" : "has"} got damaged` };
  const bad = human ? ["pya", "safi", "ghali", "eupe", "eusi", "ekundu", "zito"] : /^(safari|w?imbo|nyimbo|barua|miji|mji)$/.test(n) ? ["safi", "ghali", "eupe", "eusi", "ekundu", "zito"] : [];
  const A = pick(ADJ.filter(a => !bad.includes(a[0]))); return { k, c, sw: n + " " + adjFor(A[0], c), en: (many ? "" : /^[aeiou]/.test(A[1]) ? "an " : "a ") + A[1].split(",")[human ? A[1].split(",").length - 1 : 0].trim() + " " + e, adj: A[0] };
}

// ---- answers ----
const norm = s => s.toLowerCase().replace(/[\u2018\u2019\u02bc`]/g, "'").replace(/[^a-z0-9' -]/g, " ").replace(/-/g, " ").replace(/\s+/g, " ").trim();
function lev(a, b) { let p = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[b.length]; }
// returns {ok, close, best}: ok = right, close = right apart from small spelling slips
function check(given, answers) {
  const na = s => s.replace(/^nina(?=[a-z]{3})/, "na"), g = na(norm(given)); let best = null; // nina- and na- are the same thing
  for (const a of answers) { const n = na(norm(a)), d = lev(g, n); if (!best || d < best.d) best = { a, d, n }; }
  // A slip of one letter is only forgiven in a long word that isn't a different real form (sipiki / hapiki)
  const gw = g.split(" "), bw = best.n.split(" ");
  const close = best.d > 0 && gw.length === bw.length && gw.every((w, i) => w === bw[i] || (bw[i].length >= 5 && lev(w, bw[i]) === 1 && w.slice(0, 2) === bw[i].slice(0, 2) && w.slice(-1) === bw[i].slice(-1) && !/^(ni|u|a|tu|m|wa|si|hu|ha)(na|li|ta|me|ku|ja)/.test(w)));
  return { ok: best.d === 0 || close, close, best: best.a };
}
// Speech recognisers write digits and merge words, so compare loosely, word by word. Returns {score, words:[[word, heard?]]}
function speechScore(heard, target) {
  const h = norm(heard).replace(/\d+/g, d => +d < 100000 ? numSw(+d) : d).split(" "), t = norm(target).split(" ");
  const fold = w => w.replace(/'/g, "").replace(/dh/g, "z").replace(/th/g, "s").replace(/gh/g, "g").replace(/r/g, "l").replace(/^na(?=[a-z]{3})/, "nina").replace(/^ninana/, "nina").replace(/(.)\1/g, "$1");
  const n = t.length, m = h.length, sim = (a, b) => { a = fold(a); b = fold(b); return 1 - lev(a, b) / Math.max(a.length, b.length, 1); };
  const D = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) D[i][j] = Math.max(D[i - 1][j], D[i][j - 1], D[i - 1][j - 1] + sim(t[i - 1], h[j - 1]));
  const words = t.map(w => [w, false]); let i = n, j = m;
  while (i && j) { const s = sim(t[i - 1], h[j - 1]);
    if (Math.abs(D[i][j] - D[i - 1][j - 1] - s) < 1e-9) { words[i - 1][1] = s >= .7; i--; j--; } else if (D[i][j] === D[i - 1][j]) i--; else j--; }
  const merged = 1 - lev(fold(h.join("")), fold(t.join(""))) / Math.max(fold(t.join("")).length, 1);
  if (merged >= .92) words.forEach(w => w[1] = true);
  return { score: words.filter(w => w[1]).length / n, words };
}

// ---- reviews ----
// Card: {i: interval in days, e: ease, d: due day number, n: reps, x: lapses}. Day numbers are local days.
const dayNo = (t = new Date()) => Math.floor((t.getTime() - t.getTimezoneOffset() * 60000) / 864e5);
function grade(card, g, today, cap = 60) { // g: 0 forgot, 1 hard, 2 good, 3 easy
  const c = { i: 0, e: 2.3, n: 0, x: 0, ...card };
  if (g === 0) { c.x++; c.i = 0; c.e = Math.max(1.4, c.e - .2); c.d = today; c.n = 0; return c; }
  const first = [0, 1, 1, 3][g];
  if (c.n === 0) c.i = first;
  else if (c.n === 1) c.i = Math.max(c.i + 1, [0, 2, 3, 5][g]);
  else c.i = Math.max(c.i + 1, Math.round(c.i * [0, 1.2, c.e, c.e * 1.3][g]));
  c.e = Math.min(2.8, Math.max(1.4, c.e + [0, -.12, 0, .08][g]));
  c.i = Math.max(1, Math.min(c.i, cap)); c.n++; c.d = today + c.i; return c;
}
if (typeof module !== "undefined") module.exports = { numSw, PRICES, conj, conjEn, SUBJ, TENSE, OBJ, OBJ_EN, objOk, CLS, ADJ, NOUNS, adjFor, agree, norm, lev, check, speechScore, dayNo, grade };
