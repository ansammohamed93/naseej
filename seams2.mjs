import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--font-render-hinting=none']});
const seams=[480,960];
async function run(w,en,path){
  const ctx=await b.createBrowserContext(); const p=await ctx.newPage();
  await p.setViewport({width:w,height:900});
  await p.goto('http://localhost:4181/naseej/',{waitUntil:'networkidle0'}); await new Promise(r=>setTimeout(r,600));
  if(en){await p.evaluate(()=>{const x=[...document.querySelectorAll('button')].find(y=>/English|عربي/.test(y.textContent));x&&x.click();});await new Promise(r=>setTimeout(r,800));}
  const o=await p.evaluate(()=>({items:[...document.querySelectorAll('.header__link')].map(a=>{const r=a.getBoundingClientRect();return [a.textContent,Math.round(r.left),Math.round(r.right)];})}));
  if(path) await p.screenshot({path});
  await ctx.close();
  const cross=o.items.filter(([t,l,r])=>seams.some(s=>l<s&&r>s)).map(c=>c[0]);
  return {cross,first:o.items[0],last:o.items[o.items.length-1]};
}
console.log('1440 EN',JSON.stringify(await run(1440,true,'/tmp/SE-en.png')));
console.log('1440 AR',JSON.stringify(await run(1440,false,'/tmp/SE-ar.png')));
console.log('1100 EN',JSON.stringify(await run(1100,true,null)));
console.log('1100 AR',JSON.stringify(await run(1100,false,null)));
await b.close();
