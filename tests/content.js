const c=require('../tools/audio/load.js'),seen={};const pr=(...a)=>console.log(...a);
c.DAYS.forEach((d,i)=>d.p.forEach(p=>{(seen[p[0]]||=[]).push(i+1)}));
for(const k in seen)if(seen[k].length>1)pr('DUP phrase',k,seen[k]);
const en={};c.DAYS.forEach((d,i)=>d.p.forEach(p=>{(en[p[1].toLowerCase()]||=new Set).add(p[0])}));for(const k in en)if(en[k].size>1)pr('SAME EN',k,[...en[k]]);
const k={};c.DAYS.forEach((d,i)=>{if(k[d.k[0]])pr('DUP proverb',i+1,k[d.k[0]],d.k);k[d.k[0]]=i+1});
pr('proverbs',c.DAYS.slice(60).map(d=>d.k.join(' = ')).join('\n'));
const sp=new Set;c.DAYS.forEach(d=>d.l.forEach(x=>sp.add(x[0])));c.DEEP.forEach(d=>d.l.forEach(x=>sp.add(x[0])));pr([...sp].join(', '));
let n=0;c.DAYS.forEach((d,i)=>{if(i<30||i>59)n+=d.p.length});pr('L1 phrases',n,'total',c.DAYS.reduce((a,d)=>a+d.p.length,0));
c.DEEP.forEach((d,i)=>{d.q.forEach(q=>{if(new Set(q.slice(1)).size<3)pr('Q dup',i+1,q)});const L=d.l.length;if(d.l.filter(x=>x[0]==='me').length<3)pr('few me lines',i+1)});
