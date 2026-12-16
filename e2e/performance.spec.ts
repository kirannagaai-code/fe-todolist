import { test, expect } from '@playwright/test'
import { mockLogin } from './utils/test-helpers'

test.describe('Performance benchmarks', () => {
  test.beforeEach(async ({ page }) => {
    await mockLogin(page)
  })

  test('should load dashboard within performance budget', async ({ page }) => {
    const startTime = Date.now()
    await page.goto('/dashboard')
    await expect(page.locator('text=Dashboard')).toBeVisible()
    const loadTime = Date.now() - startTime
    expect(loadTime).toBeLessThan(3000)
  })

  test('should load todo list within performance budget', async ({ page }) => {
    const startTime = Date.now()
    await page.goto('/todos')
    await expect(page.locator('text=My Tasks')).toBeVisible()
    const loadTime = Date.now() - startTime
    expect(loadTime).toBeLessThan(2000)
  })

  test('should measure Core Web Vitals', async ({ page }) => {
    await page.goto('/todos')
    const metrics = await page.evaluate(() => {
      return new Promise((resolve) => {
        new PerformanceObserver((list) => {
          const entries = list.getEntries()
          const vitals: Record<string, number> = {}
          for (const entry of entries) {
            if (entry.entryType === 'largest-contentful-paint') {
              vitals.lcp = entry.startTime
            } else if (entry.entryType === 'first-input') {
              vitals.fid = entry.processingStart - entry.startTime
            } else if (entry.entryType === 'layout-shift' && !entry.hadRecentInput) {
              vitals.cls = (vitals.cls || 0) + entry.value
            }
          }
          resolve(vitals)
        }).observe({ entryTypes: ['largest-contentful-paint', 'first-input', 'layout-shift'] })
        setTimeout(() => resolve({}), 3000)
      })
    })
    expect(metrics.lcp).toBeLessThan(2500)
    expect(metrics.fid).toBeLessThan(100)
    expect(metrics.cls).toBeLessThan(0.1)
  })

  test('should have minimal layout shift', async ({ page }) => {
    await page.goto('/todos')
    let totalCls = 0
    await page.evaluate(() => {
      return new Promise((resolve) => {
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (entry.entryType === 'layout-shift' && !entry.hadRecentInput) {
              totalCls += entry.value
            }
          }
        }).observe({ entryTypes: ['layout-shift'] })
        setTimeout(resolve, 2000)
      })
    })
    expect(totalCls).toBeLessThan(0.1)
  })

  test('should have acceptable bundle size', async ({ page }) => {
    await page.goto('/todos')
    const resourceSizes = await page.evaluate(() => {
      return performance.getEntriesByType('resource')
        .filter((r) => r.name.includes('.js') || r.name.includes('.css'))
        .map((r) => ({ name: r.name, size: r.transferSize }))
    })
    const totalJsSize = resourceSizes
      .filter((r) => r.name.includes('.js'))
      .reduce((sum, r) => sum + r.size, 0)
    const totalCssSize = resourceSizes
      .filter((r) => r.name.includes('.css'))
      .reduce((sum, r) => sum + r.size, 0)
    expect(totalJsSize).toBeLessThan(1_000_000)
    expect(totalCssSize).toBeLessThan(100_000)
  })
})
