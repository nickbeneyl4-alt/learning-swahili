// Swahili text -> phoneme ids for the voice model. Spelling is regular, so rules are enough.
const PH = {" ":3,"!":4,",":8,".":10,":":11,";":12,"?":13,a:14,b:15,d:17,e:18,f:19,h:20,i:21,j:22,k:23,l:24,m:25,n:26,o:27,p:28,r:30,s:31,t:32,u:33,v:34,w:35,z:38,"\u00f0":41,"\u014b":44,"\u025f":64,"\u0261":66,"\u0263":68,"\u0272":82,"\u0283":96,"\u02c8":120,"\u02cc":121,"\u03b8":126,"\u0329":144};
const LIGHT = new Set("ni ya za na kwa la cha wa vya si au kama".split(" "));
const LOAN = { customer:"kastoma", fresh:"freshi", cash:"keshi", location:"lokesheni", avocado:"avokado", boss:"bosi", "m-pesa":"empesa", mpesa:"empesa", till:"til", number:"namba", helmet:"helmeti", message:"meseji", ok:"okei", okay:"okei", bei:"bei", bob:"bob", online:"onlaini" };
const SW_ONES = ["sifuri","moja","mbili","tatu","nne","tano","sita","saba","nane","tisa"], SW_TENS = ["","kumi","ishirini","thelathini","arobaini","hamsini","sitini","sabini","themanini","tisini"];
function sayNum(n) { if (n < 10) return SW_ONES[n]; if (n < 100) return SW_TENS[n / 10 | 0] + (n % 10 ? " na " + SW_ONES[n % 10] : "");
  if (n < 1000) return "mia " + SW_ONES[n / 100 | 0] + (n % 100 ? (n % 100 < 10 || n % 10 === 0 ? " na " : " ") + sayNum(n % 100) : "");
  if (n < 100000) return "elfu " + sayNum(n / 1000 | 0) + (n % 1000 ? (n % 1000 < 100 && (n % 1000 < 10 || n % 10 === 0) ? " na " : " ") + sayNum(n % 1000) : ""); return String(n).split("").map(d => SW_ONES[d]).join(" "); }
function word(w) {
  if (w === "nne") return "\u02c8n\u0329ne";
  if (/^m[^bwaeiou]+[aeiou]$/.test(w) && !w.startsWith("mny")) return "\u02c8m\u0329" + word("x" + w.slice(1)).replace(/^\u02c8?ks/, "").replace(/\u02c8/, "");
  if (w === "ndiyo") return "n\u0329d\u02c8ijo";
  let s = w.replace(/ng'/g, "\u014b").replace(/ny/g, "\u0272").replace(/ch/g, "t\u0283").replace(/sh/g, "\u0283").replace(/th/g, "\u03b8").replace(/dh/g, "\u00f0").replace(/gh/g, "\u0263")
    .replace(/n(?=[gk])/g, "\u014b").replace(/n(?=j)/g, "\u0272").replace(/g/g, "\u0261").replace(/y/g, "\u0001").replace(/j/g, "\u025f").replace(/\u0001/g, "j").replace(/c/g, "k").replace(/q/g, "k").replace(/x/g, "ks").replace(/'/g, "");
  if (LIGHT.has(w)) return s;
  const v = []; [...s].forEach((c, i) => { if ("aeiou".includes(c)) v.push(i); });
  const n = v.length; if (!n) return s;
  const main = Math.max(0, n - 2), marks = { [v[main]]: "\u02c8" };
  for (let k = 0; main - k >= 2; k += 2) marks[v[k]] = "\u02cc";
  return [...s].map((c, i) => (marks[i] || "") + c).join("");
}
function sentences(text) {
  const t = text.toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/(\d),(\d{3})/g, "$1$2").replace(/\d+/g, d => sayNum(+d)).replace(/\u2026/g, ".").replace(/[\u2013\u2014]/g, ",").replace(/\bksh\b\.?|\bkes\b/g, "shilingi");
  return (t.match(/[^.!?]+[.!?]*/g) || []).map(s => s.trim()).filter(s => /[a-z]/.test(s)).map(s => {
    const p = s.replace(/[a-z'-]+/g, w => word((LOAN[w] || w).replace(/-/g, ""))).replace(/[^a-z\u00f0-\u0329\u03b8 .,!?;:]/g, "").replace(/\s+/g, " ").trim();
    return /[.!?]$/.test(p) ? p : p + "."; });
}
const ids = p => { const o = [1, 0]; for (const c of p) if (PH[c] !== undefined) o.push(PH[c], 0); o.push(2); return o; };
if (typeof module !== "undefined") module.exports = { sentences, ids, PH };
