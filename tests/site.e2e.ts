import { expect, test } from '@playwright/test'

const pages = [
  ['', 'Инженерные решения для инфраструктуры Казахстана'],
  ['/pipelines', 'Бестраншейное восстановление трубопроводов'],
  ['/power', 'Строительство и модернизация электрических сетей'],
  ['/facades', 'Обновление городских фасадов'],
  ['/cooling', 'Климатические системы для зданий и промышленности'],
  ['/about', 'О нас'],
  ['/products', 'Товары'],
  ['/news', 'Новости компании'],
  ['/partners', 'Стратегические партнёры'],
  ['/contacts', 'Контакты'],
] as const

// Фото и видео из /content/ живут на сервере, а не в репозитории: в тестах подменяем их заглушкой.
test.beforeEach(async ({ page }) => {
  await page.route(/\/content\/.+/, route => route.fulfill({
    contentType: 'image/svg+xml',
    body: '<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>',
  }))
})

for (const [section, title] of pages) {
  test(`renders /ru${section} on direct navigation`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', message => {
      if (message.type() === 'error') errors.push(message.text())
    })
    await page.route(/\/(?:content\/.+|media\/(?:city|cooling|facades|pipelines|power)\.jpg)$/, route => route.fulfill({
      contentType: 'image/svg+xml',
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>',
    }))
    await page.goto(`/ru${section}`)
    const headings: Record<string, string> = { '/contacts': 'Свяжитесь с нами', '/about': 'О компании KZ–CHINA ENGINEERING' }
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
      await expect(page.locator('main img')).toHaveCount(18)
    }
    expect(errors).toEqual([])
  })
}

test('opens a sector from the catalog and changes language while keeping the section', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  await expect(page).toHaveURL(/\/ru$/)
  await page.locator('#sectors').getByRole('link', { name: /Модернизация трубопроводов.*Роботизированная/ }).click()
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

test('shows the visit banner and five directions on desktop, tablet and phone', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const [width, columns] of [[1440, 3], [834, 2], [390, 1]]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/ru')
    const visit = page.getByRole('region', { name: 'Посетите предприятия Китая' })
    await expect(visit.getByRole('heading', { name: 'Приглашаем посетить наши передовые технологии' })).toBeVisible()
    await expect(visit.getByRole('link', { name: 'Подробнее о визите' })).toHaveAttribute('href', '#visits')
    await expect(visit.getByRole('list', { name: 'Что входит в программу визита' }).getByRole('listitem')).toHaveCount(width < 468 ? 0 : 6)
    await expect(page.getByRole('button', { name: /слайд/i })).toHaveCount(0)
    const cards = page.locator('#sectors').getByRole('article')
    await expect(cards).toHaveCount(5)
    await cards.last().scrollIntoViewIfNeeded()
    await expect.poll(() => cards.locator('img').evaluateAll(
      images => images.every(image => (image as HTMLImageElement).naturalWidth > 0),
    )).toBe(true)
    const firstRow = await cards.evaluateAll(nodes => nodes.filter(node =>
      node.getBoundingClientRect().top === nodes[0].getBoundingClientRect().top,
    ).length)
    expect(firstRow).toBe(columns)
    await cards.last().getByRole('link').click()
    await expect(page).toHaveURL('/ru/cables')
    await expect(page.getByRole('heading', { level: 1, name: 'Производство кабелей в Казахстане' })).toBeVisible()
    await page.getByRole('main').getByRole('link', { name: 'Направления' }).click()
    await page.locator('#sectors').getByRole('link', { name: /Климат/ }).click()
    await expect(page).toHaveURL('/ru/cooling')
  }
})

