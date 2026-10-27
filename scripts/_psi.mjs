import puppeteer from "puppeteer-core";
import fs from "node:fs";
const OUT="/tmp/claude-1000/-home-m4ntr4vm/a0e1a3d0-2570-4bfa-9d79-4b0e1aaf32d5/scratchpad/psi2";
fs.mkdirSync(OUT,{recursive:true});

const TARGETS=[
 ["old-home","https://villaslesetoiles.com/","mobile"],
 ["new-home","https://villaslesetoiles.vercel.app/fr","mobile"],
 ["old-prop","https://villaslesetoiles.com/villa-etoile-des-sables-marrakech","mobile"],
 ["new-prop","https://villaslesetoiles.vercel.app/fr/villa-etoile-des-sables-marrakech","mobile"],
 ["old-desk","https://villaslesetoiles.com/","desktop"],
 ["new-desk","https://villaslesetoiles.vercel.app/fr","desktop"],
];

const b=await puppeteer.launch({executablePath:"/usr/bin/chromium",headless:true,
  args:["--no-sandbox","--disable-dev-shm-usage","--window-size=1500,2400"]});
const results={};

for (const [name,url,ff] of TARGETS){
  const p=await b.newPage();
  await p.setViewport({width:1500,height:2400,deviceScaleFactor:1.5});
  await p.setUserAgent("Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36");
  const psi=`https://pagespeed.web.dev/analysis?url=${encodeURIComponent(url)}&form_factor=${ff}`;
  try{
    await p.goto(psi,{waitUntil:"domcontentloaded",timeout:120000});
    await p.waitForFunction(()=>{
      const t=document.body.innerText||"";
      return /Speed Index/.test(t) && /Cumulative Layout Shift/.test(t);
    },{timeout:300000});
    await new Promise(r=>setTimeout(r,6000));

    const data=await p.evaluate(()=>{
      const t=document.body.innerText.replace(/ /g," ");
      const metric=(label)=>{
        const re=new RegExp(label.replace(/ /g,"\\s+")+"\\s*\\n\\s*([0-9]+(?:[.,][0-9]+)?\\s*(?:s|ms)?|[0-9]*\\.?[0-9]+)");
        const m=t.match(re); return m?m[1].trim():null;
      };
      // the five gauges render as "<n>\nPerformance" etc.
      const cat=(label)=>{
        const re=new RegExp("(\\d{1,3})\\s*\\n\\s*"+label);
        const m=t.match(re); return m?+m[1]:null;
      };
      return {
        performance:cat("Performance"), accessibility:cat("Accessibility"),
        bestPractices:cat("Best Practices"), seo:cat("SEO"),
        FCP:metric("First Contentful Paint"), LCP:metric("Largest Contentful Paint"),
        TBT:metric("Total Blocking Time"), CLS:metric("Cumulative Layout Shift"),
        SI:metric("Speed Index"),
      };
    });
    results[name]={...data,url,ff};
    await p.screenshot({path:`${OUT}/${name}.png`});
    console.log(name.padEnd(10),ff.padEnd(8),
      "perf",String(data.performance).padStart(3),"a11y",String(data.accessibility).padStart(3),
      "BP",String(data.bestPractices).padStart(3),"SEO",String(data.seo).padStart(3),
      "| FCP",String(data.FCP).padStart(6),"LCP",String(data.LCP).padStart(6),
      "TBT",String(data.TBT).padStart(6),"CLS",String(data.CLS).padStart(5),"SI",String(data.SI).padStart(6));
  }catch(e){ console.log(name,"FAILED",e.message.slice(0,90)); }
  await p.close();
}
fs.writeFileSync(OUT+"/results.json",JSON.stringify(results,null,2));
console.log("\nsaved",OUT+"/results.json");
await b.close();
