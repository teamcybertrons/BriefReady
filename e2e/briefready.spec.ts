import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";
import fs from "node:fs";

async function openWorkspace(page: Page) {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("#client-text")).toBeVisible();
  await expect(page.getByRole("button", { name: /Demo message/i })).toBeEnabled();
}

async function analyseText(page: Page, text: string) {
  await page.locator("#client-text").fill(text);
  await page.getByRole("button", { name: /Analyse request/i }).click();
  await page.waitForURL("**/results", { waitUntil: "commit" });
  await expect(page.getByRole("heading", { name: /Analysis results/i })).toBeVisible();
}

async function clickTab(page: Page, name: string) {
  await page.locator(".tabbar button", { hasText: name }).first().click();
}

test.describe("BriefReady End-to-End & Accessibility Suite", () => {
  test("1, 2, 18, 20: normal request, empty/invalid inputs, responsiveness, axe-core a11y, error recovery & console errors", async ({ page }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    page.on("console", msg => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", err => pageErrors.push(err.message));

    await openWorkspace(page);

    // Accessibility check on request page
    const homeAxe = await new AxeBuilder({ page }).disableRules(["color-contrast"]).analyze();
    expect(homeAxe.violations.filter(v => v.impact === "critical" || v.impact === "serious")).toEqual([]);

    // Empty input validation
    await page.getByRole("button", { name: /Analyse request/i }).click();
    await expect(page.locator("[role='alert']:not(#__next-route-announcer__)").first()).toContainText(/at least 3 characters/i);

    // Network failure -> error recovery -> retry
    await page.route("**/api/analyse", route => route.abort("failed"), { times: 1 });
    await page.locator("#client-text").fill("Build an ecommerce website for retail customers. Launch date is May 1.");
    await page.getByRole("button", { name: /Analyse request/i }).click();
    await expect(page.locator("[role='alert']:not(#__next-route-announcer__)").first()).toBeVisible();
    consoleErrors.length = 0; // Clear the intentional aborted-request console error from the simulated failure above.

    await page.unroute("**/api/analyse");
    await page.getByRole("button", { name: /Analyse request/i }).click();
    await page.waitForURL("**/results", { waitUntil: "commit" });
    await expect(page.getByRole("heading", { name: /Analysis results/i })).toBeVisible();

    // Verify natural audience description does NOT generate gap-audience
    await clickTab(page, "Questions");
    await expect(page.locator("#output")).not.toContainText("Who will use the finished work?");

    // Desktop, Tablet, Mobile overflow checks + axe-core on results
    for (const vp of [
      { width: 1280, height: 800 },
      { width: 768, height: 1024 },
      { width: 375, height: 812 }
    ]) {
      await page.setViewportSize(vp);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, `Horizontal overflow at ${vp.width}x${vp.height}`).toBeLessThanOrEqual(2);
    }
    await page.setViewportSize({ width: 1280, height: 800 });
    const resultsAxe = await new AxeBuilder({ page }).disableRules(["color-contrast"]).analyze();
    expect(resultsAxe.violations.filter(v => v.impact === "critical" || v.impact === "serious")).toEqual([]);

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test("3, 4, 5, 6, 7, 8: conflicting budgets & deadlines, natural clarifications, duplicates & tentative/cancelled items", async ({ page }) => {
    await openWorkspace(page);
    const req =
      "Budget is INR 20,000. Budget is INR 40,000. " +
      "Launch Friday or Monday. " +
      "Build a booking portal. Build a booking portal. Build a booking portal. " +
      "Maybe add a blog. Remove old newsletter.";
    await analyseText(page, req);

    await clickTab(page, "Questions");
    await expect(page.locator("#output")).toContainText(/budget/i);
    await expect(page.locator("#output")).toContainText(/launch date/i);

    // 4. Natural-language budget clarification
    const budgetForm = page.locator("form.finding", { hasText: /budget/i }).first();
    await budgetForm.locator("textarea").fill("The final total budget is INR 40,000.");
    await budgetForm.getByRole("button", { name: /Apply clarification/i }).click();
    await expect(page.locator(".feedback-toast")).toContainText(/Clarification applied/i);

    // 6. Full-sentence deadline clarification
    const dateForm = page.locator("form.finding", { hasText: /launch date|date/i }).first();
    await dateForm.locator("textarea").fill("The final delivery deadline is Monday, 21 December 2026.");
    await dateForm.getByRole("button", { name: /Apply clarification/i }).click();
    await expect(page.locator(".feedback-toast")).toContainText(/Clarification applied/i);

    // Check confirmed checklist only has 1 deduplicated booking portal (no blog, no newsletter)
    await clickTab(page, "Checklist");
    const checks = page.locator(".check-row");
    await expect(checks).toHaveCount(1);
    await expect(checks.first()).toContainText(/booking portal/i);
  });

  test("9, 10, 11, 12, 13, 14, 21, 24: partial updates, Stripe removal, dependent cash-on-delivery, identical diff & refresh persistence", async ({ page }) => {
    await openWorkspace(page);

    // 21. Identical baseline comparison check first
    const dupReq = "Include product catalog, shopping cart, Stripe payments and an admin dashboard. Include product catalog.";
    await analyseText(page, dupReq);
    await page.getByRole("button", { name: /Save as baseline/i }).click();
    await clickTab(page, "Scope changes");
    await expect(page.locator("#output")).toContainText("Added (0)");
    await expect(page.locator("#output")).toContainText("Modified (0)");
    await expect(page.locator("#output")).toContainText("Removed (0)");

    // Full flow: resolved budget + deadline + compound deliverables + payment acceptance criteria -> Remove Stripe -> Cash on delivery -> reload
    await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); });
    await openWorkspace(page);
    await analyseText(
      page,
      "Budget is INR 20,000. Budget is INR 40,000. Launch Friday or Monday. " +
        "Include product catalog, shopping cart, Stripe payments and an admin dashboard. " +
        "Target audience is online shoppers. Acceptance criteria: Complete a test checkout and payment."
    );
    await clickTab(page, "Questions");
    await page.locator("form.finding", { hasText: /budget/i }).first().locator("textarea").fill("The final total budget is INR 40,000.");
    await page.locator("form.finding", { hasText: /budget/i }).first().getByRole("button", { name: /Apply clarification/i }).click();
    await page.locator("form.finding", { hasText: /launch/i }).first().locator("textarea").fill("Monday");
    await page.locator("form.finding", { hasText: /launch/i }).first().getByRole("button", { name: /Apply clarification/i }).click();

    await page.getByRole("button", { name: /Save as baseline/i }).click();
    await clickTab(page, "Scope changes");
    await page.locator("#updated-client-text").fill("Remove Stripe payments.");
    await page.getByRole("button", { name: /Analyse & compare against baseline/i }).click();

    // Dependent payment acceptance criterion is Unclear
    await clickTab(page, "Questions");
    const payQ = page.locator("form.finding", { hasText: /alternative payment method/i }).first();
    await expect(payQ).toBeVisible();
    await payQ.locator("textarea").fill("Cash on delivery");
    await payQ.getByRole("button", { name: /Apply clarification/i }).click();

    // Verify preserved deliverables, resolved budget/deadline, Cash on delivery, and Stripe excluded
    await clickTab(page, "Checklist");
    await expect(page.locator("#output")).toContainText(/product catalog/i);
    await expect(page.locator("#output")).toContainText(/shopping cart/i);
    await expect(page.locator("#output")).toContainText(/admin dashboard/i);
    await expect(page.locator("#output")).not.toContainText(/stripe/i);

    await clickTab(page, "Questions");
    await expect(page.locator("#output")).toContainText(/All questions resolved/i);

    // 14. Refresh persistence
    await page.reload();
    await expect(page.getByRole("heading", { name: /Analysis results/i })).toBeVisible();
    await clickTab(page, "Checklist");
    await expect(page.locator("#output")).toContainText(/product catalog/i);
    await expect(page.locator("#output")).toContainText(/admin dashboard/i);
    await expect(page.locator("#output")).not.toContainText(/stripe/i);
  });

  test("15, 16, 19, 22, 23: approval integrity (8->99 pages), revision bypass prevention, historical versions, clipboard, Markdown & PDF", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await openWorkspace(page);
    await analyseText(
      page,
      "Build an 8-page website. Target audience is small business owners. Launch date is May 1. The client will supply copy and images. Acceptance criteria: all pages pass QA."
    );

    // 22. Manual brief edit out of sync blocks approval
    await clickTab(page, "Project brief");
    const briefArea = page.locator("#brief");
    const originalBrief = await briefArea.inputValue();
    await briefArea.fill(originalBrief.replace(/8-page/gi, "99-page"));
    await expect(page.locator(".review-banner[role='alert']")).toContainText(/Unsynchronised manual brief edits/i);

    await clickTab(page, "Client review");
    await page.getByRole("button", { name: /Approve all pending/i }).click();
    await expect(page.getByRole("button", { name: /^Approve brief$/i })).toBeDisabled();

    // Reset brief so we can approve cleanly
    await clickTab(page, "Project brief");
    await page.getByRole("button", { name: /Reset to structured brief/i }).click();

    await clickTab(page, "Client review");
    await page.getByRole("button", { name: /^Approve brief$/i }).click();
    await expect(page.locator("#output")).toContainText(/Approved/i);

    // 15 & 23. Request revision -> Approve item disabled -> Edit & resolve -> fresh approval -> historical v1 preserved
    const firstItem = page.locator(".review-item").first();
    await firstItem.getByRole("button", { name: /Request revision/i }).click();
    await firstItem.locator("textarea").fill("Update to 10 pages.");
    await firstItem.getByRole("button", { name: /Submit revision request/i }).click();

    // Direct Approve item button must be disabled
    await expect(firstItem.getByRole("button", { name: /Approve item/i })).toBeDisabled();

    // Edit & resolve revision -> returns to Pending Review
    await firstItem.getByRole("button", { name: /Edit & resolve revision/i }).click();
    await firstItem.locator("textarea").fill("Build a 10-page website.");
    await firstItem.getByRole("button", { name: /Reanalyse & return to Pending Review/i }).click();
    await expect(page.locator(".feedback-toast", { hasText: /Pending Review/i })).toBeVisible();

    // Historical v1 still Approved in Version history
    await clickTab(page, "Version history");
    await expect(page.locator(".version-card").first()).toContainText(/Approved/i);

    // 19. Clipboard, Markdown download, and real rendered PDF verification
    await clickTab(page, "Project brief");
    await page.getByRole("button", { name: /^Copy$/i }).click();
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    expect(copied).toContain("# Project brief");
    expect(copied).toContain("10-page website");

    const [download] = await Promise.all([
      page.waitForEvent("download"),
      page.getByRole("button", { name: /Export \.md/i }).click()
    ]);
    const dlPath = await download.path();
    expect(dlPath).toBeTruthy();
    const mdText = fs.readFileSync(dlPath!, "utf8");
    expect(mdText).toContain("# Project brief");
    expect(mdText).toContain("10-page website");

    // Generate actual PDF using print media emulation and inspect with pdfjs-dist
    await page.emulateMedia({ media: "print" });
    const pdfBytes = await page.pdf({ format: "A4", printBackground: false });
    const pdfDoc = await pdfjsLib.getDocument({ data: new Uint8Array(pdfBytes) }).promise;
    expect(pdfDoc.numPages).toBeGreaterThanOrEqual(1);
    let fullPdfText = "";
    for (let p = 1; p <= pdfDoc.numPages; p++) {
      const pageObj = await pdfDoc.getPage(p);
      const tc = await pageObj.getTextContent();
      fullPdfText += tc.items.map((it: any) => it.str).join(" ") + "\n";
    }
    expect(fullPdfText).toContain("Project brief");
    expect(fullPdfText).toContain("10-page website");
    expect(fullPdfText).not.toContain("Analysing your request");
  });

  test("17: all 7 interactive demo steps execute cleanly and stay isolated from user work", async ({ page }) => {
    await openWorkspace(page);
    await page.locator("#client-text").fill("My private client note.");
    await page.getByRole("button", { name: /Try Interactive Demo/i }).click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    for (let step = 1; step <= 7; step++) {
      await expect(dialog).toContainText(`Step ${step} of 7`);
      if (step < 7) {
        await dialog.getByRole("button", { name: /Next/i }).click();
      }
    }
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(page.locator("#client-text")).toHaveValue("My private client note.");
  });

  test("Successive scope updates (5 steps) + Sync & Reanalyse (8->99 pages) in one continuous workflow", async ({ page }) => {
    await openWorkspace(page);
    await analyseText(
      page,
      "Include product catalog, shopping cart, Stripe payments and an admin dashboard. " +
        "Budget is INR 20,000. Target audience is shoppers. Launch date is May 1. " +
        "Acceptance criteria: Complete a test checkout and payment."
    );

    // Approve baseline
    await clickTab(page, "Client review");
    await page.getByRole("button", { name: /Approve all pending/i }).click();
    await page.getByRole("button", { name: /^Approve brief$/i }).click();

    // 1. Remove Stripe payments
    await clickTab(page, "Scope changes");
    await page.locator("#updated-client-text").fill("Remove Stripe payments.");
    await Promise.all([
      page.waitForResponse(r => r.url().includes("/api/analyse") && r.status() === 200),
      page.getByRole("button", { name: /Analyse & compare against baseline/i }).click()
    ]);

    // 2. Add order history
    await page.locator("#updated-client-text").fill("Add order history.");
    await Promise.all([
      page.waitForResponse(r => r.url().includes("/api/analyse") && r.status() === 200),
      page.getByRole("button", { name: /Analyse & compare against baseline/i }).click()
    ]);

    // 3. Change budget to INR 45,000
    await page.locator("#updated-client-text").fill("Change budget to INR 45,000.");
    await Promise.all([
      page.waitForResponse(r => r.url().includes("/api/analyse") && r.status() === 200),
      page.getByRole("button", { name: /Analyse & compare against baseline/i }).click()
    ]);

    // 4. Clarify cash on delivery
    await clickTab(page, "Questions");
    const payQ = page.locator("form.finding", { hasText: /alternative payment method/i }).first();
    await payQ.locator("textarea").fill("Cash on delivery");
    await Promise.all([
      page.waitForResponse(r => r.url().includes("/api/analyse") && r.status() === 200),
      payQ.getByRole("button", { name: /Apply clarification/i }).click()
    ]);

    // 5. Add a wishlist
    await clickTab(page, "Scope changes");
    await page.locator("#updated-client-text").fill("Add a wishlist.");
    await Promise.all([
      page.waitForResponse(r => r.url().includes("/api/analyse") && r.status() === 200),
      page.getByRole("button", { name: /Analyse & compare against baseline/i }).click()
    ]);
    await clickTab(page, "Checklist");
    await expect(page.locator("#output")).toContainText(/wishlist/i);

    // Verify all 5 changes survive refresh
    await page.reload();
    await expect(page.getByRole("heading", { name: /Analysis results/i })).toBeVisible();
    await clickTab(page, "Checklist");
    await expect(page.locator("#output")).toContainText(/product catalog/i);
    await expect(page.locator("#output")).toContainText(/shopping cart/i);
    await expect(page.locator("#output")).toContainText(/admin dashboard/i);
    await expect(page.locator("#output")).toContainText(/order history/i);
    await expect(page.locator("#output")).toContainText(/wishlist/i);
    await expect(page.locator("#output")).not.toContainText(/stripe/i);

    await clickTab(page, "Questions");
    await expect(page.locator("#output")).toContainText(/All questions resolved/i);

    // Sync & Reanalyse test in Project brief (add/edit 8-page -> 99-page without spurious questions)
    await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); });
    await openWorkspace(page);
    await analyseText(
      page,
      "Build an 8-page website. Target audience is small business owners. Launch date is May 1. The client will supply copy and images. Acceptance criteria: all pages pass QA."
    );
    await clickTab(page, "Client review");
    await page.getByRole("button", { name: /Approve all pending/i }).click();
    await page.getByRole("button", { name: /^Approve brief$/i }).click();

    await clickTab(page, "Project brief");
    const briefArea = page.locator("#brief");
    await briefArea.fill((await briefArea.inputValue()).replace("Build an 8-page website.", "Build a 99-page website."));
    await page.getByRole("button", { name: /Sync & re-analyse edits/i }).click();
    await expect(page.locator(".feedback-toast", { hasText: /synchronised/i })).toBeVisible();

    await clickTab(page, "Questions");
    await expect(page.locator("#output")).toContainText(/All questions resolved/i);

    await clickTab(page, "Client review");
    await expect(page.locator("#output")).toContainText(/Re-approval required/i);
    await expect(page.locator(".review-item", { has: page.locator("h3", { hasText: /Target audience/i }) })).toContainText(/Approved/i);
    await expect(page.locator(".review-item", { has: page.locator("h3", { hasText: /99-page website/i }) })).toContainText(/Re-approval required/i);
  });

  test("P0 Clarification Deadlock Repro: missing audience -> 100% -> approve -> wishlist revision -> 100% & reapprove", async ({ page }) => {
    await openWorkspace(page);
    await analyseText(
      page,
      "Build a 5-page website. Add a wishlist. Launch date is May 1. The client will supply copy and images. Acceptance criteria: all pages pass QA."
    );

    // Resolve audience gap
    await clickTab(page, "Questions");
    const audForm = page.locator("form.finding", { hasText: /Who will use the finished work/i }).first();
    await audForm.locator("textarea").fill("Online retail customers.");
    await Promise.all([
      page.waitForResponse(r => r.url().includes("/api/analyse") && r.status() === 200),
      audForm.getByRole("button", { name: /Apply clarification/i }).click()
    ]);
    await expect(page.locator("#output")).toContainText(/All questions resolved/i);
    await expect(page.locator("main")).toContainText("100%");

    // Approve v1
    await clickTab(page, "Client review");
    await page.getByRole("button", { name: /Approve all pending/i }).click();
    await page.getByRole("button", { name: /^Approve brief$/i }).click();
    await expect(page.locator("#output")).toContainText(/Approved/i);

    // Request and resolve wishlist revision
    const wishlistItem = page.locator(".review-item", { has: page.locator("h3", { hasText: /wishlist/i }) }).first();
    await wishlistItem.getByRole("button", { name: /Request revision/i }).click();
    await wishlistItem.locator("textarea").fill("Make wishlist shareable.");
    await wishlistItem.getByRole("button", { name: /Submit revision request/i }).click();

    await wishlistItem.getByRole("button", { name: /Edit & resolve revision/i }).click();
    await wishlistItem.locator("textarea").fill("Add a shareable wishlist.");
    await Promise.all([
      page.waitForResponse(r => r.url().includes("/api/analyse") && r.status() === 200),
      wishlistItem.getByRole("button", { name: /Reanalyse & return to Pending Review/i }).click()
    ]);

    // Readiness remains 100% and audience question does NOT reappear
    await expect(page.locator("main")).toContainText("100%");
    await clickTab(page, "Questions");
    await expect(page.locator("#output")).toContainText(/All questions resolved/i);

    // Approve revised wishlist item and re-approve brief cleanly
    await clickTab(page, "Client review");
    const updatedWishlist = page.locator(".review-item", { has: page.locator("h3", { hasText: /shareable wishlist/i }) }).first();
    await updatedWishlist.getByRole("button", { name: /Approve item/i }).click();
    await page.getByRole("button", { name: /^Approve brief$/i }).click();
    await expect(page.locator(".feedback-toast", { hasText: /Approved and saved as Version 2/i })).toBeVisible();
  });

  test("Dependent 8->99 page QA clarification + comma-less compound preservation E2E", async ({ page }) => {
    await openWorkspace(page);
    await analyseText(
      page,
      "Include Stripe payments and a shopping cart. Build an 8-page website. Target audience is shoppers. Launch date is May 1. The client will supply copy and images. Acceptance criteria: all 8 pages pass QA."
    );

    await clickTab(page, "Client review");
    await page.getByRole("button", { name: /Approve all pending/i }).click();
    await page.getByRole("button", { name: /^Approve brief$/i }).click();

    await clickTab(page, "Scope changes");
    await page.locator("#updated-client-text").fill("Remove Stripe payments and replace them with cash on delivery.");
    await Promise.all([
      page.waitForResponse(r => r.url().includes("/api/analyse") && r.status() === 200),
      page.getByRole("button", { name: /Analyse & compare against baseline/i }).click()
    ]);
    await clickTab(page, "Checklist");
    await expect(page.locator("#output")).toContainText(/shopping cart/i);
    await expect(page.locator("#output")).toContainText(/cash on delivery/i);
    await expect(page.locator("#output")).not.toContainText(/stripe/i);

    // Edit 8-page -> 99-page in brief, sync, then answer the dependent QA clarification cleanly
    await clickTab(page, "Project brief");
    const briefArea = page.locator("#brief");
    await briefArea.fill((await briefArea.inputValue()).replace("Build an 8-page website.", "Build a 99-page website."));
    await Promise.all([
      page.waitForResponse(r => r.url().includes("/api/analyse") && r.status() === 200),
      page.getByRole("button", { name: /Sync & re-analyse edits/i }).click()
    ]);

    await clickTab(page, "Questions");
    const qaForm = page.locator("form.finding", { hasText: /99-page/i }).first();
    await expect(qaForm).toBeVisible();
    await qaForm.locator("textarea").fill("Acceptance criteria: all 99 pages pass QA.");
    await Promise.all([
      page.waitForResponse(r => r.url().includes("/api/analyse") && r.status() === 200),
      qaForm.getByRole("button", { name: /Apply clarification/i }).click()
    ]);
    await expect(page.locator("#output")).toContainText(/All questions resolved/i);

    await clickTab(page, "Client review");
    await page.getByRole("button", { name: /Approve all pending/i }).click();
    for (const btn of await page.locator(".review-item button", { hasText: /^Approve item$/i }).all()) {
      if (await btn.isEnabled()) await btn.click();
    }
    await page.getByRole("button", { name: /^Approve brief$/i }).click();
    await expect(page.locator("#output")).toContainText(/Approved/i);
  });
});
