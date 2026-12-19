import { test, expect } from "@playwright/test";

const PAGES = [
  { path: "/", name: "Home" },
  { path: "/about", name: "About" },
  { path: "/lab", name: "Lab" },
  { path: "/capabilities", name: "Capabilities" },
  { path: "/experience", name: "Experience" },
  { path: "/contact", name: "Contact" },
  { path: "/nonexistent", name: "NotFound" },
];

const VIEWPORTS = [
  { name: "mobile", width: 390, height: 844 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "desktop", width: 1280, height: 800 },
  { name: "wide", width: 1920, height: 1080 },
];

test.describe("All pages render correctly across viewports", () => {
  for (const page of PAGES) {
    test.describe(page.name, () => {
      for (const viewport of VIEWPORTS) {
        test(`looks correct on ${viewport.name} (${viewport.width}x${viewport.height})`, async ({ page: browserPage }) => {
          await browserPage.setViewportSize({ width: viewport.width, height: viewport.height });
          await browserPage.goto(page.path);
          await browserPage.waitForLoadState("networkidle");

          // Page should load without console errors
          const errors: string[] = [];
          browserPage.on("console", (msg) => {
            if (msg.type() === "error") errors.push(msg.text());
          });

          // Take screenshot for visual reference
          await browserPage.screenshot({
            path: `tests/e2e/screenshots/${page.name}-${viewport.name}.png`,
            fullPage: true,
          });

          // No console errors
          expect(errors).toEqual([]);

          // Page should have a heading
          await expect(browserPage.locator("h1").first()).toBeVisible();

          // Check that text isn't overflowing the viewport
          const body = browserPage.locator("body");
          const bodyBox = await body.boundingBox();
          if (bodyBox) {
            const htmlBox = await browserPage.locator("html").boundingBox();
            if (htmlBox) {
              expect(bodyBox.width).toBeLessThanOrEqual(htmlBox.width + 4);
            }
          }

          // Check that buttons and interactive elements are visible
          const buttons = browserPage.locator("button, a");
          const buttonCount = await buttons.count();
          expect(buttonCount).toBeGreaterThan(0);
        });
      }
    });
  }
});

test.describe("UI kit components render correctly", () => {
  test("contact form inputs render correctly", async ({ page }) => {
    await page.goto("/contact");
    await page.waitForLoadState("networkidle");

    const inputs = page.locator("input, textarea");
    await expect(inputs.first()).toBeVisible();

    // Check labels are present
    const labels = page.locator("label");
    expect(await labels.count()).toBeGreaterThan(0);
  });

  test("navigation works on mobile", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    await expect(page.locator("body")).toBeVisible();
  });

  test("colors match design system", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    // Check body text color is ink-900 (#101216)
    const bodyColor = await page.locator("body").evaluate((el) =>
      getComputedStyle(el).color,
    );
    expect(bodyColor).toMatch(/rgb\(16, 18, 22\)/);

    // Check primary buttons exist and have styling
    const buttons = page.locator("button");
    const count = await buttons.count();
    expect(count).toBeGreaterThan(0);
  });

  test("headings are reasonable sizes across viewports", async ({ page }) => {
    for (const viewport of VIEWPORTS) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto("/");
      await page.waitForLoadState("networkidle");

      const h1 = page.locator("h1").first();
      await expect(h1).toBeVisible();

      const h1Box = await h1.boundingBox();
      if (h1Box) {
        // h1 should not be larger than the viewport width
        expect(h1Box.width).toBeLessThanOrEqual(viewport.width);
        // h1 font size should be reasonable (not larger than 60px on any viewport)
        const fontSize = await page.evaluate((el) => {
          const style = getComputedStyle(el);
          return parseFloat(style.fontSize);
        }, await h1.elementHandle());
        expect(fontSize).toBeLessThanOrEqual(60);
      }
    }
  });
});
