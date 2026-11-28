import { expect, test } from '@playwright/test'

test.describe('Sitio público', () => {
  test('carga el inicio', async ({ page }) => {
    await page.goto('http://localhost:3000')

    await expect(page).toHaveTitle(/S.E. AGROFOT/)
    await expect(page.locator('h1').first()).toHaveText(
      'Energía y control para el campo y la industria',
    )
  })
})
