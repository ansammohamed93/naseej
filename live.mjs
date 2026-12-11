import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--font-render-hinting=none']});
const N='https://ansammohamed93.github.io/naseej';
const T='https://ansammohamed93.github.io/titan';
async function shot(url,w,h,en,path){
  const p=await b.newPage(); await p.setViewport({width:w,height:h});
  await p.goto(url,{waitUntil:'networkidle0',timeout:60000}); await new Promise(r=>setTimeout(r,900));
  if(en){await p.evaluate(()=>{const x=[...document.querySelectorAll('button')].find(y=>/English|عربي|العربية/.test(y.textContent));x&&x.click();});await new Promise(r=>setTimeout(r,1000));}
  const o=await p.evaluate(()=>({sw:document.documentElement.scrollWidth,lang:document.documentElement.lang,
    asset:[...document.querySelectorAll('script[src]')].map(s=>s.src.split('/').pop()).join(','),
    title:document.querySelector('h1')?.textContent}));
  await p.screenshot({path}); await p.close(); return o;
}
const out={};
out.naseej_ar1440 = await shot(N+'/',1440,900,false,'/tmp/LV-n-ar1440.png');
out.naseej_en1440 = await shot(N+'/',1440,900,true,'/tmp/LV-n-en1440.png');
out.naseej_ar390  = await shot(N+'/',390,844,false,'/tmp/LV-n-ar390.png');
out.naseej_shop   = await shot(N+'/shop/',1440,900,false,'/tmp/LV-n-shop.png');
out.naseej_piece  = await shot(N+'/shop/piece-8/',390,844,false,'/tmp/LV-n-piece.png');
out.titan_ar1440  = await shot(T+'/',1440,900,false,'/tmp/LV-t-ar1440.png');
out.titan_ar390   = await shot(T+'/',390,844,false,'/tmp/LV-t-ar390.png');
console.log(JSON.stringify(out,null,1));
await b.close();
