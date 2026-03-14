import { expect, Page } from '@playwright/test';

export class HomePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  async search(input: string): Promise<void> {
    await this.page.getByTestId('search-box').fill(input);
    await this.page.getByTestId('SearchBox-location-suggestion').first().click();
  }

  async searchLoadState(): Promise<void> {
    await expect(
      this.page.getByRole('heading', {
        name: 'Sla je slag tijdens de NVM Open Huizen Dag op 28 maart',
      })
    ).toBeVisible();
    await expect(this.page.getByRole('tab', { name: 'Koop' })).toBeVisible();
    await expect(this.page.getByRole('tab', { name: 'Huur' })).toBeVisible();
    await expect(this.page.getByRole('tab', { name: 'Nieuwbouw' })).toBeVisible();
    await expect(this.page.getByRole('tab', { name: 'Recreatie' })).toBeVisible();
    await expect(this.page.getByRole('tab', { name: 'Europa' })).toBeVisible();
    await expect(this.page.getByTestId('search-box')).toBeVisible();
    await expect(this.page.getByRole('link', { name: 'Zoek op kaart' })).toBeVisible();
    await expect(this.page.getByRole('button', { name: 'SearchBox submit button' })).toBeVisible();
  }

  async navLoadState(): Promise<void> {
    await expect(this.page.getByRole('link', { name: 'Funda', exact: true })).toBeVisible();
    await expect(
      this.page.getByRole('button', { name: /open menu item/i }).filter({ hasText: 'kopen' }).first()
    ).toBeVisible();
    await expect(
      this.page.getByRole('button', { name: /open menu item/i }).filter({ hasText: 'huren' }).first()
    ).toBeVisible();
    await expect(this.page.locator('button:has-text("Verkopen")')).toBeVisible();
    await expect(
      this.page.getByRole('button', { name: /open menu item/i }).filter({ hasText: 'nieuwbouw' }).first()
    ).toBeVisible();
    await expect(
      this.page.getByRole('button', { name: /open menu item/i }).filter({ hasText: 'verkopen' }).first()
    ).toBeVisible();
    await expect(this.page.getByRole('link', { name: 'Mijn Huis', exact: true })).toBeVisible();
    await expect(this.page.getByRole('link', { name: 'Favorieten' })).toBeVisible();
    await expect(this.page.getByRole('button', { name: /inloggen/i })).toBeVisible();
  }

  async otherServicesLoadState(): Promise<void> {
    await expect(this.page.getByRole('link', { name: 'Zoek een NVM-makelaar NVM' })).toBeVisible();
    await expect(this.page.getByRole('link', { name: 'Zoek een bedrijfsruimte' })).toBeVisible();
  }

  async expectHomePage(): Promise<void> {
    await expect(this.page).toHaveURL(/funda\.nl\/?$/);
  }

  async clickFundaLogo(): Promise<void> {
    await this.page.getByRole('link', { name: 'Funda', exact: true }).click();
    await this.expectHomePage();
  }

  async clickMijnHuis(): Promise<void> {
    await this.page.getByRole('link', { name: 'Mijn Huis', exact: true }).click();
    await expect(this.page).toHaveURL(/mijn-huis/);
    await this.returnToHomePage();
  }

  async clickFavorieten(): Promise<void> {
    await this.page.getByRole('link', { name: 'Favorieten', exact: true }).click();
    await expect(this.page).toHaveURL(/favorieten/);
    await this.returnToHomePage();
  }

  async clickInLoggen(): Promise<void> {
    await this.page.getByRole('button', { name: /inloggen/i }).click();

    // Adjust this if the real login URL is different
    await expect(this.page).toHaveURL(/account\/login/);
  }

  async returnToHomePage(): Promise<void> {
    await this.clickFundaLogo();
  }
}