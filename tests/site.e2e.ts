import { expect, test } from '@playwright/test'

const pages = [
  ['', 'Инженерные решения для инфраструктуры Казахстана'],
  ['/pipelines', 'Бестраншейное восстановление трубопроводов'],
  ['/power', 'Строительство и модернизация электрических сетей'],
  ['/facades', 'Обновление городских фасадов'],
  ['/cooling', 'Климатические системы для зданий и промышленности'],
  ['/about', 'О нас'],
  ['/products', 'Товары'],
  ['/projects', 'Наши проекты'],
  ['/contacts', 'Контакты'],
] as const

for (const [section, title] of pages) {
  test(`renders /ru${section} on direct navigation`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', message => {
      if (message.type() === 'error') errors.push(message.text())
    })
    await page.route(/\/media\/(?:team\/[^/]+|(?:city|cooling|facades|pipelines|power)\.jpg)$/, route => route.fulfill({
      contentType: 'image/svg+xml',
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>',
    }))
    await page.goto(`/ru${section}`)
    const headings: Record<string, string> = { '/contacts': 'Свяжитесь с нами', '/about': 'О компании KCENGINEERING' }
    const heading = headings[section] ?? title
    await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible()
    await expect(page).toHaveTitle(new RegExp(title))
    if (section === '/about') {
      await expect(page.getByRole('heading', { name: 'Алмат Шаменов' })).toBeVisible()
      const miras = page.getByRole('article').filter({
        has: page.getByRole('heading', { name: 'Текесбаев Мирас', exact: true }),
      })
      await expect(miras.getByText('IT-директор', { exact: true })).toBeVisible()
      await expect(miras.locator('img')).toHaveCSS('border-radius', '50%')
      await expect.poll(() => page.locator('main img').evaluateAll(
        images => images.filter(image => (image as HTMLImageElement).naturalWidth > 0).length,
      )).toBe(10)
    }
    expect(errors).toEqual([])
  })
}

test('opens a sector from the catalog and changes language while keeping the section', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  await expect(page).toHaveURL(/\/ru$/)
  await page.getByRole('link', { name: /Трубопроводы.*Роботизированная/ }).click()
  await expect(page).toHaveURL(/\/ru\/pipelines$/)
  const header = page.getByRole('banner')
  for (const [label, code, heading] of [
    ['Қазақша', 'kk', 'Құбыр'],
    ['English', 'en', 'Trenchless pipeline rehabilitation'],
    ['简体中文', 'zh', '管道非开挖修复'],
    ['Русский', 'ru', 'Бестраншейное восстановление трубопроводов'],
  ]) {
    await header.getByRole('button', { name: /Язык сайта|Сайт тілі|Site language|网站语言/ }).click()
    await header.getByRole('link', { name: label, exact: true }).click()
    await expect(page).toHaveURL(new RegExp(`/${code}/pipelines$`))
    await expect(page.locator('html')).toHaveAttribute('lang', code)
    await expect(page.getByRole('heading', { level: 1 })).toContainText(new RegExp(heading, 'i'))
  }
})

test('calculates both pipeline projects on mobile and synchronizes controls', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/ru/pipelines')
  await page.getByRole('link', { name: 'Предварительный расчёт' }).click()
  const results = page.locator('[aria-live="polite"]')
  await expect(results).toContainText(/2\s000\s000\s000\s₸/)
  await expect(results).toContainText(/68,3\s?%/)
  await page.getByRole('button', { name: 'Экибастуз' }).click()
  await expect(results).toContainText(/200\s000\s000\s₸/)
  await expect(results).toContainText(/57,2\s?%/)
  const price = page.getByRole('spinbutton', { name: 'Условная цена за метр' })
  const slider = page.getByRole('slider', { name: 'Условная цена за метр' })
  await price.fill('1200000')
  await expect(slider).toHaveValue('1200000')
  await expect(results).toContainText('Превышение бюджета')
  await expect(results).toContainText(/13\s000\s000\s₸/)
  await slider.press('Home')
  await expect(price).toHaveValue('0')
  await expect(results).toContainText('—')
})

test('opens a service from the header dropdown', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/ru')
  const header = page.getByRole('banner')
  await header.getByRole('button', { name: 'Направления' }).click()
  await header.getByRole('link', { name: 'Фасады' }).click()
  await expect(page).toHaveURL(/\/ru\/facades$/)
  await expect(header.getByRole('link', { name: 'Фасады' })).toBeHidden()
})

