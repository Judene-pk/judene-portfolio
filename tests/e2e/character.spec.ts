import { test, expect } from "@playwright/test";

test.describe("3D character resilience", () => {
  test("loads a valid static character image", async ({
    page,
  }) => {
    await page.emulateMedia({
      reducedMotion: "reduce",
    });

    await page.goto("/");

    const poster = page.locator(
      ".hero-character-poster"
    );

    await expect(poster).toBeVisible();

    await expect(poster).toHaveCSS("opacity", "1");

    await expect
      .poll(() =>
        poster.evaluate(
          (image) =>
            (image as HTMLImageElement).naturalWidth
        )
      )
      .toBeGreaterThan(0);
  });

  test("respects reduced-motion preferences", async ({
    page,
  }) => {
    const modelRequests: string[] = [];

    page.on("request", (request) => {
      if (/\.glb(?:\?|$)/.test(request.url())) {
        modelRequests.push(request.url());
      }
    });

    await page.emulateMedia({
      reducedMotion: "reduce",
    });

    await page.goto("/");

    await expect(
      page.locator(".hero-character-poster")
    ).toHaveCSS("opacity", "1");

    await expect(
      page.locator(".hero-character canvas")
    ).toHaveCount(0);

    await expect(
      page.locator("#home")
    ).not.toHaveClass(/home-scroll-stage/);

    expect(modelRequests).toHaveLength(0);
  });

  test("retains the poster when WebGL is unavailable", async ({
    page,
  }) => {
    await page.emulateMedia({
      reducedMotion: "no-preference",
    });

    await page.addInitScript(() => {
      const originalGetContext =
        HTMLCanvasElement.prototype.getContext;

      Object.defineProperty(
        HTMLCanvasElement.prototype,
        "getContext",
        {
          configurable: true,

          value: function (
            this: HTMLCanvasElement,
            contextId: string,
            ...args: unknown[]
          ) {
            if (
              contextId === "webgl" ||
              contextId === "webgl2" ||
              contextId === "experimental-webgl"
            ) {
              document.documentElement.dataset.webglBlocked =
                "true";

              return null;
            }

            return Reflect.apply(
              originalGetContext,
              this,
              [contextId, ...args]
            );
          },
        }
      );
    });

    await page.goto("/");

    await expect(page.locator("html")).toHaveAttribute(
      "data-webgl-blocked",
      "true",
      { timeout: 20000 }
    );

    await expect(
      page.locator(".hero-character-poster")
    ).toHaveCSS("opacity", "1");

    await expect(
      page.getByRole("heading", {
        name: /Judene Brown/i,
      })
    ).toBeVisible();
  });
});