import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--font-render-hinting=none']});
async function run(w,en){
  const ctx=await b.createBrowserContext(); const p=await ctx.newPage();
  await p.setViewport({width:w,height:900});
  await p.goto('http://localhost:4181/naseej/',{waitUntil:'networkidle0'}); await new Promise(r=>setTimeout(r,600));
  if(en){await p.evaluate(()=>{const x=[...document.querySelectorAll('button')].find(y=>/English|عربي/.test(y.textContent));x&&x.click();});await new Promise(r=>setTimeout(r,800));}
  const items=await p.evaluate(()=>[...document.querySelectorAll('.header__link')].map(a=>{const r=a.getBoundingClientRect();return [a.textContent,Math.round(r.left),Math.round(r.right)];}));
  await ctx.close();
  const seams=[w/3, 2*w/3];
  return {cross:items.filter(([t,l,r])=>seams.some(s=>l<s-1&&r>s+1)).map(c=>c[0]), items};
}
for(const w of [1440,1280,1100,980]){ console.log(w,'EN',JSON.stringify(await run(w,true))); console.log(w,'AR',JSON.stringify(await run(w,false))); }
await b.close();
