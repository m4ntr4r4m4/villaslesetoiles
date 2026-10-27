import puppeteer from "puppeteer-core";
const BASE = process.env.BASE ?? "http://localhost:3010";
const browser = await puppeteer.launch({
  executablePath: "/usr/bin/chromium", headless: true,
  args: ["--no-sandbox","--disable-dev-shm-usage"],
});
for (const url of ["/fr","/en","/fr/villa-etoile-des-sables-marrakech","/fr/avis","/fr/contact"]) {
  for (const vp of [{width:412,height:823,deviceScaleFactor:1.75},{width:1440,height:900,deviceScaleFactor:1}]) {
    const page = await browser.newPage();
    await page.setViewport(vp);
    await page.goto(BASE+url,{waitUntil:"networkidle0",timeout:120000});
    await page.evaluate(async()=>{await new Promise(r=>{let y=0;const s=()=>{window.scrollTo(0,y);y+=500;
      if(y<document.body.scrollHeight)setTimeout(s,60);else setTimeout(r,1200)};s();});});
    await page.close();
  }
  console.log("warmed", url);
}
await browser.close();
