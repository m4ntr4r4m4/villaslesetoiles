import puppeteer from "puppeteer-core";
import path from "node:path";

/** Renders proposal/proposal.html to a print-ready A4 PDF. */
const DIR = path.join(process.cwd(), "proposal");
const OUT = path.join(DIR, "Villas-Les-Etoiles-Proposition.pdf");

const b = await puppeteer.launch({
  executablePath: "/usr/bin/chromium",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--allow-file-access-from-files"],
});
const p = await b.newPage();
const errs = [];
p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
p.on("requestfailed", (r) => errs.push("FAILED " + r.url().split("/").pop()));

await p.goto("file://" + path.join(DIR, "proposal.html"), {
  waitUntil: "networkidle0", timeout: 120000,
});
await p.evaluate(() => document.fonts.ready);
await new Promise((r) => setTimeout(r, 1200));

await p.pdf({ path: OUT, format: "A4", printBackground: true,
  margin: { top: "0", right: "0", bottom: "0", left: "0" }, preferCSSPageSize: true });

console.log("pages:", await p.$$eval(".page", (e) => e.length));
console.log("asset errors:", errs.length ? errs.slice(0, 5) : "none");
console.log("->", OUT);
await b.close();
