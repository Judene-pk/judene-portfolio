import { test, expect } from "@playwright/test";

test.describe("Portfolio functionality", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("loads the portfolio successfully", async ({ page }) => {
    await expect(page).toHaveTitle("Judene Brown | Beyond the Code");

    await expect(
      page.getByRole("heading", { name: /code & experiments/i })
    ).toBeVisible();
  });

  test("navigates to the education section", async ({ page, isMobile }) => {
    if (isMobile) {
      await page.getByRole("button", { name: "Menu", exact: true }).click();
    }

    await page
      .getByRole("navigation", { name: "Primary navigation" })
      .getByRole("link", { name: "Education", exact: true })
      .click();

    await expect(page).toHaveURL(/#education$/);
    await expect(page.locator("#education")).toBeVisible();

    if (isMobile) {
      await expect(
        page.getByRole("button", { name: "Menu", exact: true })
      ).toBeVisible();
    }
  });

  test("provides valid coursework link targets", async ({ page }) => {
    await expect(
      page.getByRole("link", { name: /java engineering lab on github/i })
    ).toHaveAttribute(
      "href",
      "https://github.com/Judene-pk/java-engineering-lab"
    );
  });

  test("does not create horizontal page overflow", async ({ page }) => {
    await page.evaluate(async () => {
      await document.fonts.ready;
    });

    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 2
    );

    expect(hasOverflow).toBe(false);
  });

  test("closes the mobile menu using Escape", async ({ page, isMobile }) => {
    test.skip(!isMobile, "Mobile navigation test");

    const menu = page.getByRole("button", {
      name: /^(Menu|Close)$/,
    });

    await menu.click();

    await expect(menu).toHaveAccessibleName("Close");
    await expect(menu).toHaveAttribute("aria-expanded", "true");

    await page.keyboard.press("Escape");

    await expect(menu).toHaveAccessibleName("Menu");
    await expect(menu).toHaveAttribute("aria-expanded", "false");
    await expect(menu).toBeFocused();
  });
});