test('validates and submits the feedback form', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/ru')
  await page.getByRole('banner').getByRole('button', { name: 'Заказать звонок' }).click()
  const dialog = page.getByRole('dialog', { name: 'Заявка на звонок' })
  await expect(dialog).toBeVisible()
  await expect(dialog.getByText('Оставьте контакты, и мы с вами свяжемся.')).toBeVisible()
  await expect(dialog.getByLabel('Комментарии')).toBeVisible()
  await dialog.getByRole('button', { name: 'Отправить заявку' }).click()
  await expect(dialog.getByText('Заполните это поле')).toHaveCount(2)
  await expect(dialog.getByLabel('Имя')).toBeFocused()
  await dialog.getByLabel('Имя').fill('Мирас')
  const phone = dialog.getByLabel('Телефон')
  await phone.pressSequentially('700')
  await expect(phone).toHaveValue('+7 (700)')
  await dialog.getByRole('button', { name: 'Отправить заявку' }).click()
  await expect(dialog.getByText('Введите номер телефона полностью')).toBeVisible()
  await phone.pressSequentially('1234567')
  await expect(phone).toHaveValue('+7 (700) 123 45 67')
  await phone.evaluate(input => (input as HTMLInputElement).setSelectionRange(9, 9))
  await phone.press('Backspace')
  await expect(phone).toHaveValue('+7 (701) 234 56 7')
  for (const value of ['+7 700 123 4567', '8 700 123 4567', '7001234567']) {
    await phone.fill(value)
    await expect(phone).toHaveValue('+7 (700) 123 45 67')
  }
  await dialog.getByRole('button', { name: 'Отправить заявку' }).click()
  await expect(dialog.getByText('Заявка принята')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
})

test('submits the consultation form on the home page', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/ru')
  const form = page.getByRole('region', { name: 'Оставить заявку' })
  await form.getByRole('button', { name: 'Получить консультацию' }).click()
  await expect(form.getByText('Заполните это поле')).toHaveCount(2)
  await form.getByLabel('Имя').fill('Мирас')
  await form.getByLabel('Телефон').pressSequentially('7001234567')
  await form.getByRole('button', { name: 'Получить консультацию' }).click()
  await expect(form.getByText('Заявка принята')).toBeVisible()
  await expect(form.getByRole('button')).toHaveCount(0)
})

test('validates email and submits the contacts page form', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/ru/contacts')
  const form = page.getByRole('article', { name: 'Напишите нам' })
  await form.getByLabel('Имя').fill('Мирас')
  await form.getByLabel('Компания').fill('KC Engineering')
  await form.getByLabel('Телефон').pressSequentially('7001234567')
  const email = form.getByLabel('Email')
  await email.fill('mail@example')
  await form.getByRole('button', { name: 'Отправить сообщение' }).click()
  await expect(form.getByText('Введите корректный email')).toBeVisible()
  await expect(email).toBeFocused()
  await email.fill('mail@example.com')
  await form.getByRole('button', { name: 'Отправить сообщение' }).click()
  await expect(form.getByText('Заявка принята')).toBeVisible()
})

test('navigates and opens the feedback form from the mobile menu', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/ru')
  const header = page.getByRole('banner')
  await expect(header.getByRole('link', { name: 'Контакты' })).toBeHidden()
  await header.getByRole('button', { name: 'Меню' }).click()
  await header.getByRole('button', { name: 'Направления' }).click()
  await header.getByRole('button', { name: 'Заказать звонок' }).click()
  await expect(page.getByRole('dialog', { name: 'Заявка на звонок' })).toBeVisible()
  await page.keyboard.press('Escape')
  await header.getByRole('link', { name: 'Контакты' }).click()
  await expect(page).toHaveURL(/\/ru\/contacts$/)
  await expect(header.getByRole('link', { name: 'Контакты' })).toBeHidden()
})

test('changes language from the last item of the mobile menu', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/ru/contacts')
  const header = page.getByRole('banner')
  await header.getByRole('button', { name: 'Меню' }).click()
  const menuItems = header.getByRole('navigation').locator(':scope > *')
  await expect(menuItems.last().getByRole('button')).toHaveAccessibleName('Язык сайта: Русский')
  await header.getByRole('button', { name: 'Язык сайта: Русский' }).click()
  await header.getByRole('link', { name: 'English', exact: true }).click()
  await expect(page).toHaveURL(/\/en\/contacts$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(header.getByRole('link', { name: 'Contacts' })).toBeHidden()
})

