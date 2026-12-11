import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', args:['--no-sandbox','--font-render-hinting=none']});
const base='http://localhost:4181/naseej';
async function hero(en,path){
  const p=await b.newPage(); await p.setViewport({width:1440,height:900});
  await p.goto(base+'/',{waitUntil:'networkidle0'}); await new Promise(r=>setTimeout(r,600));
  if(en){await p.evaluate(()=>{const x=[...document.querySelectorAll('button')].find(y=>/English|عربي/.test(y.textContent));x&&x.click();});await new Promise(r=>setTimeout(r,900));}
  await p.screenshot({path}); await p.close();
}
async function board(path){
  const p=await b.newPage(); await p.setViewport({width:1440,height:900});
  await p.goto(base+'/',{waitUntil:'networkidle0'}); await new Promise(r=>setTimeout(r,600));
  await p.evaluate(()=>document.querySelector('.board').scrollIntoView({block:'center'}));
  await new Promise(r=>setTimeout(r,900));
  const cards = await p.$$('.board__rail button, .board__rail .card, .board__rail > *');
  const n = Math.min(3, cards.length);
  for(let i=0;i<n;i++){ await cards[i].click(); await new Promise(r=>setTimeout(r,250)); }
  await new Promise(r=>setTimeout(r,600));
  const txt = await p.evaluate(()=>({total:document.querySelector('.board__total')?.textContent, placed:document.querySelectorAll('.board__card, .board__placed').length}));
  await p.screenshot({path});
  await p.close(); return txt;
}
await hero(false,'/tmp/N2-hero-ar.png');
await hero(true,'/tmp/N2-hero-en.png');
console.log('board', JSON.stringify(await board('/tmp/N2-board-filled.png')));
await b.close();
