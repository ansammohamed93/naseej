import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--font-render-hinting=none']});
const N='https://ansammohamed93.github.io/naseej';
async function shot(url,w,h,en,path){
  const ctx=await b.createBrowserContext();
  const p=await ctx.newPage(); await p.setViewport({width:w,height:h});
  await p.goto(url,{waitUntil:'networkidle0',timeout:60000}); await new Promise(r=>setTimeout(r,900));
  if(en){await p.evaluate(()=>{const x=[...document.querySelectorAll('button')].find(y=>/English|عربي/.test(y.textContent));x&&x.click();});await new Promise(r=>setTimeout(r,1100));}
  const o=await p.evaluate(()=>({sw:document.documentElement.scrollWidth,lang:document.documentElement.lang,
    body:document.body.innerText.replace(/\s+/g,' ').slice(0,220)}));
  await p.screenshot({path}); await ctx.close(); return o;
}
const out={};
out.ar1440=await shot(N+'/',1440,900,false,'/tmp/LV2-n-ar1440.png');
out.en1440=await shot(N+'/',1440,900,true,'/tmp/LV2-n-en1440.png');
out.ar390=await shot(N+'/',390,844,false,'/tmp/LV2-n-ar390.png');
out.shop=await shot(N+'/shop/',1440,900,false,'/tmp/LV2-n-shop.png');
out.piece=await shot(N+'/shop/piece-8/',390,844,false,'/tmp/LV2-n-piece.png');
console.log(JSON.stringify(out,null,1));
await b.close();
