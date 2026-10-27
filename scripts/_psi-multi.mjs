import puppeteer from "puppeteer-core";
import fs from "node:fs";
const OUT="/tmp/claude-1000/-home-m4ntr4vm/a0e1a3d0-2570-4bfa-9d79-4b0e1aaf32d5/scratchpad/psi3";
fs.mkdirSync(OUT,{recursive:true});
const RUNS=3;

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
const all={};

for (const [name,url,ff] of TARGETS){
  all[name]={url,ff,runs:[]};
  for (let i=1;i<=RUNS;i++){
    const p=await b.newPage();
    await p.setViewport({width:1500,height:2400,deviceScaleFactor:1.5});
    await p.setUserAgent("Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36");
    try{
      await p.goto(`https://pagespeed.web.dev/analysis?url=${encodeURIComponent(url)}&form_factor=${ff}`,
        {waitUntil:"domcontentloaded",timeout:120000});
      await p.waitForFunction(()=>{const t=document.body.innerText||"";
        return /Speed Index/.test(t)&&/Cumulative Layout Shift/.test(t);},{timeout:300000});
      await new Promise(r=>setTimeout(r,5000));
      const d=await p.evaluate(()=>{
        const t=document.body.innerText.replace(/ /g," ");
        const metric=l=>{const m=t.match(new RegExp(l.replace(/ /g,"\\s+")+"\\s*\\n\\s*([0-9]+(?:[.,][0-9]+)?\\s*(?:s|ms)?|[0-9]*\\.?[0-9]+)"));return m?m[1].trim():null};
        const cat=l=>{const m=t.match(new RegExp("(\\d{1,3})\\s*\\n\\s*"+l));return m?+m[1]:null};
        return {performance:cat("Performance"),accessibility:cat("Accessibility"),
          bestPractices:cat("Best Practices"),seo:cat("SEO"),
          FCP:metric("First Contentful Paint"),LCP:metric("Largest Contentful Paint"),
          TBT:metric("Total Blocking Time"),CLS:metric("Cumulative Layout Shift"),SI:metric("Speed Index")};
      });
      await p.screenshot({path:`${OUT}/${name}-r${i}.png`});
      all[name].runs.push(d);
      console.log(name.padEnd(10),"run",i,"perf",String(d.performance).padStart(3),
        "LCP",String(d.LCP).padStart(7),"TBT",String(d.TBT).padStart(7),"CLS",String(d.CLS).padStart(5));
    }catch(e){ console.log(name,"run",i,"FAILED",e.message.slice(0,70)); }
    await p.close();
  }
}
fs.writeFileSync(OUT+"/all.json",JSON.stringify(all,null,2));
console.log("\n=== MEDIANS ===");
const num=v=>v==null?null:parseFloat(String(v).replace(",","."));
const med=a=>{const s=a.filter(x=>x!=null).sort((x,y)=>x-y);return s.length?s[Math.floor(s.length/2)]:null};
const summary={};
for(const [k,v] of Object.entries(all)){
  const f=key=>med(v.runs.map(r=>num(r[key])));
  summary[k]={perf:f("performance"),a11y:f("accessibility"),bp:f("bestPractices"),seo:f("seo"),
    FCP:f("FCP"),LCP:f("LCP"),TBT:f("TBT"),CLS:f("CLS"),SI:f("SI"),
    perfRange:[Math.min(...v.runs.map(r=>r.performance)),Math.max(...v.runs.map(r=>r.performance))]};
  const s=summary[k];
  console.log(k.padEnd(10),"perf",String(s.perf).padStart(3),`(${s.perfRange[0]}-${s.perfRange[1]})`,
    "a11y",String(s.a11y).padStart(3),"BP",String(s.bp).padStart(3),
    "| LCP",String(s.LCP).padStart(5),"TBT",String(s.TBT).padStart(5),"CLS",String(s.CLS).padStart(5),"SI",String(s.SI).padStart(5));
}
fs.writeFileSync(OUT+"/summary.json",JSON.stringify(summary,null,2));
await b.close();