test('opens company news from the homepage and redirects the old projects URL', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/ru')
  const news = page.getByRole('region', { name: 'Новости компании' })
  await news.scrollIntoViewIfNeeded()
  await expect(news.getByRole('article')).toHaveCount(6)
  await expect.poll(() => news.locator('img').evaluateAll(
    images => images.every(image => (image as HTMLImageElement).naturalWidth > 0),
  )).toBe(true)
  await news.getByRole('link', { name: /соглашение о сотрудничестве/ }).click()
  await expect(page).toHaveURL('/ru/news/tongsheng')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Tongsheng')
  const header = page.getByRole('banner')
  await header.getByRole('button', { name: /Язык сайта/ }).click()
  await header.getByRole('link', { name: 'English', exact: true }).click()
  await expect(page).toHaveURL('/en/news/tongsheng')
  await page.goto('/ru/projects')
  await expect(page).toHaveURL('/ru/news')
  await page.getByRole('link', { name: /Встреча с LONGi в Казахстане/ }).click()
  await expect(page).toHaveURL('/ru/news/longi')
  await page.goto('/ru/news')
  await page.getByRole('link', { name: /Стратегическое партнёрство/ }).click()
  await expect(page).toHaveURL('/ru/news/partnership')
  await expect(page.locator('blockquote p')).toHaveCount(7)
  await expect(page.getByRole('complementary').getByRole('heading', { name: 'Ли Денис Валерьевич' })).toBeVisible()
  await page.goto('/ru/news')
  await page.getByRole('link', { name: /Леденёва Екатерина/ }).click()
  await expect(page).toHaveURL('/ru/news/ekaterina')
  await expect(page.getByRole('article').getByText(/HSK 4 \(2013 год\)/)).toBeVisible()
  await expect(page.locator('blockquote')).toContainText('Я выступаю за продвижение передовых технологий')
  await expect(page.getByRole('complementary').locator('img')).toHaveAttribute('src', '/content/news/ekaterina/portrait.jpg')
  await page.goto('/ru/news')
  await page.getByRole('link', { name: /В Астане состоялась встреча/ }).click()
  await expect(page).toHaveURL('/ru/news/astana-procurement')
  await expect(page.getByRole('heading', { level: 1, name: /В Астане состоялась встреча/ })).toBeVisible()
  await expect(page.getByText(/обладающим десятилетним опытом работы/)).toBeVisible()
  await expect(page.getByRole('img', { name: 'Деловая встреча в Астане' })).toHaveAttribute('src', '/content/news/astana-procurement/meeting.jpg')
  await page.goto('/ru/news')
  await page.getByRole('link', { name: /ТОО «РЕАЛ-1»: развитие сотрудничества/ }).click()
  await expect(page).toHaveURL('/ru/news/real-1')
  await expect(page.getByText(/Алмата Шаменова с генеральным директором/)).toBeVisible()
  await expect(page.getByText('ЖК «Акбет» — 11 500 м², 107 квартир. Введён в эксплуатацию в 2023 году.')).toBeVisible()
  await expect(page.getByRole('img', { name: 'Алмат Шаменов и Арман Мубарак' })).toHaveAttribute('src', '/content/news/real-1/meeting.jpg')
  await expect(page.getByRole('complementary').getByRole('heading', { name: 'ТОО «РЕАЛ-1»' })).toBeVisible()
})

test('shows strategic partners with licences, gallery and the responsibility note', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/ru')
  const block = page.getByRole('region', { name: 'Стратегические партнёры' })
  await expect(block.getByRole('listitem')).toHaveCount(5)
  await block.getByRole('link', { name: /ТОО «Коктау Доссор»/ }).click()
  await expect(page).toHaveURL('/ru/partners#koktau')
  await expect(page.getByRole('heading', { level: 1, name: 'Стратегические партнёры' })).toBeVisible()

  const monolit = page.getByRole('region', { name: 'ТОО «Монолит»' })
  await expect(monolit.getByText('№ 14009586')).toBeVisible()
  await expect(monolit.getByText('30.06.2014')).toBeVisible()
  await expect(page.getByRole('region', { name: 'ТОО «Коктау Доссор»' }).getByText('№ 17002396')).toBeVisible()
  await expect(page.getByText(/Строительные работы осуществляются профильными партнёрами/)).toBeVisible()
  const longi = page.getByRole('region', { name: 'LONGi Green Energy' })
  await expect(longi.getByRole('img', { name: 'Логотип LONGi Green Energy' })).toBeVisible()
  await expect(longi.getByRole('link', { name: /Встреча с LONGi в Казахстане/ })).toHaveAttribute('href', '/ru/news/longi')

  await monolit.getByRole('button', { name: /Школа № 55/ }).click()
  const dialog = page.getByRole('dialog', { name: 'Школа № 55, Астана. 2006 год' })
  await expect(dialog.getByRole('img')).toHaveAttribute('src', '/content/partners/monolit/school-55.jpg')
  await expect(dialog.getByText('11 из 18')).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('dialog', { name: /Детский оздоровительный лагерь/ }).getByText('12 из 18')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toBeHidden()

  await page.getByRole('banner').getByRole('link', { name: 'Партнёры' }).click()
  await page.getByRole('banner').getByRole('button', { name: /Язык сайта/ }).click()
  await page.getByRole('banner').getByRole('link', { name: '简体中文', exact: true }).click()
  await expect(page).toHaveURL('/zh/partners')
  await expect(page.getByRole('heading', { level: 1, name: '战略合作伙伴' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'MONOLIT 有限责任公司' })).toBeVisible()
  await expect(page.getByRole('heading', { name: '隆基绿能' })).toBeVisible()
  await expect(page.getByRole('img', { name: /SG-Frutis/ }).last()).toHaveAttribute('src', '/content/partners/sg-frutis/poster-zh.jpg')
})

