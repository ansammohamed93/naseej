import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', args:['--no-sandbox','--font-render-hinting=none']});
const p = await b.newPage();
await p.setViewport({width:1440,height:900,deviceScaleFactor:1});
await p.goto('http://localhost:4181/naseej/',{waitUntil:'networkidle0'});
await new Promise(r=>setTimeout(r,600));
// toggle to EN
await p.evaluate(()=>{ const b=[...document.querySelectorAll('button')].find(x=>/English|عربي/.test(x.textContent)); b&&b.click(); });
await new Promise(r=>setTimeout(r,700));
const out = await p.evaluate(()=>{
  const R = el => el ? (({x,y,width,height})=>({x:Math.round(x),y:Math.round(y),w:Math.round(width),h:Math.round(height)}))(el.getBoundingClientRect()) : null;
  const nav = document.querySelector('.header__nav');
  const links=[...document.querySelectorAll('.header__link')];
  const cs = el => { const s=getComputedStyle(el); return {font:s.fontSize, ls:s.letterSpacing, tt:s.textTransform, gap:s.gap, dir:s.direction, ff:s.fontFamily}; };
  return {
    lang: document.documentElement.lang, dir: document.documentElement.dir,
    scrollW: document.documentElement.scrollWidth, inner: window.innerWidth,
    headerIn: R(document.querySelector('.header__in')),
    brand: R(document.querySelector('.header__brand')),
    nav: R(nav), navCS: cs(nav),
    tools: R(document.querySelector('.header__tools')),
    links: links.map(l=>({t:l.textContent, r:R(l), cs:cs(l)})),
    title: document.querySelector('.hero__title')?.textContent,
  };
});
console.log(JSON.stringify(out,null,1));
await p.screenshot({path:'/tmp/L-en.png'});
await b.close();
