import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const wcagTags = [
  "wcag2a",
  "wcag2aa",
  "wcag21a",
  "wcag21aa",
  "wcag22aa",
];

test.describe("Portfolio accessibility", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("has no automatically detectable WCAG violations", async ({
    page,
  }) => {
    const results = await new AxeBuilder({ page })
      .withTags(wcagTags)
      .analyze();

    expect(results.violations).toEqual([]);
  });

  test("mobile navigation is accessible when expanded", async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, "Mobile navigation test");

    await page.getByRole("button", {
      name: "Menu",
      exact: true,
    }).click();

    await expect(
      page.getByRole("navigation", {
        name: "Primary navigation",
      })
    ).toBeVisible();

    const results = await new AxeBuilder({ page })
      .withTags(wcagTags)
      .analyze();

    expect(results.violations).toEqual([]);
  });

  test("expanded coursework repositories are accessible", async ({
    page,
  }) => {
    const entry = page.locator("article").filter({
      has: page.getByRole("heading", {
        name: /employee management system/i,
      }),
    });

    await entry.getByRole("button", {
      name: /additional repositories/i,
    }).click();

    await expect(
      entry.getByRole("link", {
        name: /full-stack assignment 1/i,
      })
    ).toBeVisible();

    const results = await new AxeBuilder({ page })
      .withTags(wcagTags)
      .analyze();

    expect(results.violations).toEqual([]);
  });
});