test('opens and validates the visit application without leaving the page', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/ru')
  await page.getByRole('link', { name: 'Подробнее о визите' }).click()
  const visits = page.locator('#visits')
  await expect(visits.getByRole('heading', { name: 'Посетите предприятия Китая' })).toBeInViewport()
  await expect(visits.locator('ol').first().getByRole('listitem')).toHaveCount(6)
  await expect(visits.getByText(/Все согласованные расходы/)).toBeVisible()
  await visits.getByRole('button', { name: 'Подать заявку' }).click()
  const form = page.getByRole('dialog', { name: 'Заявка на программу' })
  expect(await form.locator('input').evaluateAll(inputs => inputs.map(input => input.getAttribute('name'))))
    .toEqual(['name', 'phone', 'organization', 'role'])
  const company = form.getByLabel('Компания или госучреждение')
  const name = form.getByLabel('Имя')
  const button = form.getByRole('button', { name: 'Оставить заявку' })
  await button.click()
  await expect(name).toBeFocused()
  await expect(company).toHaveAttribute('aria-invalid', 'true')
  await company.fill('Инженерная компания')
  await name.fill('Иван')
  const role = form.getByLabel('Должность (необязательно)')
  await expect(role).not.toHaveAttribute('required')
  const phone = form.getByLabel('Номер телефона')
  await phone.fill('123')
  await button.click()
  await expect(phone).toBeFocused()
  await expect(phone).toHaveAttribute('aria-invalid', 'true')
  await expect(form.getByText('Введите номер телефона полностью')).toBeVisible()
  await phone.fill('+7 701 123 45 67')
  const originalUrl = page.url()
  const outgoing: string[] = []
  page.on('request', request => {
    if (request.isNavigationRequest() || request.method() === 'POST') outgoing.push(request.url())
  })
  await button.click()
  await expect(page).toHaveURL(originalUrl)
  await expect(form).toBeVisible()
  await expect(phone).toHaveValue('+7 (701) 123 45 67')
  await expect(phone).not.toHaveAttribute('aria-invalid', 'true')
  await expect(role).not.toHaveAttribute('aria-invalid', 'true')
  expect(outgoing).toEqual([])
})

