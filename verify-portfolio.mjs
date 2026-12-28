import { chromium } from "playwright-core";
import { projects, ledger } from "./src/portfolioData.ts";
import assert from "node:assert/strict";
const b = await chromium.launch({ channel: "chrome" });
try {
  const p = await b.newPage({ reducedMotion: "reduce" });
  p.setDefaultTimeout(4000);
  p.on("pageerror", (e) => console.log(e.message));
  p.on("console", (x) => {
    if (["error", "warning"].includes(x.type()))
      console.log(x.text().slice(0, 120));
  });
  const base = "http://localhost:5193/our-work";
  async function check() {
    await p.waitForSelector(".folio");
    if (
      await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)
    )
      console.log("overflow", p.url());
  }
  for (const width of [1366, 375]) {
    await p.setViewportSize({ width, height: 840 });
    await p.goto(base);
    await check();
    if (width === 1366) await p.screenshot({ path: "portfolio-check.jpg" });
    assert.equal(await p.locator(".cases a").count(), 6);
    for (const project of projects) {
      for (const r of ledger(project))
        assert.equal(r.sent - r.received - Math.abs(r.adjustment), r.balance);
      await p.goto(base + "/" + project.id);
      await check();
      await p.click('a[href$="/dashboard#workspace"]');
      await p.waitForSelector(".recharts-surface");
      await check();
      await p.locator(".ledger a").nth(2).click();
      await p.waitForSelector("#review");
      await check();
      assert.match(await p.innerText("#review small"), /open/i);
      await p.locator("#review button").nth(1).click();
      await p.waitForSelector("#review button:nth-child(2)[aria-pressed=true]");
      assert.match(await p.innerText("#review .math"), /= 0 kg/);
      if (width === 1366) {
        const [dl] = await Promise.all([
          p.waitForEvent("download"),
          p.click("a[download]"),
        ]);
        assert.equal(await dl.failure(), null);
      }
      console.log(width, project.id);
    }
  }
} finally {
  await b.close();
}
