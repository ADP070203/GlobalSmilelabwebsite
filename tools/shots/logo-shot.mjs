import { chromium } from "playwright";
const out="/private/tmp/claude-501/s/427690223872/scratchpad/";
const b=await chromium.launch();
for (const [n,w,h] of [["d",1440,900],["m",390,844]]) {
  const p=await b.newPage({viewport:{width:w,height:h}});
  await p.goto("http://localhost:3300/producten",{waitUntil:"networkidle"});
  const r=await p.evaluate(()=>{const i=document.querySelector(".logo img").getBoundingClientRect();const h=document.querySelector("header").getBoundingClientRect();const f=document.querySelector(".footer-brand img").getBoundingClientRect();return {logo:[i.width,i.top,i.bottom],header:h.height,footer:f.width,overflow:document.documentElement.scrollWidth>innerWidth}});
  console.log(n,JSON.stringify(r));
  await p.screenshot({path:out+`logo-${n}.png`,clip:{x:0,y:0,width:w,height:160}});
}
await b.close();
