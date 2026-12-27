// every text to voice, grouped in packs: [[key, voice, id]...]
const c=require('./load.js'),L=require('../../js/lib.js'),h=require('crypto');
const F=/^(mama|wanjiku|the clerk|receptionist|fatuma|achieng|mercy|dr\. amina|amina|cashier|a cashier|clerk|njeri|akinyi|nurse)/i;
const id=t=>h.createHash('md5').update(t).digest('hex').slice(0,10),seen=new Set(),out={},T={};
const add=(p,v,t)=>{T[t]=id(t);const k=(v?v+'|':'')+t;if(seen.has(k))return;seen.add(k);(out[p]||=[]).push([k,v,id(t)])};
const EX=new Set(['Weka hapa.']);let n=0;
const keys=Object.keys(c.SETS),old=keys.filter(k=>!c.SETS[k][1][0][4]);
old.forEach(k=>c.SETS[k][1].forEach(w=>{add('words','',w[0]);if(w[3])add('words','',w[3])}));c.SOUNDS.forEach(x=>add('words','',x[1]));
L.PRICES.forEach(n=>add('num','',L.numSw(n)));for(let i=1;i<=12;i++)for(const x of ['',' na nusu'])add('num','','Saa '+L.numSw(i)+x);
c.DAYS.forEach((d,i)=>{const p='d'+String(i+1).padStart(2,'0');add(p,'',d.k[0]);d.p.forEach(x=>add(p,'',x[0]));d.l.forEach(x=>add(p,x[0]==='me'?'':F.test(x[0])?'F':'M',x[1]));d.d.forEach(x=>add(p,'',x[1]));const D=c.DEEP[i];D.e.forEach(x=>add(p,'',x[0]));D.l.forEach(x=>add(p,x[0]==='me'?'':F.test(x[0])?'F':'M',x[1]));D.y.forEach(x=>{add(p,'',x[0]);add(p,'',x[2])})});
keys.filter(k=>!old.includes(k)).forEach(k=>c.SETS[k][1].forEach(w=>{add('w-'+k,'',w[0]);if(w[3])add('w-'+k,'',w[3]);add('w-'+k,'',w[4])}));
c.STORIES.forEach(s=>s.p.forEach(p=>add('s-'+s.id,'',p[0])));
module.exports={out,T,F};
if(require.main===module){if(process.argv[2]==='jobs'){require('fs').writeFileSync('jobs.json',JSON.stringify(Object.entries(T).map(([t,i])=>[i,t])));const e=require('fs');console.log(Object.keys(T).length,'texts',Object.entries(T).filter(([t,i])=>!e.existsSync('wav/'+i+'.npy')).length,'to make')}else console.log(JSON.stringify(out))}
