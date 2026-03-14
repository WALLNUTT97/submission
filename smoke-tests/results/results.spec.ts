import { test, expect } from "@playwright/test";
import { dismissCookies } from "../../helpers/cookies";

test.describe("Search Results Smoke Tests", () => {
  test("1. Results page displays property cards", async ({ page }) => {
    await page.goto("/zoeken/koop");
    await dismissCookies(page);
    await expect(
      page.getByTestId("listingDetailsAddress").first(),
    ).toBeVisible();
    const results = page.getByTestId("listingDetailsAddress");
    const count = await results.count();
    expect(count).toBeGreaterThan(0);
  });

  test("2. Property cards are sorted by price high to low", async ({
    page,
  }) => {
    await page.goto("/zoeken/koop/?sort=%22price_down%22");
    await dismissCookies(page);
    await expect(
      page.getByTestId("listingDetailsAddress").first(),
    ).toBeVisible();

    const pageText = await page.locator("main").innerText();

    const prices = [...pageText.matchAll(/€\s*([\d.]+)/g)]
      .map((match) => Number(match[1].replace(/\./g, "")))
      .filter((price) => !Number.isNaN(price));

    const nonSponsoredPrices = prices.slice(3, 10);

    expect(nonSponsoredPrices.length).toBeGreaterThan(1);

    const sortedPrices = [...nonSponsoredPrices].sort((a, b) => b - a);
    expect(nonSponsoredPrices).toEqual(sortedPrices);
  });

  test("3. Property card correctly opens property", async ({ page }) => {
    await page.goto("/zoeken/koop");
    await dismissCookies(page);
    await expect(
      page.getByTestId("listingDetailsAddress").first(),
    ).toBeVisible();
    const firstListing = page.getByTestId("listingDetailsAddress").first();
    const listingText = await firstListing.innerText();
    const street = listingText.split("\n")[0];
    await firstListing.click();
    await expect(page).toHaveURL(/\/koop\//);
    await expect(page.locator("h1")).toContainText(street);
  });
});
