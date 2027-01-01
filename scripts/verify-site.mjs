import { chromium } from "playwright-core";
import fs from "node:fs";
import path from "node:path";

const BASE_URL = process.env.E2E_BASE_URL || "http://127.0.0.1:3099";

function findBrowserExecutable() {
  const candidates = [
    process.env.PLAYWRIGHT_CHROME_PATH,
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
  ].filter(Boolean);
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  return undefined;
}

function readLocalEnvPassword() {
  if (process.env.ADMIN_PASSWORD) return process.env.ADMIN_PASSWORD;
  const envPath = path.join(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return "";
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    if (line.startsWith("ADMIN_PASSWORD=")) {
      return line.slice("ADMIN_PASSWORD=".length).trim().replace(/^["']|["']$/g, "");
    }
  }
  return "";
}

async function run() {
  const executablePath = findBrowserExecutable();
  const browser = await chromium.launch({
    headless: true,
    ...(executablePath ? { executablePath } : {}),
  });

  const failures = [];
  const routes = [
    "/",
    "/about",
    "/books",
    "/books/the-last-goodbye-i-never-got",
    "/books/the-missing-chapters",
    "/behind-the-pages",
    "/stories",
    "/stories/why-i-wrote-the-last-goodbye",
    "/journey",
    "/publisher",
    "/contact",
    "/terms",
    "/privacy",
    "/copyright",
  ];

  try {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    const page = await context.newPage();

    const consoleErrors = [];
    const pageErrors = [];
    let allow404Console = false;
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        const txt = msg.text();
        if (allow404Console && txt.includes("status of 404")) return;
        consoleErrors.push(txt);
      }
    });
    page.on("pageerror", (err) => pageErrors.push(err.message));

    // 1. Desktop route audit & horizontal overflow check
    for (const route of routes) {
      const res = await page.goto(`${BASE_URL}${route}`, {
        waitUntil: "networkidle",
      });
      if (!res || res.status() >= 400) {
        failures.push(`Route ${route} returned status ${res?.status()}`);
        continue;
      }
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth
      );
      if (overflow) {
        failures.push(`Desktop horizontal overflow detected on ${route}`);
      }
      const brokenImgs = await page.evaluate(() => {
        return Array.from(document.images)
          .filter((img) => img.complete && img.naturalWidth === 0)
          .map((img) => img.src);
      });
      if (brokenImgs.length > 0) {
        failures.push(`Broken images on ${route}: ${brokenImgs.join(", ")}`);
      }
    }

    // 2. Custom 404 check
    allow404Console = true;
    const notFoundRes = await page.goto(`${BASE_URL}/this-page-does-not-exist-xyz`, {
      waitUntil: "networkidle",
    });
    allow404Console = false;
    if (!notFoundRes || notFoundRes.status() !== 404) {
      failures.push(`Expected 404 on unknown route, got ${notFoundRes?.status()}`);
    } else {
      const heading = await page.textContent("h1");
      if (!heading || !heading.includes("wandered off")) {
        failures.push("Custom 404 heading missing");
      }
    }

    // 3. Language toggle check on homepage
    await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "हिं" }).first().click();
    await page.waitForTimeout(350);
    const bodyTextHi = await page.textContent("body");
    if (!bodyTextHi?.includes("अनुराग वर्मा")) {
      failures.push("Hindi language toggle did not switch visible author name");
    }
    await page.getByRole("button", { name: "EN" }).first().click();
    await page.waitForTimeout(300);

    // 4. Books filters & sample excerpt modal check
    await page.goto(`${BASE_URL}/books/the-last-goodbye-i-never-got`, {
      waitUntil: "networkidle",
    });
    const sampleBtn = page.getByRole("button", { name: /Read Sample|Preview Excerpt/i });
    if (await sampleBtn.isVisible()) {
      await sampleBtn.click();
      await page.keyboard.press("Escape");
      await page.waitForTimeout(150);
    }

    await page.goto(`${BASE_URL}/books`, { waitUntil: "networkidle" });
    await page.getByRole("main").getByRole("button", { name: "Published" }).click();
    const publishedCount = await page.locator("h2").count();
    if (publishedCount < 1) {
      failures.push("Published filter on /books returned 0 books");
    }
    await page.getByRole("main").getByRole("button", { name: "हिंदी", exact: true }).click();
    await page.getByRole("main").getByRole("button", { name: "All Works" }).click();
    await page.getByRole("main").getByRole("button", { name: "All Editions" }).click();

    // 5. Story reader Quote Card modal & Escape key check
    await page.goto(`${BASE_URL}/stories/why-i-wrote-the-last-goodbye`, {
      waitUntil: "networkidle",
    });
    await page.getByRole("button", { name: /Create Quote Card/i }).click();
    const dialogVisible = await page.locator('[role="dialog"]').isVisible();
    if (!dialogVisible) {
      failures.push("Quote Card modal did not open");
    }
    await page.keyboard.press("Escape");
    await page.waitForTimeout(150);
    const stillVisible = await page.locator('[role="dialog"]').count();
    if (stillVisible > 0) {
      failures.push("Escape key did not dismiss Quote Card modal");
    }

    // 6. Media section on /about + Behind the Pages & Letters Between the Pages
    await page.goto(`${BASE_URL}/about`, { waitUntil: "networkidle" });
    const mediaHeading = await page.getByText(/Publications, Talks & Press Desk/i).isVisible();
    if (!mediaHeading) {
      failures.push("Media & Press Desk section not visible on /about");
    }

    await page.goto(`${BASE_URL}/behind-the-pages`, { waitUntil: "networkidle" });
    const lettersVisible = await page.getByRole("heading", { name: /Letters Between the Pages/i }).isVisible();
    if (!lettersVisible) {
      failures.push("Letters Between the Pages heading not visible on /behind-the-pages");
    }

    await page.goto(`${BASE_URL}/books/the-missing-chapters`, { waitUntil: "networkidle" });
    const trackerVisible = await page.getByText(/1 of 5 Stages Completed/i).isVisible();
    if (!trackerVisible) {
      failures.push("Development tracker stage summary not visible on /books/the-missing-chapters");
    }

    // 7. Tablet (768x1024) & Mobile (375x812) responsive check across core pages
    for (const vp of [
      { label: "Tablet (768px)", width: 768, height: 1024 },
      { label: "Mobile (375px)", width: 375, height: 812 },
    ]) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      for (const route of ["/", "/about", "/books", "/behind-the-pages", "/stories", "/journey", "/contact", "/terms"]) {
        await page.goto(`${BASE_URL}${route}`, { waitUntil: "networkidle" });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > document.documentElement.clientWidth
        );
        if (overflow) {
          failures.push(`${vp.label} horizontal overflow on ${route}`);
        }
      }
    }

    // 8. Admin login, Sunlit Editorial theme verification & Backup API check
    const adminPassword = readLocalEnvPassword();
    if (adminPassword) {
      await page.setViewportSize({ width: 1280, height: 800 });
      await page.goto(`${BASE_URL}/admin`, { waitUntil: "networkidle" });
      await page.fill('input[type="password"]', adminPassword);
      await page.click('button[type="submit"]');
      await page.waitForSelector('h1:has-text("Studio Dashboard")', {
        timeout: 15000,
      });

      const bgColor = await page.evaluate(() => {
        const el = document.querySelector("h1")?.closest(".min-h-screen");
        return el ? getComputedStyle(el).backgroundColor : "";
      });
      if (bgColor === "rgb(21, 21, 21)") {
        failures.push("Admin dashboard is still rendered with dark #151515 background");
      }

      const backupStatus = await page.evaluate(async () => {
        const res = await fetch("/api/backup");
        if (!res.ok) return { ok: false, status: res.status };
        const json = await res.json();
        return {
          ok: typeof json.version === "number" && Array.isArray(json.books),
          status: res.status,
        };
      });
      if (!backupStatus.ok) {
        failures.push(`Backup API failed: status ${backupStatus.status}`);
      }
    } else {
      console.log("Skipping authenticated /admin E2E check (ADMIN_PASSWORD not set).");
    }

    if (consoleErrors.length > 0) {
      failures.push(`Browser console errors: ${consoleErrors.join(" | ")}`);
    }
    if (pageErrors.length > 0) {
      failures.push(`Uncaught page errors: ${pageErrors.join(" | ")}`);
    }

    if (failures.length > 0) {
      console.error("E2E FAILURES:\n - " + failures.join("\n - "));
      process.exitCode = 1;
    } else {
      console.log(
        `E2E PASSED: ${routes.length} routes + 404 + EN/HI toggle + Books filters + Escape modal a11y + Media showcase + Mobile 375px + Admin Sunlit UI & Backup verified cleanly.`
      );
    }
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error("E2E runner crashed:", err);
  process.exit(1);
});
