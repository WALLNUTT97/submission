import { test, expect } from "@playwright/test";
import { dismissCookies } from "../../helpers/cookies";

test.describe("Filters Smoke Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/zoeken/koop");
    await dismissCookies(page);
  });

  test("1. Filter controls are visible", async ({ page }) => {
    await expect(page.getByTestId("ButtonBarFilterButton")).toBeVisible();
  });

  test("2. Applying a filter updates results", async ({ page }) => {
    const filterButton = await page.getByTestId("ButtonBarFilterButton");
    await expect(filterButton).toBeVisible();
    await filterButton.click();
    //Shaky selector but I would rather implement a proper tag and then change this.
    await page
      .getByTestId("dialog-content")
      .getByText("Deelnemende woningen")
      .click();
    await expect(page.getByTestId("SelectedFilternvm_open_house_day"))
      .toBeEnabled;

    await expect(
      page.getByTestId("listingDetailsAddress").first(),
    ).toBeVisible();
  });

  test("3. Selected filter is reflected in the UI", async ({ page }) => {
    const filterButton = await page.getByTestId("ButtonBarFilterButton");
    await expect(filterButton).toBeVisible();
    await filterButton.click();
    //Shaky selector but I would rather implement a proper tag and then change this.
    await page
      .getByTestId("dialog-content")
      .getByText("Deelnemende woningen")
      .click();

    await page.getByRole("button", { name: /resultaten/i }).click();
    await expect(page.locator("body")).toContainText(/Deelnemende woningen/i);
    await expect(page.getByTestId("SelectedFilternvm_open_house_day"))
      .toBeEnabled;
  });
});
