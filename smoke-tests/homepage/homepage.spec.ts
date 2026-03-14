import { test, expect } from "@playwright/test";
import { HomePage } from "../../pages/homepage";
import { dismissCookies } from "../../helpers/cookies";

let home;

test.describe("Homepage Smoke Tests", () => {
  test.beforeEach(async ({ page }) => {
    home = new HomePage(page);
    await home.goto();
    dismissCookies(page);
  });

  test("1. Page element load correctly", async ({ page }) => {
    await home.searchLoadState();
    await home.navLoadState();
    await home.otherServicesLoadState();

    //From here I would include more load states to include the rest of page elements
    //but I assume those elements change often and without tagging it feels redundant.
    //One could take a morning to tag the elements and write load state commands as seen above
  });

  test("2. Non search page elements navigate correctly", async ({ page }) => {
    await home.clickFundaLogo();
    await home.clickMijnHuis();
    await home.clickFavorieten();
    await home.clickInLoggen();
  });

  test("3. Search input accepts text input, async", async ({ page }) => {
    await page.getByTestId("search-box").fill("Damrak");
    const searchInput = page.getByTestId("search-box");
    await expect(searchInput).toHaveValue("Damrak");
  });
});
