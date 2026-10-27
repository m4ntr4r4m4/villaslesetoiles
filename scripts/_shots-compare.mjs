import puppeteer from "puppeteer-core";
const OUT="/tmp/claude-1000/-home-m4ntr4vm/a0e1a3d0-2570-4bfa-9d79-4b0e1aaf32d5/scratchpad/prop";
import fs from "node:fs"; fs.mkdirSync(OUT,{recursive:true});
const b=await puppeteer.launch({executablePath:"/usr/bin/chromium",headless:true,
  args:["--no-sandbox","--disable-dev-shm-usage","--hide-scrollbars"]});
const shots=[
 ["old-home-desk","https://villaslesetoiles.com/",1440,900],
 ["old-home-mob","https://villaslesetoiles.com/",390,844],
 ["old-prop-desk","https://villaslesetoiles.com/villa-etoile-des-sables-marrakech",1440,900],
 ["old-prop-mob","https://villaslesetoiles.com/villa-etoile-des-sables-marrakech",390,844],
 ["new-home-desk","http://localhost:3010/fr",1440,900],
 ["new-home-mob","http://localhost:3010/fr",390,844],
 ["new-prop-desk","http://localhost:3010/fr/villa-etoile-des-sables-marrakech",1440,900],
 ["new-prop-mob","http://localhost:3010/fr/villa-etoile-des-sables-marrakech",390,844],
];
for (const [name,url,w,h] of shots){
  const p=await b.newPage(); await p.setViewport({width:w,height:h});
  try{
    await p.goto(url,{waitUntil:"networkidle2",timeout:120000});
    await new Promise(r=>setTimeout(r,3500));
    await p.screenshot({path:`${OUT}/${name}.png`});
    console.log("ok  ",name);
  }catch(e){console.log("FAIL",name,e.message.slice(0,60));}
  await p.close();
}
await b.close();
