import { type Page } from '@playwright/test'
import { injectAxe, checkA11y } from 'axe-playwright'

export const TEST_USER = {
  email: 'test@example.com',
  password: 'TestPass123!',
  firstName: 'Test',
  lastName: 'User',
}

export async function mockLogin(page: Page) {
  await page.addInitScript(() => {
    localStorage.setItem('todo-auth-tokens', JSON.stringify({
      state: {
        user: { id: '1', firstName: 'Test', lastName: 'User', email: 'test@example.com', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
        accessToken: 'mock-access-token',
        refreshToken: 'mock-refresh-token',
        isAuthenticated: true,
        isLoading: false,
      },
    }))
  })
  await page.goto('/todos')
  await page.waitForLoadState('networkidle')
}

export async function createTodo(page: Page, title: string, options: {
  description?: string
  priority?: 'low' | 'medium' | 'high' | 'urgent'
  dueDate?: string
  category?: string
} = {}) {
  await page.click('text=New Task')
  await page.fill('input[id="title"]', title)
  if (options.description) {
    await page.fill('textarea[id="description"]', options.description)
  }
  if (options.priority) {
    await page.click('select >> nth=0')
    await page.selectOption('select >> nth=0', options.priority)
  }
  if (options.dueDate) {
    await page.fill('input[type="date"]', options.dueDate)
  }
  if (options.category) {
    await page.click('select >> nth=1')
    await page.selectOption('select >> nth=1', options.category)
  }
  await page.click('button[type="submit"]')
  await page.waitForURL(/\/todos/)
}

export async function openFilterSheet(page: Page) {
  await page.click('button:has-text("Filters")')
  await page.waitForSelector('[role="dialog"]')
}

export async function checkAccessibility(page: Page) {
  await injectAxe(page)
  await checkA11y(page, undefined, {
    detailedReport: true,
    includedImpacts: ['critical', 'serious', 'moderate', 'minor'],
  })
}
