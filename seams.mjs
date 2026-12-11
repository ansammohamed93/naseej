import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--font-render-hinting=none']});
const seams=[480,960];
async function run(en,pad){
  const ctx=await b.createBrowserContext(); const p=await ctx.newPage();
  await p.setViewport({width:1440,height:900});
  await p.goto('http://localhost:4181/naseej/',{waitUntil:'networkidle0'}); await new Promise(r=>setTimeout(r,600));
  if(en){await p.evaluate(()=>{const x=[...document.querySelectorAll('button')].find(y=>/English|عربي/.test(y.textContent));x&&x.click();});await new Promise(r=>setTimeout(r,800));}
  if(pad!==null){ await p.evaluate(v=>{document.querySelector('.header__nav').style.paddingInline=v+'px';},pad); await new Promise(r=>setTimeout(r,300)); }
  const o=await p.evaluate(()=>({items:[...document.querySelectorAll('.header__link')].map(a=>{const r=a.getBoundingClientRect();return [a.textContent,Math.round(r.left),Math.round(r.right)];})}));
  await ctx.close();
  const cross=o.items.filter(([t,l,r])=>seams.some(s=>l<s&&r>s));
  return {items:o.items,cross:cross.map(c=>c[0])};
}
for (const pad of [null, 44, 60, 76]){
  console.log('pad',pad,'EN',JSON.stringify(await run(true,pad)));
  console.log('pad',pad,'AR',JSON.stringify(await run(false,pad)));
}
await b.close();
