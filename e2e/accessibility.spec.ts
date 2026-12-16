import { test, expect } from '@playwright/test'
import { mockLogin, createTodo, checkAccessibility } from './utils/test-helpers'

test.describe('Accessibility audit', () => {
  test.beforeEach(async ({ page }) => {
    await mockLogin(page)
  })

  const pages = [
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'My Tasks', path: '/todos' },
    { name: 'Today', path: '/todos/today' },
    { name: 'Upcoming', path: '/todos/upcoming' },
    { name: 'Completed', path: '/todos/completed' },
    { name: 'New Task', path: '/todos/new' },
    { name: 'Categories', path: '/categories' },
    { name: 'Settings', path: '/settings' },
  ]

  for (const { name, path } of pages) {
    test(`should have no accessibility violations on ${name}`, async ({ page }) => {
      await page.goto(path)
      await checkAccessibility(page)
    })
  }

  test('should have no accessibility violations on todo detail', async ({ page }) => {
    await createTodo(page, 'Accessible detail task')
    await page.click('text=Accessible detail task')
    await checkAccessibility(page)
  })

  test('should have proper heading hierarchy', async ({ page }) => {
    await page.goto('/todos')
    const h1 = page.locator('h1')
    await expect(h1).toHaveCount(1)
    await expect(h1.first()).toHaveText('My Tasks')
  })

  test('should have proper focus management', async ({ page }) => {
    await page.goto('/todos')
    await page.keyboard.press('Tab')
    const focused = await page.evaluate(() => document.activeElement?.tagName)
    expect(focused).toBeTruthy()
  })

  test('should have skip links or proper landmark regions', async ({ page }) => {
    await page.goto('/todos')
    const main = page.locator('main')
    await expect(main).toBeVisible()
    const nav = page.locator('nav[aria-label="Primary"]')
    await expect(nav).toBeVisible()
  })

  test('should have proper color contrast', async ({ page }) => {
    await page.goto('/todos')
    await checkAccessibility(page)
  })

  test('should support reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/todos')
    const transitionDuration = await page.evaluate(() => {
      const style = getComputedStyle(document.body)
      return style.transitionDuration
    })
    expect(transitionDuration).toBe('0.01ms')
  })

  test('should have accessible form labels', async ({ page }) => {
    await page.goto('/todos/new')
    const titleInput = page.locator('input[id="title"]')
    await expect(titleInput).toHaveAttribute('aria-invalid', 'false')
    const label = page.locator('label[for="title"]')
    await expect(label).toBeVisible()
  })

  test('should have accessible button names', async ({ page }) => {
    await page.goto('/todos')
    const newTaskBtn = page.locator('button:has-text("New Task")')
    await expect(newTaskBtn).toHaveText('New Task')
  })

  test('should announce dynamic content changes', async ({ page }) => {
    await page.goto('/todos')
    await createTodo(page, 'Announced task')
    const alert = page.locator('[role="alert"], [role="status"]')
    await expect(alert).toBeVisible()
  })
})
