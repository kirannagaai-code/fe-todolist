import { test, expect } from '@playwright/test'
import { mockLogin, createTodo, checkAccessibility } from './utils/test-helpers'

test.describe('Todo CRUD operations', () => {
  test.beforeEach(async ({ page }) => {
    await mockLogin(page)
  })

  test('should create a new todo', async ({ page }) => {
    const title = 'Test todo from E2E'
    await createTodo(page, title)
    await expect(page.locator(`text=${title}`)).toBeVisible()
  })

  test('should create todo with description and priority', async ({ page }) => {
    const title = 'High priority task'
    await createTodo(page, title, {
      description: 'This is a high priority task',
      priority: 'high',
    })
    await expect(page.locator(`text=${title}`)).toBeVisible()
    await expect(page.locator('text=High')).toBeVisible()
  })

  test('should view todo details', async ({ page }) => {
    const title = 'Task for detail view'
    await createTodo(page, title, { description: 'Detailed description' })
    await page.click(`text=${title}`)
    await expect(page.locator(`text=${title}`)).toBeVisible()
    await expect(page.locator('text=Detailed description')).toBeVisible()
  })

  test('should edit todo', async ({ page }) => {
    const originalTitle = 'Original title'
    const updatedTitle = 'Updated title'
    await createTodo(page, originalTitle)
    await page.click(`text=${originalTitle}`)
    await page.click('text=Edit')
    await page.fill('input[id="title"]', updatedTitle)
    await page.click('button[type="submit"]')
    await expect(page.locator(`text=${updatedTitle}`)).toBeVisible()
    await expect(page.locator(`text=${originalTitle}`)).not.toBeVisible()
  })

  test('should complete todo', async ({ page }) => {
    const title = 'Task to complete'
    await createTodo(page, title)
    await page.click(`text=${title}`)
    await page.click('text=Mark Complete')
    await expect(page.locator('text=Mark Incomplete')).toBeVisible()
  })

  test('should reopen completed todo', async ({ page }) => {
    const title = 'Task to reopen'
    await createTodo(page, title)
    await page.click(`text=${title}`)
    await page.click('text=Mark Complete')
    await page.click('text=Mark Incomplete')
    await expect(page.locator('text=Mark Complete')).toBeVisible()
  })

  test('should pin todo', async ({ page }) => {
    const title = 'Task to pin'
    await createTodo(page, title)
    await page.click(`text=${title}`)
    await page.click('text=Pin')
    await expect(page.locator('text=Unpin')).toBeVisible()
  })

  test('should archive todo', async ({ page }) => {
    const title = 'Task to archive'
    await createTodo(page, title)
    await page.click(`text=${title}`)
    await page.click('text=Archive')
    await expect(page.locator('text=Unarchive')).toBeVisible()
  })

  test('should delete todo with confirmation', async ({ page }) => {
    const title = 'Task to delete'
    await createTodo(page, title)
    await page.click(`text=${title}`)
    await page.click('text=Delete')
    await page.click('text=Delete')
    await expect(page.locator(`text=${title}`)).not.toBeVisible()
  })

  test('should add subtasks', async ({ page }) => {
    const title = 'Task with subtasks'
    await createTodo(page, title)
    await page.click(`text=${title}`)
    await page.click('text=Add Subtask')
    await page.fill('input[placeholder="Subtask 1"]', 'First subtask')
    await page.click('text=Add Subtask')
    await page.fill('input[placeholder="Subtask 2"]', 'Second subtask')
    await page.click('button[type="submit"]')
    await expect(page.locator('text=First subtask')).toBeVisible()
    await expect(page.locator('text=Second subtask')).toBeVisible()
  })

  test('should complete subtask', async ({ page }) => {
    const title = 'Task with subtask to complete'
    await createTodo(page, title)
    await page.click(`text=${title}`)
    await page.click('text=Add Subtask')
    await page.fill('input[placeholder="Subtask 1"]', 'Subtask to complete')
    await page.click('button[type="submit"]')
    await page.click('text=Subtask to complete >> input[type="checkbox"]')
    await expect(page.locator('text=1/1')).toBeVisible()
  })

  test('should have accessible todo list page', async ({ page }) => {
    await checkAccessibility(page)
  })

  test('should have accessible todo detail page', async ({ page }) => {
    await createTodo(page, 'Accessible task')
    await page.click('text=Accessible task')
    await checkAccessibility(page)
  })

  test('should have accessible create todo form', async ({ page }) => {
    await page.click('text=New Task')
    await checkAccessibility(page)
  })
})
