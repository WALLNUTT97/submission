import { test, expect } from "@playwright/test";
import { dismissCookies } from "../../helpers/cookies";

test.describe("Listing smoke tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/zoeken/koop");
    await dismissCookies(page);
    await page.getByTestId("listingDetailsAddress").first().click();
  });

  test("1. Property information panels load", async ({ page }) => {
    const panels = [
      "category-overdracht",
      "category-bouw",
      "category-afmetingen",
      "category-indeling",
      "category-energie",
    ];
    /* These panels also exist but im not sure what is and isnt mandatory for a listing
        'category-cadastral',
        'category-buitenruimte',
        'category-bergruimte',
        'category-garage',
        'category-parkeergelegenheid',
        'category-vvechecklist'
*/

    for (const panel of panels) {
      const locator = page.getByTestId(panel);

      // panel exists
      await expect(locator).toBeVisible();

      // panel contains data
      await expect(locator).not.toBeEmpty();
    }
  });

  test("2. Opening photos brings you to the correct property photos", async ({
    page,
  }) => {
    const firstMediaLink = page.locator('#media a[href*="/media/"]').first();
    await expect(firstMediaLink).toBeVisible();

    const currentUrl = page.url();
    const currentPropertyId = currentUrl.match(/\/(\d{6,})($|\/)/)?.[1];
    expect(currentPropertyId).toBeTruthy();

    const href = await firstMediaLink.getAttribute("href");
    expect(href).toBeTruthy();
    expect(href).toContain(currentPropertyId!);

    await firstMediaLink.click();

    await expect(page).toHaveURL(
      new RegExp(`/${currentPropertyId}/media/(foto|fotos|video|videos)`),
    );
  });
});
