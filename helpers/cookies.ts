import { Page } from '@playwright/test';

export async function dismissCookies(page: Page): Promise<void> {
  const acceptButton = page.getByRole('button', { name: /alles accepteren/i });

  if (await acceptButton.isVisible().catch(() => false)) {
    await acceptButton.click();
  }
}

//I would have liked to use storage states instead but I ran in to issues with the agent no longer being used
//Im sure it could be solved but in the interest of time this seemed to be a fine solution