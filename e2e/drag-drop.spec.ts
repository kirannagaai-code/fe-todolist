import { test, expect } from '@playwright/test'
import { mockLogin, createTodo, checkAccessibility } from './utils/test-helpers'

test.describe('Drag and drop reordering', () => {
  test.beforeEach(async ({ page }) => {
    await mockLogin(page)
  })

  test('should reorder todos via drag and drop', async ({ page }) => {
    await createTodo(page, 'First task')
    await createTodo(page, 'Second task')
    await createTodo(page, 'Third task')

    const rows = page.locator('tbody tr[data-todo-id]')
    await expect(rows).toHaveCount(3)

    const firstRow = rows.nth(0)
    const thirdRow = rows.nth(2)

    await firstRow.locator('button[aria-label="Drag to reorder"]').dragTo(thirdRow)

    await expect(rows.nth(0)).toContainText('Second task')
    await expect(rows.nth(1)).toContainText('Third task')
    await expect(rows.nth(2)).toContainText('First task')
  })

  test('should reorder via keyboard (move up/down menu)', async ({ page }) => {
    await createTodo(page, 'Task A')
    await createTodo(page, 'Task B')
    await createTodo(page, 'Task C')

    const rows = page.locator('tbody tr[data-todo-id]')
    await expect(rows).toHaveCount(3)

    await rows.nth(1).locator('button[aria-label="Task actions"]').click()
    await page.click('text=Move up')

    await expect(rows.nth(0)).toContainText('Task B')
    await expect(rows.nth(1)).toContainText('Task A')
    await expect(rows.nth(2)).toContainText('Task C')
  })

  test('should move down via keyboard menu', async ({ page }) => {
    await createTodo(page, 'Task X')
    await createTodo(page, 'Task Y')
    await createTodo(page, 'Task Z')

    const rows = page.locator('tbody tr[data-todo-id]')
    await expect(rows).toHaveCount(3)

    await rows.nth(1).locator('button[aria-label="Task actions"]').click()
    await page.click('text=Move down')

    await expect(rows.nth(0)).toContainText('Task X')
    await expect(rows.nth(1)).toContainText('Task Z')
    await expect(rows.nth(2)).toContainText('Task Y')
  })

  test('should reorder on mobile card view', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await createTodo(page, 'Mobile 1')
    await createTodo(page, 'Mobile 2')
    await createTodo(page, 'Mobile 3')

    const cards = page.locator('.lg\\:hidden [data-todo-id]')
    await expect(cards).toHaveCount(3)

    await cards.nth(0).locator('button[aria-label="Drag to reorder"]').dragTo(cards.nth(2))

    await expect(cards.nth(0)).toContainText('Mobile 2')
    await expect(cards.nth(1)).toContainText('Mobile 3')
    await expect(cards.nth(2)).toContainText('Mobile 1')
  })

  test('should have accessible drag handles', async ({ page }) => {
    await createTodo(page, 'Accessible drag')
    await checkAccessibility(page)
  })
})
