import puppeteer from "puppeteer-core";
const OUT = process.env.SHOTS_OUT ?? "/tmp/claude-1000/-home-m4ntr4vm/a0e1a3d0-2570-4bfa-9d79-4b0e1aaf32d5/scratchpad";
const base = process.env.SHOTS_BASE ?? "http://localhost:3111";
const targets = process.argv.slice(2);

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/chromium",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--hide-scrollbars", "--force-color-profile=srgb"],
});

for (const spec of targets) {
  const [name, url, w, h, full] = spec.split("|");
  const page = await browser.newPage();
  await page.setViewport({ width: +w, height: +h, deviceScaleFactor: 1 });
  // Entrance animations are scroll-driven; a full-page capture resizes the
  // viewport and leaves them mid-range. Neutralise them for review shots only.
  await page.evaluateOnNewDocument(() => {
    const s = document.createElement("style");
    s.textContent = ".rise{animation:none!important;opacity:1!important;transform:none!important}";
    document.addEventListener("DOMContentLoaded", () => document.head.appendChild(s));
  });
  await page.goto(base + url, { waitUntil: "networkidle0", timeout: 90000 });
  // let lazy images below the fold resolve
  await page.evaluate(async () => {
    await new Promise((r) => {
      let y = 0;
      const step = () => {
        window.scrollTo(0, y);
        y += window.innerHeight;
        if (y < document.body.scrollHeight) setTimeout(step, 120);
        else { window.scrollTo(0, 0); setTimeout(r, 600); }
      };
      step();
    });
  });
  await new Promise((r) => setTimeout(r, 900));
  await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: full === "full" });
  console.log(name, "->", url);
  await page.close();
}
await browser.close();