test('rotates the home slider every four seconds and lets the user pause it', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  const start = Date.UTC(2026, 0, 1)
  await page.clock.install({ time: start })
  await page.clock.pauseAt(start + 1000)
  await page.goto('/ru')
  await page.mouse.move(5, 890)
  const slider = page.getByRole('region', { name: 'Наши направления в фотографиях' })
  const current = slider.locator('button[aria-current="true"]')
  await expect(current).toHaveAccessibleName('Слайд 1 из 5')
  await page.clock.runFor(3900)
  await expect(current).toHaveAccessibleName('Слайд 1 из 5')
  await page.clock.runFor(200)
  await expect(current).toHaveAccessibleName('Слайд 2 из 5')
  await slider.getByRole('button', { name: 'Слайд 5 из 5' }).click()
  await page.mouse.move(5, 890)
  await page.clock.runFor(4100)
  await expect(current).toHaveAccessibleName('Слайд 1 из 5')
  await slider.getByRole('button', { name: 'Остановить слайдер' }).click()
  await page.mouse.move(5, 890)
  await page.clock.runFor(10_000)
  await expect(current).toHaveAccessibleName('Слайд 1 из 5')
  await slider.getByRole('button', { name: 'Запустить слайдер' }).click()
  await page.mouse.move(5, 890)
  await page.clock.runFor(4100)
  await expect(current).toHaveAccessibleName('Слайд 2 из 5')
})

for (const width of [390, 834, 1440]) {
  test(`keeps all four locales within a ${width}px viewport`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    for (const locale of ['ru', 'kk', 'en', 'zh']) {
      for (const [section] of pages) {
        const path = `/${locale}${section}`
        await page.goto(path)
        await expect(page.locator('html')).toHaveAttribute('lang', locale)
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
        await page.evaluate(() => document.fonts.ready)
        const pageWidth = await page.evaluate(() => document.documentElement.scrollWidth)
        expect(pageWidth, path).toBeLessThanOrEqual(width)
      }
    }
  })
}

test('animates the callback dialog through opening and closing', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/ru')
  const trigger = page.getByRole('banner').getByRole('button', { name: 'Заказать звонок' })
  const dialog = page.getByRole('dialog', { name: 'Заявка на звонок' })

  await trigger.click()
  await expect(dialog).toBeVisible()
  expect(await dialog.evaluate(element => getComputedStyle(element).animationName)).not.toBe('none')
  const close = dialog.getByRole('button', { name: 'Закрыть', exact: true })
  await close.hover()
  await expect(close).toHaveCSS('border-radius', '50%')
  await expect(close).toHaveCSS('cursor', 'pointer')
  expect(await dialog.evaluate(element => getComputedStyle(element, '::backdrop').cursor)).toBe('pointer')
  await expect(close).toHaveCSS('background-color', 'rgb(220, 234, 246)')

  const closedWithContent = await dialog.evaluate(element => new Promise(resolve => {
    element.addEventListener('animationstart', event => {
      if (event instanceof AnimationEvent && event.target === element && !event.pseudoElement && element.getAttribute('data-closing') === 'true') {
        resolve(element.hasAttribute('open') && Boolean(element.querySelector('h2')))
      }
    })
    element.querySelector('button')?.click()
    setTimeout(() => resolve(false), 1000)
  }))
  expect(closedWithContent).toBe(true)
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})

test('keeps the animated language list open after touch on a short viewport', async ({ browser }) => {
  const context = await browser.newContext({ hasTouch: true, isMobile: true, viewport: { width: 360, height: 520 } })
  try {
    const page = await context.newPage()
    await page.addInitScript(() => {
      const scrollHeight = Object.getOwnPropertyDescriptor(Element.prototype, 'scrollHeight')
      Object.defineProperty(Element.prototype, 'scrollHeight', {
        ...scrollHeight,
        get() {
          if (this.parentElement?.querySelector('button[aria-controls="' + this.id + '"]')) return 0
          return scrollHeight?.get?.call(this) ?? 0
        },
      })
    })
    await page.goto('/zh/contacts?from=menu#content')
    await page.locator('header button[aria-controls]:visible').first().tap()
    const language = page.locator('header nav button[aria-controls]').last()
    await language.tap()
    const panelId = await language.getAttribute('aria-controls')
    const panel = page.locator(`[id="${panelId}"]`)
    await expect(language).toHaveAttribute('aria-expanded', 'true')
    await expect(panel).toHaveCSS('transition-property', /grid-template-rows/)
    await expect.poll(() => panel.evaluate(element => element.clientHeight)).toBeGreaterThan(100)
    const options = panel.getByRole('link')
    await expect(options).toHaveCount(4)
    await options.filter({ hasText: 'English' }).tap()
    await expect(page).toHaveURL(/\/en\/contacts\?from=menu#content$/)
  } finally {
    await context.close()
  }
})
