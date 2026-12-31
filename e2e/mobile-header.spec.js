import { test, expect } from '@playwright/test'

test.use({ viewport: { width: 375, height: 800 }, hasTouch: true })

test('mobile nav menu opens on tap and closes after choosing a link', async ({ page }) => {
  await page.goto('/')

  const menuButton = page.getByRole('button', { name: 'Open navigation menu' })
  const menu = page.locator('#mobile-nav-menu')

  await expect(menu).toBeHidden()
  await menuButton.tap()
  await expect(menu).toBeVisible()

  await expect(menu.getByRole('link', { name: 'Home' })).toBeVisible()
  await expect(menu.getByRole('link', { name: 'Countries' })).toBeVisible()
  await expect(menu.getByRole('link', { name: 'About' })).toBeVisible()
  await expect(menu.getByRole('link', { name: 'Social Feed' })).toBeVisible()

  await menu.getByRole('link', { name: 'Countries' }).tap()

  await expect(page).toHaveURL(/\/countries$/)
  await expect(menu).toBeHidden()
})
