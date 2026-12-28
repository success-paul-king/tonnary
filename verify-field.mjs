import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const b = await chromium.launch({ channel: "chrome" });
try {
  const p = await b.newPage({
    reducedMotion: "reduce",
    deviceScaleFactor: 0.65,
  });
  p.setDefaultTimeout(5000);
  p.on("pageerror", (e) => console.log(e.message));
  p.on("response", (r) => {
    if (r.status() >= 400) console.log(r.url());
  });
  const base = "http://localhost:5193";
  for (const width of [1366, 375]) {
    await p.setViewportSize({ width, height: 900 });
    for (const route of [
      "/",
      "/solutions",
      "/about",
      "/pricing",
      "/industries",
      "/our-work",
      "/resources",
      "/platform",
      "/integrations",
      "/contact",
      "/signin",
      "/signup",
    ]) {
      await p.goto(base + route);
      await p.waitForSelector("h1");
      if (
        await p.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        )
      )
        console.log("overflow", width, route);
      if (
        route === "/" ||
        (width === 1366 && ["/about", "/pricing", "/solutions"].includes(route))
      )
        await p.screenshot({
          path:
            process.env.TEMP +
            "/ton" +
            width +
            (route.slice(1) || "home") +
            ".jpg",
        });
      if (route === "/") {
        assert.equal(await p.locator('header nav a[href="/"]').count(), 0);
        await p.waitForSelector(".reviewWindow");
        await p.click('.weighHero a[href="/platform"]');
        await p.waitForURL("**/platform");
        await p.click("header .logo");
        await p.waitForSelector(".reviewWindow");
        await p.locator("input[type=range]").last().fill("0");
        assert.match(await p.innerText(".balance h3"), /consistent/);
        await p.locator("input[type=range]").first().fill("-240");
        assert.match(await p.innerText(".balance h3"), /loaded/);
        await p.click(".balance button");
        assert.match(await p.innerText(".balance h3"), /tare/);
      }
      if (route === "/pricing") {
        await p.click(".compare summary");
        await p.click(".questions summary");
      }
      if (route === "/signup") {
        for (const [i, v] of ["Test", "Demo", "test@example.org"].entries())
          await p.locator("input").nth(i).fill(v);
        await p.click("form button");
        await p.waitForSelector("form [role=status]");
      }
    }
    console.log(width, "passed");
  }
} finally {
  await b.close();
}