test('shows pipeline technologies and validates the assessment request on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/ru/pipelines')
  await expect(page.getByRole('heading', { name: 'Какие технологии применяем' })).toBeVisible()
  await expect(page.getByRole('region', { name: 'Четыре этапа восстановления' }).getByRole('listitem')).toHaveCount(4)
  await expect(page.getByRole('link', { name: 'Читать новость' })).toHaveAttribute('href', '/ru/news/tongsheng')
  await page.getByRole('link', { name: 'Запросить оценку' }).click()
  const section = page.locator('#assessment')
  await expect(section.getByRole('heading', { name: 'Запросите предварительную оценку' })).toBeInViewport()
  const form = section.locator('form')
  expect(await form.locator('input, textarea').evaluateAll(fields => fields.map(field => field.getAttribute('name'))))
    .toEqual(['name', 'phone', 'organization', 'purpose', 'diameter', 'length', 'comment'])
  const name = form.getByLabel('Имя')
  const phone = form.getByLabel('Номер телефона')
  const company = form.getByLabel('Компания или госучреждение')
  const button = form.getByRole('button', { name: 'Запросить оценку' })
  await button.click()
  await expect(name).toBeFocused()
  await expect(phone).toHaveAttribute('aria-invalid', 'true')
  await expect(company).toHaveAttribute('aria-invalid', 'true')
  await name.fill('Иван')
  await phone.fill('+7 701 123 45 67')
  await button.click()
  await expect(company).toBeFocused()
  await company.fill('Водоканал')
  await expect(form.locator('input[name=diameter]')).toHaveValue('unknown')
  const purpose = form.getByRole('combobox', { name: 'Назначение трубопровода' })
  await purpose.click()
  await expect(purpose).toHaveAttribute('aria-expanded', 'true')
  await page.getByRole('option', { name: 'Водоотведение (канализация)' }).click()
  await expect(purpose).toHaveText('Водоотведение (канализация)')
  await expect(form.locator('input[name=purpose]')).toHaveValue('sewer')
  const diameter = form.getByRole('combobox', { name: 'Диаметр трубы' })
  await diameter.focus()
  await diameter.press('ArrowDown')
  const diameterList = page.getByRole('listbox', { name: 'Диаметр трубы' })
  await expect(diameterList).toBeVisible()
  await diameter.press('End')
  await diameter.press('ArrowUp')
  // Scrolling the list under a stationary pointer can dispatch pointerover without pointermove.
  await diameterList.getByRole('option', { name: 'Не знаю — нужна консультация' })
    .dispatchEvent('pointerover', { pointerType: 'mouse' })
  await diameter.press('Enter')
  await expect(diameter).toHaveText('DN500–DN1000')
  await expect(diameter).toBeFocused()
  await expect(form.locator('input[name=diameter]')).toHaveValue('dn500')
  const length = form.getByLabel('Протяжённость участка, м (необязательно)')
  await length.fill('4 000 м')
  await expect(length).toHaveValue('4000')
  const outgoing: string[] = []
  page.on('request', request => {
    if (request.isNavigationRequest() || request.method() === 'POST') outgoing.push(request.url())
  })
  await button.click()
  await expect(page).toHaveURL('/ru/pipelines#assessment')
  await expect(company).not.toHaveAttribute('aria-invalid', 'true')
  await expect(form.getByText(/не является коммерческим предложением/)).toBeVisible()
  expect(outgoing).toEqual([])
})

test('calculates both pipeline projects on mobile and synchronizes controls', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/ru/pipelines#estimate')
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
  await expect(dialog.getByText('Укажите имя и номер телефона. Мы перезвоним, чтобы обсудить вашу задачу и ответить на вопросы.')).toBeVisible()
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
  await form.getByRole('button', { name: 'Оставить заявку' }).click()
  await expect(form.getByText('Заполните это поле')).toHaveCount(2)
  await form.getByLabel('Имя').fill('Мирас')
  await form.getByLabel('Телефон').pressSequentially('7001234567')
  await form.getByRole('button', { name: 'Оставить заявку' }).click()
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

for (const width of [390, 834, 1440]) {
  test(`keeps all four locales within a ${width}px viewport`, async ({ page }) => {
    // four locales × every page: 40 navigations, more than the default 30s on a dev server
    test.setTimeout(90_000)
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
    const observer = new MutationObserver(() => {
      if (element.getAttribute('data-closing') !== 'true') return
      const animation = getComputedStyle(element).animationName
      observer.disconnect()
      clearTimeout(timeout)
      resolve(element.hasAttribute('open') && Boolean(element.querySelector('h2')) && animation.includes('modal-out'))
    })
    const timeout = setTimeout(() => {
      observer.disconnect()
      resolve(false)
    }, 1000)
    observer.observe(element, { attributes: true, attributeFilter: ['data-closing'] })
    element.querySelector('button')?.click()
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
