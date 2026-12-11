import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', args:['--no-sandbox','--font-render-hinting=none']});
const base='http://localhost:4181/naseej';
async function go(path,w,h,en,shots){
  const p=await b.newPage();
  await p.setViewport({width:w,height:h,deviceScaleFactor:1});
  await p.goto(base+path,{waitUntil:'networkidle0'});
  await new Promise(r=>setTimeout(r,600));
  if(en){await p.evaluate(()=>{const btn=[...document.querySelectorAll('button')].find(x=>/English|عربي/.test(x.textContent));btn&&btn.click();});await new Promise(r=>setTimeout(r,900));}
  for(const [sel,name] of shots){
    if(sel){await p.evaluate(s=>{const el=document.querySelector(s); if(el) el.scrollIntoView({block:'start'});},sel); await new Promise(r=>setTimeout(r,1200));}
    await p.screenshot({path:name});
  }
  await p.close();
}
await go('/',1440,900,false,[[null,'/tmp/N-hero-ar.png'],['.pieces','/tmp/N-pieces-ar.png'],[`section:nth-of-type(4)`,'/tmp/N-board-ar.png']]);
await go('/shop',1440,900,false,[[null,'/tmp/N-shop-ar.png']]);
await go('/shop/piece-8',390,844,false,[[null,'/tmp/N-piece8-ar390.png']]);
await go('/',1440,900,true,[[null,'/tmp/N-hero-en.png']]);
await b.close();
console.log('done');
