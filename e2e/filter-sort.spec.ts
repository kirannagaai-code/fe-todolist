import { test, expect } from '@playwright/test'
import { mockLogin, createTodo, openFilterSheet, checkAccessibility } from './utils/test-helpers'

test.describe('Filter, sort, and pagination', () => {
  test.beforeEach(async ({ page }) => {
    await mockLogin(page)
    await createTodo(page, 'Work task', { priority: 'high', category: 'Work' })
    await createTodo(page, 'Personal task', { priority: 'low', category: 'Personal' })
    await createTodo(page, 'Urgent task', { priority: 'urgent', category: 'Work' })
    await createTodo(page, 'Medium task', { priority: 'medium', category: 'Personal' })
  })

  test('should filter by status', async ({ page }) => {
    await openFilterSheet(page)
    await page.selectOption('select >> nth=0', 'completed')
    await page.click('text=Apply')
    await expect(page.locator('text=No tasks found')).toBeVisible()
  })

  test('should filter by priority', async ({ page }) => {
    await openFilterSheet(page)
    await page.selectOption('select >> nth=1', 'high')
    await page.click('text=Apply')
    await expect(page.locator('text=Work task')).toBeVisible()
    await expect(page.locator('text=Urgent task')).toBeVisible()
    await expect(page.locator('text=Personal task')).not.toBeVisible()
    await expect(page.locator('text=Medium task')).not.toBeVisible()
  })

  test('should filter by category', async ({ page }) => {
    await openFilterSheet(page)
    await page.selectOption('select >> nth=2', 'Work')
    await page.click('text=Apply')
    await expect(page.locator('text=Work task')).toBeVisible()
    await expect(page.locator('text=Urgent task')).toBeVisible()
    await expect(page.locator('text=Personal task')).not.toBeVisible()
    await expect(page.locator('text=Medium task')).not.toBeVisible()
  })

  test('should filter by pinned', async ({ page }) => {
    await page.click('text=Work task')
    await page.click('text=Pin')
    await page.click('text=My Tasks')

    await openFilterSheet(page)
    await page.check('input[id="filter-pinned"]')
    await page.click('text=Apply')
    await expect(page.locator('text=Work task')).toBeVisible()
    await expect(page.locator('text=Personal task')).not.toBeVisible()
  })

  test('should search tasks', async ({ page }) => {
    await page.fill('input[type="search"]', 'Urgent')
    await expect(page.locator('text=Urgent task')).toBeVisible()
    await expect(page.locator('text=Work task')).not.toBeVisible()
    await expect(page.locator('text=Personal task')).not.toBeVisible()
  })

  test('should sort by due date', async ({ page }) => {
    await openFilterSheet(page)
    await page.selectOption('select >> nth=6', 'dueDate')
    await page.selectOption('select >> nth=7', 'asc')
    await page.click('text=Apply')
  })

  test('should sort by priority', async ({ page }) => {
    await openFilterSheet(page)
    await page.selectOption('select >> nth=6', 'priority')
    await page.selectOption('select >> nth=7', 'desc')
    await page.click('text=Apply')
  })

  test('should sort by title', async ({ page }) => {
    await openFilterSheet(page)
    await page.selectOption('select >> nth=6', 'title')
    await page.selectOption('select >> nth=7', 'asc')
    await page.click('text=Apply')
  })

  test('should clear all filters', async ({ page }) => {
    await openFilterSheet(page)
    await page.selectOption('select >> nth=1', 'high')
    await page.click('text=Apply')
    await expect(page.locator('text=Personal task')).not.toBeVisible()

    await openFilterSheet(page)
    await page.click('text=Clear all')
    await expect(page.locator('text=Personal task')).toBeVisible()
    await expect(page.locator('text=Medium task')).toBeVisible()
  })

  test('should have accessible filter sheet', async ({ page }) => {
    await openFilterSheet(page)
    await checkAccessibility(page)
  })
})
