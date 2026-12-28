import { chromium } from "playwright-core";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const p = await browser.newPage();
p.on("pageerror", (e) => console.log(e.message));
p.on("console", (m) => {
  if (["error", "warning"].includes(m.type()))
    console.log(m.text().slice(0, 140));
});
p.on("response", (r) => {
  if (r.status() >= 400) console.log(r.url());
});
await p.goto("http://localhost:5193/", { waitUntil: "networkidle" });
const links = await p
  .locator("a")
  .evaluateAll((els) => [
    ...new Set(
      els.filter((e) => e.origin === location.origin).map((e) => e.pathname),
    ),
  ]);
console.log(links);
for (const width of [1440, 768, 375, 320]) {
  await p.setViewportSize({ width, height: 900 });
  for (const link of links) {
    await p.goto("http://localhost:5193" + link);
    await p.waitForSelector("h1");
    if (
      await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)
    )
      console.log("overflow", link, width);
    if (link === "/" && width === 1440) {
      await p.waitForTimeout(1100);
      await p.screenshot({ path: "preview.jpg" });
    }
  }
}
await p.goto("http://localhost:5193/contact");
await p.locator("input").first().waitFor();
for (const [i, v] of ["Ada Test", "test@example.org", "Test", "UK"].entries())
  await p.locator("input").nth(i).fill(v);
await p.selectOption("select", "Mining");
await p.fill("textarea", "Sample enquiry for demo");
await p.click("form button");
console.log(await p.locator("[role=status]").innerText());
await browser.close();
