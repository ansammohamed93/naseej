import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--font-render-hinting=none']});
async function shot(port,base,w,en,path){
  const ctx=await b.createBrowserContext(); const p=await ctx.newPage();
  await p.setViewport({width:w,height:900});
  await p.goto(`http://localhost:${port}${base}/`,{waitUntil:'networkidle0'}); await new Promise(r=>setTimeout(r,700));
  if(en){await p.evaluate(()=>{const x=[...document.querySelectorAll('button')].find(y=>/English|عربي|العربية/.test(y.textContent));x&&x.click();});await new Promise(r=>setTimeout(r,1000));}
  const o=await p.evaluate(()=>({sw:document.documentElement.scrollWidth,
    items:[...document.querySelectorAll('.header__link')].map(a=>{const r=a.getBoundingClientRect();return [a.textContent,Math.round(r.left),Math.round(r.right)];}),
    mark:document.querySelector('.header__mark')?.getBoundingClientRect().width}));
  await p.screenshot({path}); await ctx.close(); return o;
}
console.log('N EN', JSON.stringify(await shot(4181,'/naseej',1440,true,'/tmp/NV-en.png')));
console.log('N AR', JSON.stringify(await shot(4181,'/naseej',1440,false,'/tmp/NV-ar.png')));
console.log('N M', JSON.stringify(await shot(4181,'/naseej',390,false,'/tmp/NV-m.png')));
console.log('T 1440', JSON.stringify(await shot(4182,'/titan',1440,false,'/tmp/TV.png')));
console.log('T 390', JSON.stringify(await shot(4182,'/titan',390,false,'/tmp/TV-m.png')));
await b.close();
