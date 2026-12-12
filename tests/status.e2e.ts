import { expect, test } from '@playwright/test'

test('keeps the requested URL and offers a localized way home on an unknown page', async ({ page }) => {
  for (const [path, heading, home, homeText] of [
    ['/en/missing/nested?source=test', 'Page not found', '/en', 'Back to home'],
    ['/kk/missing', 'Бет табылмады', '/kk', 'Басты бетке'],
    ['/zh/missing', '页面未找到', '/zh', '返回首页'],
    ['/missing', 'Страница не найдена', '/ru', 'На главную'],
  ]) {
    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible()
    await expect(page).toHaveURL(url => url.pathname + url.search === path)
    await page.getByRole('main').getByRole('link', { name: homeText, exact: true }).click()
    await expect(page).toHaveURL(url => url.pathname === home)
  }
})

test('recovers from a render error when retry reloads the original page', async ({ page }) => {
  await page.addInitScript(() => {
    if (location.pathname !== '/en/power' || sessionStorage.getItem('render-error-tested')) return

    Intl.NumberFormat = new Proxy(Intl.NumberFormat, {
      construct(target, args: ConstructorParameters<typeof Intl.NumberFormat>) {
        if (args[1]?.currency === 'KZT') {
          sessionStorage.setItem('render-error-tested', 'true')
          throw new Error('Simulated calculator rendering failure')
        }
        return Reflect.construct(target, args)
      },
    })
  })

  await page.goto('/en/power')
  await expect(page.getByRole('heading', { name: 'Something went wrong' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/en')
  await page.getByRole('button', { name: 'Try again' }).click()
  await expect(page).toHaveURL(/\/en\/power$/)
  await expect(page.getByRole('heading', { name: 'Power network construction and modernization' })).toBeVisible()
})
