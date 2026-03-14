import { test, expect } from "@playwright/test";
import { HomePage } from "../../pages/homepage";
import { dismissCookies } from "../../helpers/cookies";

let home;

test.describe("Search functionality Smoke Tests", () => {
  test.beforeEach(async ({ page }) => {
    home = new HomePage(page);
    await home.goto();
    await dismissCookies(page);
  });

  test("1. Search functionality correctly searches", async ({ page }) => {
    await page.getByRole("button", { name: "SearchBox submit button" }).click();
    await expect(page).toHaveURL(/zoeken/);
  });

  test("2. Removing text from search input returns it to original state", async ({
    page,
  }) => {
    const searchBox = await page.getByTestId("search-box");
    await searchBox.fill("Amsterdam");
    await searchBox.clear();
    await expect(
      page.locator("div.absolute.top-0.right-0 button"),
    ).toBeVisible();
    await searchBox.fill("Amsterdam");
    await page.locator("div.absolute.top-0.right-0 button").click();
    await expect(
      page.getByRole("button", { name: "SearchBox submit button" }),
    ).toBeVisible();
  });

  test("3. Can search by postcode and receive correct result", async ({
    page,
  }) => {
    await home.search("1012LJ");
    await expect(page).toHaveURL(/selected_area=.*1012lj/i);
    await expect(page.getByTestId("pageHeader")).toContainText(/1012LJ/i);
  });

  test("4. Can search by city and receive correct city in result", async ({
    page,
  }) => {
    await home.search("Amsterdam");
    await expect(page).toHaveURL(/selected_area=.*amsterdam/i);
    await expect(page.getByTestId("pageHeader")).toContainText(/amsterdam/i);
  });

  test("5. Recieve search suggestions when typing place name", async ({
    page,
  }) => {
    await page.getByTestId("search-box").fill("Amster");
    await expect(
      page.getByTestId("SearchBox-location-suggestion").first(),
    ).toContainText("Amsterdam");
  });
});
