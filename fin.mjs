import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--font-render-hinting=none']});
async function shot(url,w,en,path){
  const ctx=await b.createBrowserContext(); const p=await ctx.newPage();
  await p.setViewport({width:w,height:900});
  await p.goto(url,{waitUntil:'networkidle0',timeout:60000}); await new Promise(r=>setTimeout(r,900));
  if(en){await p.evaluate(()=>{const x=[...document.querySelectorAll('button')].find(y=>/English|عربي|العربية/.test(y.textContent));x&&x.click();});await new Promise(r=>setTimeout(r,900));}
  const o=await p.evaluate(()=>({asset:[...document.querySelectorAll('script[src]')].map(s=>s.src.split('/').pop()).join(','),
   items:[...document.querySelectorAll('.header__link')].map(a=>{const r=a.getBoundingClientRect();return [a.textContent,Math.round(r.left),Math.round(r.right)];})}));
  await p.screenshot({path}); await ctx.close(); return o;
}
console.log('N EN',JSON.stringify(await shot('https://ansammohamed93.github.io/naseej/',1440,true,'/tmp/FIN-n-en.png')));
console.log('N AR',JSON.stringify(await shot('https://ansammohamed93.github.io/naseej/',1440,false,'/tmp/FIN-n-ar.png')));
console.log('T 390',JSON.stringify(await shot('https://ansammohamed93.github.io/titan/',390,false,'/tmp/FIN-t-390.png')));
await b.close();
