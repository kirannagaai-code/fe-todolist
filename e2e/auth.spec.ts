import { test, expect } from '@playwright/test'
import { checkAccessibility } from './utils/test-helpers'

test.describe('Authentication UI flows', () => {
  test('should show login page', async ({ page }) => {
    await page.goto('/login')
    await expect(page.locator('text=Sign in to Todo')).toBeVisible()
    await expect(page.locator('input[id="email"]')).toBeVisible()
    await expect(page.locator('input[id="password"]')).toBeVisible()
    await expect(page.locator('button[type="submit"]')).toBeVisible()
  })

  test('should show register page', async ({ page }) => {
    await page.goto('/register')
    await expect(page.locator('text=Create your account')).toBeVisible()
    await expect(page.locator('input[id="firstName"]')).toBeVisible()
    await expect(page.locator('input[id="lastName"]')).toBeVisible()
    await expect(page.locator('input[id="email"]')).toBeVisible()
    await expect(page.locator('input[id="password"]')).toBeVisible()
    await expect(page.locator('input[id="confirmPassword"]')).toBeVisible()
  })

  test('should show validation errors for empty registration', async ({ page }) => {
    await page.goto('/register')
    await page.click('button[type="submit"]')
    await expect(page.locator('text=First name is required')).toBeVisible()
    await expect(page.locator('text=Last name is required')).toBeVisible()
    await expect(page.locator('text=Invalid email address')).toBeVisible()
    await expect(page.locator('text=Password is required')).toBeVisible()
  })

  test('should show error for password mismatch', async ({ page }) => {
    await page.goto('/register')
    await page.fill('input[id="firstName"]', 'Test')
    await page.fill('input[id="lastName"]', 'User')
    await page.fill('input[id="email"]', 'test@example.com')
    await page.fill('input[id="password"]', 'TestPass123!')
    await page.fill('input[id="confirmPassword"]', 'DifferentPass123!')
    await page.click('button[type="submit"]')
    await expect(page.locator('text=Passwords do not match')).toBeVisible()
  })

  test('should redirect unauthenticated users to login', async ({ page }) => {
    await page.goto('/todos')
    await expect(page).toHaveURL('/login')
  })

  test('should have accessible login page', async ({ page }) => {
    await page.goto('/login')
    await checkAccessibility(page)
  })

  test('should have accessible register page', async ({ page }) => {
    await page.goto('/register')
    await checkAccessibility(page)
  })
})
