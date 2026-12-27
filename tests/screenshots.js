// Takes the README pictures. Needs Playwright and the local server.
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const shot=async(name,w,h,prep,url)=>{const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:2});await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(300);if(prep)await p.evaluate(prep);await p.evaluate(u=>{location.hash=u},url);await p.waitForTimeout(500);await p.screenshot({path:`docs/${name}.png`});await p.close()};
const some=()=>{ORDER.slice(0,9).forEach((j,i)=>S.done[j]={t:Date.now()-(9-i)*864e5});S.part[ORDER[9]]={m:{phrases:1},t:Date.now()};route()};
await Promise.all([shot('start',1280,800,null,'today'),shot('day',390,844,some,'today2'),shot('lesson',390,844,some,'lesson-70-how'),shot('drill',390,844,some,'drills-price')]);await b.close()})()
