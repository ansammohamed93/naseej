import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const bad=['3982442','398 2442','1153982442','ansammohamed93','ansam-mohamed'];
async function check(url){
  const ctx=await b.createBrowserContext(); const p=await ctx.newPage();
  await p.goto(url,{waitUntil:'networkidle0',timeout:60000}); await new Promise(r=>setTimeout(r,800));
  const res=await p.evaluate(async (bad)=>{
    const scripts=[...document.querySelectorAll('script[src]')].map(s=>s.src);
    let bundle='';
    for(const s of scripts){ try{ bundle += await (await fetch(s)).text(); }catch(e){} }
    const html=document.documentElement.outerHTML;
    const hits=[];
    for(const t of bad){ if(html.includes(t)) hits.push('html:'+t); if(bundle.includes(t)) hits.push('bundle:'+t); }
    const links=[...document.querySelectorAll('a[href^="tel:"],a[href*="wa.me"],a[href^="mailto:"]')].map(a=>a.getAttribute('href'));
    return {hits, links:[...new Set(links)], scripts:scripts.map(s=>s.split('/').pop())};
  }, bad);
  await ctx.close(); return res;
}
console.log('titan', JSON.stringify(await check('https://ansammohamed93.github.io/titan/')));
console.log('naseej', JSON.stringify(await check('https://ansammohamed93.github.io/naseej/')));
await b.close();
