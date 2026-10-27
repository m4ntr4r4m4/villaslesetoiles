import puppeteer from "puppeteer-core";
const BASE = process.env.BASE ?? "http://localhost:3010";
const OUT="/tmp/claude-1000/-home-m4ntr4vm/a0e1a3d0-2570-4bfa-9d79-4b0e1aaf32d5/scratchpad";
const b = await puppeteer.launch({ executablePath:"/usr/bin/chromium", headless:true,
  args:["--no-sandbox","--disable-dev-shm-usage","--hide-scrollbars"] });

// --- lightbox ---
let p = await b.newPage();
await p.setViewport({width:1440,height:900});
await p.goto(BASE+("/fr/villa-hatari-bali"),{waitUntil:"networkidle0",timeout:90000});
await p.evaluate(()=>document.querySelector("section:last-of-type")&&window.scrollTo(0,1600));
await new Promise(r=>setTimeout(r,800));
const btn = await p.$('button[aria-label*="Agrandir"]');
console.log("gallery trigger found:", !!btn);
await btn.click();
await new Promise(r=>setTimeout(r,1200));
console.log("dialog open:", await p.$eval('[role="dialog"]', e=>!!e).catch(()=>false));
await p.screenshot({path:`${OUT}/lightbox.png`});
// keyboard: next, then Escape
await p.keyboard.press("ArrowRight");
await new Promise(r=>setTimeout(r,500));
const counter = await p.$eval('[role="dialog"] p', e=>e.textContent);
console.log("after ArrowRight, counter:", counter);
await p.keyboard.press("Escape");
await new Promise(r=>setTimeout(r,400));
console.log("dialog closed after Escape:", !(await p.$('[role="dialog"]')));
console.log("focus returned to trigger:", await p.evaluate(()=>document.activeElement?.tagName+"/"+(document.activeElement?.getAttribute("aria-label")||"").slice(0,20)));
await p.close();

// --- mobile menu ---
p = await b.newPage();
await p.setViewport({width:390,height:844});
await p.goto(BASE+("/fr"),{waitUntil:"networkidle0",timeout:90000});
const burger = await p.$('button[aria-controls="mobile-nav"]');
await burger.click();
await new Promise(r=>setTimeout(r,700));
console.log("mobile nav visible:", await p.$eval("#mobile-nav", e=>!e.hidden));
console.log("body scroll locked:", await p.evaluate(()=>getComputedStyle(document.body).overflow));
await p.screenshot({path:`${OUT}/mobilemenu.png`});
await p.close();

// --- contact form composes a WhatsApp link ---
p = await b.newPage();
await p.setViewport({width:1440,height:900});
await p.goto(BASE+("/fr/contact"),{waitUntil:"networkidle0",timeout:90000});
await p.type("#ef-name","Marie Dupont");
await p.select("#ef-property", await p.$eval("#ef-property option:nth-child(2)", o=>o.value));
await p.type("#ef-dates","12 - 19 juillet 2026");
await p.type("#ef-guests","8 adultes");
const mailto = await p.$eval('a[href^="mailto:"]', a=>a.getAttribute("href"));
console.log("mailto composed:", decodeURIComponent(mailto).slice(0,150).replace(/\n/g," / "));
await p.close();
await b.close();
