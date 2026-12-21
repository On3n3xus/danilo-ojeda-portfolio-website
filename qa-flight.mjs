import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
import { chromium } from 'playwright'

const base = process.env.QA_URL || 'http://127.0.0.1:5178'
const output = '.firecrawl/qa-brokerage'
await mkdir(output, { recursive: true })

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' })
const errors = []
page.on('pageerror', error => errors.push(error.message))
page.on('console', message => {
  if (message.type() === 'error') errors.push(message.text())
})
page.on('response', response => {
  if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`)
})

async function checkWidth(target = page) {
  const scrollWidth = await target.evaluate(() => document.documentElement.scrollWidth)
  assert.ok(scrollWidth <= target.viewportSize().width, 'Horizontal overflow at ' + target.viewportSize().width + 'px')
}

async function checkTouchTarget(link) {
  const bounds = await link.boundingBox()
  assert.ok(bounds && bounds.width >= 44 && bounds.height >= 44,
    `Expected a 44px tap target for ${await link.innerText()}`)
}

async function checkCurrentDeals(compact) {
  const deals = page.getByRole('region', { name: 'Current WYN deals' })
  const offerings = [
    {
      name: 'Nail supply distributor',
      url: 'https://sales.wyngroup.com/eli-nail-supply-distributor-minnesota-acquisition',
      terms: [/\$800(?:,000|k)/i, /inventory/i, /Eli Renn/i],
    },
    {
      name: 'Gyu-Kaku Japanese BBQ',
      url: 'https://sales.wyngroup.com/eli-gyu-kaku-minnesota-acquisition',
      terms: [/3025 Lyndale Ave S/i, /seller approval/i, /combined pricing/i, /Eli Renn/i],
    },
    {
      name: '2524 Nicollet Avenue',
      url: 'https://sales.wyngroup.com/2524-nicollet-avenue',
      terms: [/\$(?:1,550,000|1\.55\s*(?:m|million))/i, /Jay Mawas/i],
    },
  ]
  for (const { name, url, terms } of offerings) {
    const heading = page.getByRole('heading', { name, exact: true })
    const article = deals.getByRole('article').filter({ has: heading })
    const copy = await article.innerText()
    for (const term of terms) assert.match(copy, term)
    const link = article.getByRole('link', { name: /^View WYN offering/ })
    assert.equal(await link.getAttribute('href'), url)
    if (compact) await checkTouchTarget(link)
    if (name === 'Gyu-Kaku Japanese BBQ') {
      const facts = article.locator('.property-facts > div')
      assert.deepEqual(await facts.evaluateAll(rows => rows.map(row => [row.querySelector('dt').textContent, row.querySelector('dd').textContent])), [
        ['Business', '$350,000'], ['Real estate', '$2,250,000'], ['Approx. building area', '6,800 SF'],
      ])
      const memo = article.getByRole('link', { name: 'View offering memo (PDF)' })
      const financials = article.getByRole('link', { name: 'Request financials (NDA)' })
      assert.equal(await memo.getAttribute('href'), 'https://gyu-kaku-om-and-deal-room.lovable.app/downloads/gyu-kaku-offering-memorandum.pdf')
      assert.equal(await financials.getAttribute('href'), 'https://gyu-kaku-om-and-deal-room.lovable.app/nda')
      if (compact) {
        await checkTouchTarget(memo)
        await checkTouchTarget(financials)
      }
    }
    if (name === '2524 Nicollet Avenue') {
      assert.equal(await article.getByRole('link', { name: 'Take the 3D tour' }).getAttribute('href'), 'https://my.matterport.com/show/?m=FZdm9EFr8Rj')
      assert.match(await article.getByRole('link', { name: 'View brochure (PDF)' }).getAttribute('href'), /^https:\/\/drive\.google\.com\/file\//)
      assert.match(copy, /\$205\.03/)
    }
  }
}

async function checkListingFilters() {
  const preview = page.locator('.deal-preview')
  await preview.getByRole('button', { name: 'Reference plan' }).click()
  assert.equal(await preview.locator('img').getAttribute('src'), '/images/rush-creek/005.webp')
  await preview.getByRole('button', { name: 'Reference plan' }).press('ArrowRight')
  assert.equal(await preview.locator('img').getAttribute('src'), '/images/rush-creek/014.webp')
  const filters = page.locator('.deals-filters')
  const cards = page.locator('#available-properties .deal-card')
  assert.equal(await cards.count(), 21)
  await filters.locator('[name="transaction"]').selectOption('lease')
  assert.equal(await cards.count(), 12)
  await filters.locator('[name="location"]').selectOption('Maple Grove, MN')
  assert.equal(await cards.count(), 1)
  await filters.locator('[name="minSize"]').fill('15001')
  assert.equal(await cards.count(), 0)
  await filters.getByRole('button', { name: 'Clear filters' }).click()
  await filters.locator('[name="maxPrice"]').fill('349999')
  assert.equal(await cards.count(), 1)
  assert.match(await cards.innerText(), /1146 Payne Ave/)
  await filters.getByRole('button', { name: 'Clear filters' }).click()
  assert.equal(await cards.count(), 21)
}

async function checkPropertyGallery() {
  for (const [lang, width] of [['', 1440], ['/es', 320]]) {
    await page.setViewportSize({ width, height: 900 })
    await page.emulateMedia({ reducedMotion: width === 320 ? 'reduce' : 'no-preference' })
    await page.goto(base + lang + '/#featured-deals')
    await page.locator('.featured-property .text-link').click()
    await page.waitForURL(base + lang + '/opportunities#2524-nicollet')
    const gallery = page.locator('article[id="2524-nicollet"] .property-gallery')
    const status = gallery.locator(':scope > .gallery-controls b')
    const next = gallery.getByRole('button', { name: lang ? 'Foto siguiente' : 'Next photo' })
    const enlarge = gallery.getByRole('button', { name: lang ? 'Ampliar foto' : 'Enlarge photo' })
    await checkTouchTarget(next)
    await checkTouchTarget(enlarge)
    assert.equal(await status.innerText(), '1 / 7')
    await next.click()
    await status.filter({ hasText: '2 / 7' }).waitFor()
    await enlarge.click()
    const dialog = page.getByRole('dialog')
    await dialog.waitFor()
    assert.match(await dialog.locator('img').getAttribute('src'), /dining\.webp$/)
    await page.keyboard.press('ArrowRight')
    await dialog.locator('img[src$="bar-counter.webp"]').waitFor()
    await page.keyboard.press('ArrowLeft')
    await dialog.locator('img[src$="dining.webp"]').waitFor()
    await page.keyboard.press('Escape')
    await dialog.waitFor({ state: 'hidden' })
    assert.ok(await enlarge.evaluate(element => element === document.activeElement))
    await page.keyboard.press('ArrowLeft')
    await status.filter({ hasText: '1 / 7' }).waitFor()
    await gallery.getByRole('button', { name: lang ? 'Foto anterior' : 'Previous photo' }).click()
    await status.filter({ hasText: '7 / 7' }).waitFor()
    const restaurant = page.locator('#gyu-kaku .property-gallery')
    const counter = restaurant.locator(':scope > .gallery-controls b')
    assert.equal(await counter.innerText(), '1 / 9')
    await restaurant.locator('.gallery-expand').click()
    const viewer = restaurant.getByRole('dialog')
    for (const file of ['exterior-night', 'mural', 'dining', 'booths', 'bar', 'lounge', 'dining-long', 'dining-3', 'exterior-day']) {
      const photo = viewer.locator('img[src="/images/gyu-kaku/' + file + '.webp"]')
      await photo.evaluate(el => el.decode())
      await page.keyboard.press('ArrowRight')
    }
    await viewer.locator('img[src$="exterior-night.webp"]').waitFor()
    await page.keyboard.press('Escape')
    await restaurant.getByRole('button', { name: lang ? 'Foto anterior' : 'Previous photo' }).click()
    await counter.filter({ hasText: '9 / 9' }).waitFor()
    assert.equal(await status.innerText(), '7 / 7', 'The galleries should navigate independently')
    await checkWidth()
  }
}

async function checkPrimaryNavigation(width) {
  const nav = page.getByRole('navigation', { name: 'Primary navigation' })
  const toggle = nav.getByRole('button', { name: 'Menu', exact: true })
  const compact = width <= 1024
  const contact = nav.getByRole('link', { name: 'Contact', exact: true })
  const sectionLinks = [
    ['Property studies', '#work'], ['About', '#record'],
  ]
  assert.ok(await contact.isVisible())
  assert.equal(await toggle.isVisible(), compact)
  await checkTouchTarget(contact)
  if (!compact) {
    const panel = nav.locator('#primary-sections')
    const studies = panel.getByRole('link', { name: 'Property studies' })
    await studies.hover()
    await panel.waitFor({ state: 'visible' })
    assert.equal(await panel.getAttribute('data-tracking'), 'true')
    await studies.press('Tab')
    const about = panel.getByRole('link', { name: 'About', exact: true })
    assert.ok(await about.evaluate(link => {
      const style = link.parentElement.style
      return document.activeElement === link &&
        parseInt(style.getPropertyValue('--link-left')) === link.offsetLeft &&
        parseInt(style.getPropertyValue('--link-width')) === link.offsetWidth
    }), 'Navigation highlight should follow keyboard focus')
  }
  if (compact) {
    await checkTouchTarget(toggle)
    assert.equal(await toggle.getAttribute('aria-expanded'), 'false')
    for (const [label] of sectionLinks) {
      assert.equal(await nav.getByRole('link', { name: label, exact: true }).isVisible(), false)
    }
    await toggle.focus()
    await page.keyboard.press('Enter')
    assert.equal(await toggle.getAttribute('aria-expanded'), 'true')
    await page.keyboard.press('Tab')
    assert.equal(await page.locator(':focus').textContent(), 'Deals & searches')
    await page.keyboard.press('Escape')
    assert.equal(await toggle.getAttribute('aria-expanded'), 'false')
    assert.ok(await toggle.evaluate(button => button === document.activeElement))
  }

  if (compact) await toggle.click()
  const deals = nav.getByRole('link', { name: 'Deals & searches' })
  if (compact) await checkTouchTarget(deals)
  await deals.click()
  await page.waitForURL(`${base}/opportunities`)
  await page.getByRole('heading', { level: 1, name: 'Deals & client searches' }).waitFor()
  await checkWidth()
  await checkCurrentDeals(compact)
  await checkListingFilters()
  for (const [label, name, subject, prompt] of [
    ['Current WYN deals', /^Ask about availability$/, /availability/i, /offering|property/i],
    ['Buyer searches', /^Send a property for sale/, /buyer/i, /price/i],
    ['Tenant searches', /^Send a space for lease/, /tenant/i, /rent/i],
  ]) {
    const region = page.getByRole('region', { name: label })
    const links = await region.getByRole('link', { name }).all()
    assert.ok(links.length > 0, label + ' needs an inquiry link')
    for (const link of links) {
      const url = new URL(await link.getAttribute('href'))
      assert.equal(url.protocol, 'mailto:')
      assert.equal(url.pathname, 'danilo@wyngroup.com')
      assert.match(url.searchParams.get('subject') ?? '', subject)
      assert.match(url.searchParams.get('body') ?? '', prompt)
      if (compact) await checkTouchTarget(link)
    }
  }
  if (compact) await toggle.click()
  assert.equal(await deals.getAttribute('aria-current'), 'page')
  const aiLink = nav.getByRole('link', { name: 'AI work', exact: true })
  assert.equal(await aiLink.getAttribute('href'), '/ai-work')
  if (compact) await checkTouchTarget(aiLink)
  await aiLink.click()
  await page.waitForURL(`${base}/ai-work`)
  await page.getByRole('heading', { name: /AI work/i, level: 1 }).waitFor()
  await checkWidth()
  if (compact) await toggle.click()
  assert.equal(await aiLink.getAttribute('aria-current'), 'page')
  assert.equal(await deals.getAttribute('href'), '/opportunities')
  await nav.getByRole('link', { name: 'Property studies', exact: true }).click()
  await page.waitForURL(`${base}/#work`)
  await page.locator('#studies-title').waitFor()
  assert.equal(await page.locator('#opportunities-title').count(), 0)
  assert.equal(await page.getByRole('heading', { name: 'WYN Intelligence', exact: true }).count(), 0)

  for (const [label, hash] of sectionLinks) {
    if (compact) await toggle.click()
    const link = nav.getByRole('link', { name: label, exact: true })
    assert.ok(await link.isVisible())
    assert.ok(await contact.isVisible())
    assert.equal(await link.getAttribute('href'), hash)
    if (compact) {
      await checkTouchTarget(link)
      await checkWidth()
    }
    if (width === 390 && hash === '#work') {
      await page.screenshot({ path: `${output}/mobile-menu-390.png` })
    }
    await link.click()
    assert.equal(new URL(page.url()).hash, hash)
    if (compact) {
      assert.equal(await toggle.getAttribute('aria-expanded'), 'false')
      const masthead = await page.getByRole('banner').boundingBox()
      const destination = await page.locator(hash).boundingBox()
      assert.ok(masthead && Math.abs(masthead.y) < 1, 'Mobile masthead scrolled out of view')
      assert.ok(destination && destination.y >= masthead.y + masthead.height - 1, 'Header covers the target section')
      assert.ok(await page.locator(hash).evaluate(section => document.activeElement === section))
    }
  }
  await contact.click()
  assert.equal(new URL(page.url()).hash, '#contact')
}

async function checkContactOptions(width) {
  const section = page.locator('#contact')
  const email = section.getByRole('link', { name: /danilo@wyngroup\.com/i })
  assert.equal(new URL(await email.getAttribute('href')).pathname, 'danilo@wyngroup.com')
  const phone = section.getByRole('link', { name: '651-408-5082' })
  assert.equal(await phone.getAttribute('href'), 'tel:+16514085082')
  if (width <= 800) {
    await checkTouchTarget(email)
    await checkTouchTarget(phone)
  }
  const form = section.locator('.inquiry-form')
  await form.waitFor()
  const bar = page.locator('.mobile-contact-bar')
  assert.equal(await bar.isVisible(), width <= 650)
  if (width <= 650) {
    assert.equal(await bar.locator('a').count(), 3)
    for (const link of await bar.locator('a').all()) await checkTouchTarget(link)
    assert.equal(await bar.locator('a').last().getAttribute('href'), '/#contact')
  }
  const choice = form.locator('[name="intent"]')
  assert.equal(await choice.count(), 4)
  for (const role of ['buyer', 'seller', 'landlord', 'tenant']) {
    await form.locator('label').filter({ has: page.locator('[value="' + role + '"]') }).click()
    assert.equal(await form.locator('[name="intent"]:checked').inputValue(), role)
    await form.locator('[name="location"]:enabled').fill('Saint Paul')
    await form.locator('[name="use"]:enabled').fill(role + ' & café')
  }
  await form.locator('[name="name"]').fill('Preview')
  await form.locator('[name="email"]').fill('test@example.com')
  await form.locator('[type="submit"]').click()
  const review = section.locator('.inquiry-review')
  const draft = new URL(await review.locator('a').getAttribute('href'))
  assert.equal(draft.protocol, 'mailto:')
  assert.equal(draft.pathname, 'danilo@wyngroup.com')
  assert.match(draft.searchParams.get('body'), /tenant & café/)
  assert.doesNotMatch(draft.searchParams.get('body'), /landlord & café/)
  await review.getByRole('button', { name: 'Edit details' }).click()
  assert.equal(await form.locator('[name="location"]:enabled').inputValue(), 'Saint Paul')
  await checkWidth()
  if (width === 390) await section.screenshot({ path: `${output}/contact-options-390.png` })
}

async function checkImages() {
  for (const img of await page.locator('img:visible').all()) {
    if (await img.getAttribute('loading') === 'lazy') await img.scrollIntoViewIfNeeded()
    await img.evaluate(element => element.decode())
  }
}

async function checkSocialProfiles(profile) {
  const profiles = new Map([
    ['LinkedIn', 'https://www.linkedin.com/in/daniloojeda/'],
    ['Facebook', 'https://www.facebook.com/dloojeda'],
    ['Instagram', 'https://www.instagram.com/daniloojeda_/'],
    ['TikTok', 'https://www.tiktok.com/@on3n3xus'],
  ])
  const navigation = page.getByRole('navigation', { name: 'Social profiles' })
  for (const [name, url] of profiles) {
    const link = navigation.getByRole('link', { name, exact: true })
    assert.ok(await link.isVisible(), `${name} link should be visible`)
    assert.equal(await link.getAttribute('href'), url)
  }
  const visibleUrls = await navigation.getByRole('link').evaluateAll(links => links.map(link => link.href))
  assert.deepEqual([...visibleUrls].sort(), [...profile.sameAs].sort(), 'Visible and structured profile URLs differ')
}

async function checkAsiaVillage() {
  const study = page.locator('#asia-village')
  assert.equal(await study.getByRole('heading', { level: 3 }).textContent(), 'Asia Village')
  assert.match(await study.locator('.study-meta').innerText(), /Blaine/i)
  assert.match(await study.locator('.study-notes').innerText(), /Northtown Mall/)
  const sources = await study.locator('.study-notes a').evaluateAll(links => links.map(link => link.href))
  assert.ok(sources.includes('https://www.blainemn.gov/3993/Asia-Village'))
  assert.ok(sources.includes('https://www.asiavillagemn.com/'))
  const image = study.locator('.study-image img')
  await image.evaluate(element => element.decode())
  assert.match(await image.getAttribute('alt'), /Northtown/i)
  assert.match(await study.locator('figcaption').innerText(), /Before opening.*April 2025/)
  assert.equal(await study.getByRole('link', { name: 'Direct link to this study' }).getAttribute('href'), '#asia-village')
  await study.screenshot({ path: `${output}/asia-village-desktop.png` })
}

async function checkAIWork() {
  await page.getByRole('link', { name: /explore my ai work/i }).click()
  await page.waitForURL(`${base}/ai-work`)
  const section = page.getByRole('main')
  await section.getByRole('heading', { name: /AI work/i, level: 1 }).waitFor()
  for (const name of ['WYN Intelligence', 'Neurospark Marketing', 'MicroCommit']) {
    assert.ok(await section.getByRole('heading', { name, exact: true }).isVisible())
  }
  for (const [name, url] of [
    ['Miguel Closes', 'https://www.miguelcloses.com/'],
    ['Cortez Landscaping', 'https://www.cortezlandscapingmn.com/'],
  ]) {
    const project = section.getByRole('article').filter({ has: page.getByRole('heading', { name, exact: true }) })
    const link = project.getByRole('link', { name: 'Visit ' + name, exact: true })
    assert.ok(await link.isVisible())
    assert.equal(await link.getAttribute('href'), url)
  }
  const activeProject = section.locator('.ai-strip button[aria-pressed="true"]')
  assert.equal(await activeProject.getAttribute('aria-controls'), 'wyn-intelligence')
  await section.getByRole('button', { name: 'Next project' }).click()
  await section.locator('[aria-controls="microcommit"][aria-pressed="true"]').waitFor()
  await section.getByRole('button', { name: 'Previous project' }).click()
  await section.locator('[aria-controls="wyn-intelligence"][aria-pressed="true"]').waitFor()
  const videos = await section.locator('video').all()
  assert.equal(videos.length, 2)
  for (const video of videos) {
    const info = await video.evaluate(element => ({
      paused: element.paused, autoplay: element.autoplay, controls: element.controls,
      poster: element.poster, source: element.querySelector('source')?.src,
      captions: element.querySelector('track[kind="captions"][srclang="en"]')?.src,
    }))
    assert.ok(info.paused && !info.autoplay && info.controls, 'Walkthroughs should play on request')
    for (const url of [info.poster, info.source, info.captions]) {
      assert.equal(new URL(url).origin, new URL(base).origin)
      assert.ok((await page.request.head(url)).ok(), `Unavailable walkthrough asset: ${url}`)
    }
    const track = await page.request.get(info.captions)
    assert.match(await track.text(), /^WEBVTT\b/)
    await video.evaluate(element => element.play())
    await page.waitForFunction(label => Array.from(document.querySelectorAll('main video'))
      .some(element => element.getAttribute('aria-label') === label && element.currentTime > 0.1),
    await video.getAttribute('aria-label'), { timeout: 5000 })
    await video.evaluate(element => element.pause())
  }
}

async function scrollCover(position) {
  await page.locator('.city-story').evaluate(async (story, progress) => {
    scrollTo({ top: story.offsetHeight * progress, behavior: 'instant' })
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  }, position)
  const cover = await page.locator('.city-story').boundingBox()
  assert.ok(Math.abs(cover.y + cover.height * position) <= 1, 'Cover should scroll with the page')
}

async function checkCameraFrame(position, min, max) {
  await scrollCover(position)
  const city = page.locator('.city-story')
  // A seek can finish several frames after the scroll handler has run.
  await page.waitForFunction(([low, high]) => {
    const video = document.querySelector('.city-story video.downtown-camera')
    if (!video || video.readyState < 2 || video.seeking || !Number.isFinite(video.duration)) return false
    const progress = video.currentTime / video.duration
    return progress >= low && progress <= high && Number(getComputedStyle(video).opacity) > .95
  }, [min, max], { timeout: 10000 })
  const video = city.locator('video.downtown-camera')
  assert.ok(await video.isVisible(), 'The downtown camera should be visible in the skyline cover')
  return video.evaluate(async el => {
    if (!el.muted || !el.playsInline || !el.paused) throw new Error('The camera should be silent, inline and scroll-controlled')
    const time = el.currentTime
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    if (el.seeking || Math.abs(el.currentTime - time) > .05) throw new Error('Camera advanced without scrolling')
    return time / el.duration
  })
}

async function checkRotatedPhone(touch) {
  const menu = touch.getByRole('button', { name: 'Menu', exact: true })
  const nav = touch.getByRole('navigation', { name: 'Primary navigation' })
  await touch.goto(base)
  await touch.evaluate(() => document.fonts.ready)
  await menu.tap()
  assert.equal(await menu.getAttribute('aria-expanded'), 'true')
  // Tapping over a link behind the open menu should only dismiss the dropdown.
  const behind = await touch.locator('.city-story a[href="#work"]').boundingBox()
  const panel = await nav.locator('#primary-sections').boundingBox()
  assert.ok(behind && panel && behind.y + behind.height / 2 > panel.y + panel.height)
  await touch.touchscreen.tap(behind.x + behind.width / 2, behind.y + behind.height / 2)
  assert.equal(await menu.getAttribute('aria-expanded'), 'false')
  assert.equal(new URL(touch.url()).hash, '')
  await menu.tap()
  await touch.setViewportSize({ width: 844, height: 390 })
  assert.ok(await menu.isVisible(), 'Landscape phones should retain the compact navigation')
  if (await menu.getAttribute('aria-expanded') === 'false') await menu.tap()
  for (const label of ['Deals & searches', 'Property studies', 'About', 'AI work', 'Español', 'Contact']) {
    const link = nav.getByRole('link', { name: label, exact: true })
    await checkTouchTarget(link)
    const rect = await link.boundingBox()
    assert.ok(rect.y >= 0 && rect.y + rect.height <= 390, label + ' should be reachable in landscape')
  }
  await checkWidth(touch)
  await touch.screenshot({ path: `${output}/landscape-menu-844.png` })
  await nav.getByRole('link', { name: 'AI work', exact: true }).tap()
  await touch.waitForURL(`${base}/ai-work`)
  assert.equal(await menu.getAttribute('aria-expanded'), 'false')
  await nav.getByRole('link', { name: 'Contact', exact: true }).tap()
  await touch.waitForURL(`${base}/#contact`)
}

async function checkTabletAbout(touch) {
  for (const width of [820, 900]) {
    await touch.setViewportSize({ width, height: 760 })
    await touch.goto(`${base}/#record`)
    await touch.evaluate(() => document.fonts.ready)
    const about = touch.locator('#record')
    const photo = about.locator('figure')
    await photo.locator('img').evaluate(image => image.decode())
    const imageBox = await photo.boundingBox()
    const textBox = await about.locator('.about-copy').boundingBox()
    const separated = imageBox.x + imageBox.width <= textBox.x + 1 ||
      textBox.x + textBox.width <= imageBox.x + 1 ||
      imageBox.y + imageBox.height <= textBox.y + 1 ||
      textBox.y + textBox.height <= imageBox.y + 1
    assert.ok(separated, `About image overlaps the copy at ${width}px`)
    await checkWidth(touch)
  }
}

async function checkStoryMotion() {
  const hero = page.locator('.city-story')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto(base)
  await hero.locator('img').evaluateAll(images => Promise.all(images.map(image => image.decode())))
  await page.evaluate(() => document.fonts.ready)
  assert.ok(await hero.locator('.story-photo').isVisible())
  assert.equal(await hero.getByRole('link', { name: 'View listings' }).getAttribute('href'), '/opportunities')
  assert.equal(await hero.getByRole('link', { name: 'Discuss my property' }).getAttribute('href'), '#owner-contact')
  assert.equal(await hero.getByRole('link', { name: 'Explore property studies' }).getAttribute('href'), '#work')
  const street = await checkCameraFrame(.34, .08, .4)
  const tilt = await checkCameraFrame(.72, .85, 1)
  assert.ok(tilt > street, 'Scrolling forward should advance the camera up the tower')
  const reverse = await checkCameraFrame(.34, .08, .4)
  assert.ok(Math.abs(reverse - street) < .05, 'Scrolling back should return to the same street view')
  await scrollCover(0)
  assert.ok(await hero.locator('.story-photo').isVisible())
  const feature = hero.locator('.skyline-feature a')
  const next = hero.getByRole('button', { name: 'Next featured property' })
  assert.equal(await feature.getAttribute('href'), '/opportunities#village-at-rush-creek')
  await next.press('Enter')
  assert.equal(await feature.getAttribute('href'), '/opportunities#gyu-kaku')
  await next.press('Space')
  assert.equal(await feature.getAttribute('href'), '/opportunities#village-at-rush-creek')
  const bio = page.locator('#record')
  assert.ok(await bio.getByRole('img', { name: 'Danilo Ojeda' }).isVisible())
  assert.equal(await bio.getByRole('link', { name: 'Talk with me' }).getAttribute('href'), '#contact')
  await hero.getByRole('link', { name: 'Discuss my property' }).click()
  await page.locator('.inquiry-form [value="seller"]:checked').waitFor({ state: 'attached' })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(base)
  assert.ok(await hero.locator('.story-photo').isVisible())
  assert.ok(await hero.locator('video.downtown-camera').isHidden())
  assert.equal(await hero.evaluate(el => el.getAnimations({ subtree: true }).length), 0)
  assert.equal(await hero.evaluate(el => el.offsetHeight), page.viewportSize().height)
  const touch = await browser.newPage({
    viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, reducedMotion: 'no-preference',
  })
  try {
    await touch.goto(base + '/es')
    const nextFeature = touch.getByRole('button', { name: 'Siguiente propiedad destacada' })
    await checkTouchTarget(nextFeature)
    await nextFeature.tap()
    await nextFeature.tap()
    const leaseLink = touch.locator('.skyline-feature a')
    await checkTouchTarget(leaseLink)
    assert.equal(await leaseLink.getAttribute('href'), '/es/opportunities#village-at-rush-creek')
    await leaseLink.tap()
    await touch.waitForURL(base + '/es/opportunities#village-at-rush-creek')
    await touch.locator('#village-at-rush-creek .property-gallery').waitFor()
    await checkWidth(touch)
    await touch.goto(base)
    const nav = touch.getByRole('navigation', { name: 'Primary navigation' })
    const menu = nav.getByRole('button', { name: 'Menu', exact: true })
    await menu.tap()
    await nav.getByRole('link', { name: 'AI work', exact: true }).tap()
    await touch.waitForURL(`${base}/ai-work`)
    assert.equal(await menu.getAttribute('aria-expanded'), 'false')
    await nav.getByRole('link', { name: 'Contact', exact: true }).tap()
    await touch.waitForURL(`${base}/#contact`)
    await checkRotatedPhone(touch)
    await checkTabletAbout(touch)
  } finally {
    await touch.close()
  }
  await page.goto(base)
}

async function checkHeroLayout(width) {
  const city = page.locator('.city-story')
  const heading = city.getByRole('heading', { level: 1, name: /Danilo Ojeda/i })
  assert.ok(await heading.isVisible())
  assert.match(await city.locator('.story-photo').evaluate(img => img.currentSrc), /twin-cities-hero(-mobile)?\.webp$/)
  for (const link of await city.getByRole('link').all()) await checkTouchTarget(link)
  const headlineFits = await heading.evaluate(element => {
    const bounds = element.closest('.city-story').getBoundingClientRect()
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (!node.textContent.trim() || node.parentElement.closest('.sr-only')) continue
      const range = document.createRange()
      range.selectNodeContents(node)
      for (const rect of range.getClientRects()) {
        if (rect.left < bounds.left - 1 || rect.right > bounds.right + 1) return false
      }
    }
    return true
  })
  assert.ok(headlineFits, `Hero headline clipped at ${width}px`)
  assert.ok(await heading.evaluate(element => getComputedStyle(element).fontFamily.includes('Cormorant Garamond') &&
    [...document.fonts].some(face => face.family.includes('Cormorant Garamond') && face.status === 'loaded')),
  'The local display font should render the hero heading')
  await page.screenshot({ path: `${output}/story-hero-${width}.png` })
}

async function checkSiteAccess(width) {
  const link = page.locator('#asia-mall').getByRole('link', { name: 'Explore site access in 3D' })
  await checkTouchTarget(link)
  await link.focus()
  await page.keyboard.press('Enter')
  await page.waitForURL(`${base}/#asia-mall-walkthrough`)
  const walkthrough = page.getByRole('region', { name: 'Asia Mall site access' })
  const views = walkthrough.getByRole('group', { name: 'Site view', exact: true })
  const controls = walkthrough.getByRole('group', { name: '3D model controls' })
  const stage = walkthrough.locator('.walk-stage')
  const stops = walkthrough.getByRole('group', { name: 'Walking stops' })
  assert.equal(await views.getByRole('button', { name: '3D site model' }).getAttribute('aria-pressed'), 'true')

  for (const [name, zoom] of [['Technology Drive driveway', '150%'], ['Surface parking', '150%'], ['Mall entrance', '125%']]) {
    const stop = stops.getByRole('button', { name, exact: true })
    await checkTouchTarget(stop)
    await stop.click()
    assert.equal(await stop.getAttribute('aria-pressed'), 'true')
    assert.equal(await stage.getByRole('button', { name, exact: true }).getAttribute('aria-pressed'), 'true')
    assert.equal(await controls.locator('output').textContent(), zoom)
  }
  for (const [view, image] of [['Illustration', '/images/asia-mall-illustration.webp'], ['Overhead', '/images/asia-mall-study.webp']]) {
    await views.getByRole('button', { name: view, exact: true }).click()
    const flatImage = stage.locator('img')
    assert.equal(await flatImage.getAttribute('src'), image)
    await flatImage.evaluate(element => element.decode())
    assert.equal(await stage.getByRole('button', { name: 'Mall entrance' }).getAttribute('aria-pressed'), 'true')
    await stage.getByRole('button', { name: 'Surface parking' }).click()
    assert.equal(await stops.getByRole('button', { name: 'Surface parking' }).getAttribute('aria-pressed'), 'true')
    await stops.getByRole('button', { name: 'Mall entrance' }).click()
  }
  await views.getByRole('button', { name: '3D site model' }).click()
  const zoomIn = controls.getByRole('button', { name: 'Zoom in' })
  for (const expected of ['125%', '150%', '175%', '200%']) {
    await zoomIn.click()
    assert.equal(await controls.locator('output').textContent(), expected)
  }
  assert.ok(await zoomIn.isDisabled())
  const plane = stage.locator('.walk-plane')
  const pan = controls.getByRole('button', { name: 'Pan', exact: true })
  await pan.click()
  const right = controls.getByRole('button', { name: 'Move model right' })
  await right.focus()
  await page.keyboard.press('Enter')
  assert.ok(await plane.evaluate(el => parseFloat(el.style.getPropertyValue('--pan-x')) > 0))
  await controls.getByRole('button', { name: 'Reset view' }).click()
  assert.equal(await controls.locator('output').textContent(), '100%')
  assert.ok(await controls.getByRole('button', { name: 'Zoom out' }).isDisabled())
  assert.equal(await pan.getAttribute('aria-pressed'), 'false')
  assert.equal(await plane.evaluate(el => el.style.getPropertyValue('--pan-x')), '0%')
  await checkWidth()
  if (width === 1440 || width === 390) {
    await walkthrough.screenshot({ path: `${output}/asia-mall-access-${width}.png`, animations: 'disabled' })
  }
}

async function checkSpanishPages() {
  for (const width of [320, 1025, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto(base + '/#asia-mall-walkthrough')
    const menu = page.locator('.nav-toggle')
    if (await menu.isVisible()) await menu.click()
    await page.locator('header').getByRole('link', { name: 'Español' }).click()
    await page.waitForURL(base + '/es#asia-mall-walkthrough')
    assert.equal(await page.locator('html').getAttribute('lang'), 'es')
    await page.getByRole('region', { name: 'Acceso a Asia Mall' }).waitFor()
    assert.equal(await page.locator('#client-search').count(), 1)
    assert.equal(await page.locator('#tenant-contact').count(), 1)
    assert.equal(await page.getByRole('link', { name: 'Ver los requisitos' }).getAttribute('href'), '/es/opportunities#buyer-searches')
    await page.evaluate(() => document.fonts.ready)
    await checkWidth()
    const brand = await page.locator('.masthead .brand-pair').boundingBox()
    const nav = await page.locator('.masthead nav').boundingBox()
    assert.ok(brand.x + brand.width <= nav.x + 1, 'Spanish navigation overlaps the logos at ' + width)
    const order = await page.locator('main > section').evaluateAll(items => items.map(section => section.className))
    assert.ok(order.indexOf('home-opportunities') < order.indexOf('studies-section'))
    assert.ok(order.indexOf('studies-section') < order.indexOf('walkthrough'))
  }

  await page.setViewportSize({ width: 390, height: 844 })
  for (const [route, heading] of [
    ['/opportunities', /oportunidades/i], ['/ai-work', /IA/], ['/privacy', /privacidad/i], ['/terms', /uso/i],
    ['/images/credits.html', /créditos/i],
  ]) {
    const response = await page.goto(base + '/es' + route)
    assert.ok(response.ok(), 'Spanish route unavailable: ' + route)
    assert.equal(await page.locator('html').getAttribute('lang'), 'es')
    assert.match(await page.locator('h1').innerText(), heading)
    const switchLink = page.locator('a[hreflang="en"]').last()
    assert.equal(await switchLink.getAttribute('href'), route)
    await checkWidth()
  }
  await page.goto(base + '/es/opportunities#matching-property-title')
  await page.locator('.matching-property').getByLabel('Dirección de la propiedad').waitFor()
  assert.equal(await page.locator('a.language-switch').first().getAttribute('href'), '/opportunities#matching-property-title')
}

try {
  const aiResponse = await page.goto(`${base}/ai-work`)
  assert.equal(aiResponse.status(), 200)
  await page.getByRole('heading', { name: /AI work/i, level: 1 }).waitFor()
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), 'https://daniloojeda.com/ai-work')
  assert.match(await page.title(), /AI Work/i)
  await page.goto(`${base}/?from=bookmark#ai-work`)
  await page.waitForURL(`${base}/ai-work?from=bookmark`)
  await page.getByRole('heading', { name: /AI work/i, level: 1 }).waitFor()
  const response = await page.goto(`${base}/opportunities`)
  assert.equal(response.status(), 200)
  await page.getByRole('heading', { level: 1, name: 'Deals & client searches' }).waitFor()
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), 'https://daniloojeda.com/opportunities')
  await page.goto(`${base}/?from=bookmark#opportunities`)
  await page.waitForURL(`${base}/opportunities?from=bookmark`)
  await page.getByRole('heading', { level: 1, name: 'Deals & client searches' }).waitFor()
  await page.goto(base)
  await page.evaluate(() => document.fonts.ready)
  assert.equal(await page.title(), 'Danilo Ojeda | Twin Cities Commercial Real Estate')
  const profile = JSON.parse(await page.locator('script[type="application/ld+json"]').innerText())
  assert.equal(profile.worksFor.name, 'WYN Group')
  assert.equal(profile.email, 'mailto:danilo@wyngroup.com')
  await checkSocialProfiles(profile)
  const shareImage = await page.locator('meta[property="og:image"]').getAttribute('content')
  const shareResponse = await page.request.get(new URL(new URL(shareImage).pathname, base).href)
  assert.ok(shareResponse.ok())
  const logo = page.getByRole('banner').getByRole('link', { name: 'Danilo Ojeda, home' }).locator('img')
  assert.equal(await logo.getAttribute('src'), '/brand/danilo-ojeda-on-dark.svg')
  await logo.evaluate(image => image.decode())
  assert.equal(await page.locator('meta[name="theme-color"]').getAttribute('content'), '#DB2327')
  assert.equal(await page.locator('.city-story .cover-actions a').first().evaluate(link => getComputedStyle(link).backgroundColor), 'rgb(219, 35, 39)')
  const brandColors = await logo.evaluate(async lockup => {
    const favicon = new Image()
    favicon.src = document.querySelector('link[rel="icon"]').href
    await favicon.decode()
    return [lockup, favicon].map(image => {
      const canvas = document.createElement('canvas')
      canvas.width = image === lockup ? 272 : 64
      canvas.height = image === lockup ? 60 : 64
      const ctx = canvas.getContext('2d')
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height)
      const rgba = (x, y) => Array.from(ctx.getImageData(x, y, 1, 1).data)
      return { tile: rgba(2, 2), stem: rgba(8, 32) }
    })
  })
  for (const colors of brandColors) {
    assert.deepEqual(colors.tile, [248, 249, 250, 255], 'Interlock tile should be off-white')
    assert.deepEqual(colors.stem, [219, 35, 39, 255], 'Interlock initials should use WYN red')
  }
  await checkStoryMotion()
  await page.keyboard.press('Tab')
  assert.equal(await page.locator(':focus').textContent(), 'Skip to content')
  await page.keyboard.press('Enter')
  assert.equal(new URL(page.url()).hash, '#main')

  await checkImages()
  await checkWidth()
  await page.goto(base)
  await page.locator('.study-image img:visible').evaluateAll(images => Promise.all(images.map(image => image.decode())))
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: `${output}/desktop.png` })
  await page.getByRole('link', { name: 'Explore property studies' }).click()
  assert.equal(new URL(page.url()).hash, '#work')

  for (const [id, subject] of [
    ['burnsville-center', 'Twin Cities investment property inquiry'],
    ['asia-mall', 'Twin Cities space requirement inquiry'],
    ['asia-village', 'Twin Cities retail property inquiry'],
  ]) {
    const article = page.locator(`#${id}`)
    const summary = article.locator('.study-details > summary')
    await summary.focus()
    await page.keyboard.press('Enter')
    assert.ok(await article.getByRole('heading', { name: 'What I’d verify' }).isVisible())
    assert.ok(await article.locator('.study-notes a').count() >= 2)
    const link = new URL(await article.locator('.study-contact').getAttribute('href'))
    assert.equal(link.pathname, 'danilo@wyngroup.com')
    assert.equal(link.searchParams.get('subject'), subject)
    await page.keyboard.press('Enter')
    assert.equal(await article.locator('.study-details').getAttribute('open'), null)
    await page.goto(`${base}/#${id}`)
    await article.locator('.study-notes').waitFor({ state: 'visible' })
  }
  await checkAsiaVillage()
  await page.reload()
  await page.goto(`${base}/#asia-mall-access`)
  await page.waitForURL(`${base}/#asia-mall-walkthrough`)
  await page.getByRole('region', { name: 'Asia Mall site access' }).waitFor()
  assert.equal(await page.locator('#asia-mall .study-details').getAttribute('open'), null)
  await page.getByRole('link', { name: 'About', exact: true }).click()
  assert.equal(new URL(page.url()).hash, '#record')
  await checkAIWork()
  await page.getByRole('link', { name: 'Contact', exact: true }).click()
  await page.waitForURL(`${base}/#contact`)
  await checkContactOptions(1440)
  await page.getByRole('link', { name: 'Image credits' }).click()
  assert.equal(await page.locator('h1').textContent(), 'Photography credits')
  await page.getByRole('link', { name: 'Back to Danilo Ojeda’s portfolio' }).click()

  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: width === 1440 ? 1000 : 844 })
    await page.emulateMedia({ reducedMotion: width === 1440 ? 'no-preference' : 'reduce' })
    await page.goto(base)
    await page.evaluate(() => document.fonts.ready)
    await checkWidth()
    await checkImages()
    await page.evaluate(() => scrollTo(0, 0))
    await checkHeroLayout(width)
    const homepageDeals = page.getByRole('region', { name: 'Deals & client searches', exact: true })
    await homepageDeals.getByRole('heading', { name: '2524 Nicollet Avenue' }).waitFor()
    await homepageDeals.getByRole('heading', { name: 'Second-generation childcare building' }).waitFor()
    assert.equal(await homepageDeals.getByRole('link', { name: 'View all deals and searches' }).getAttribute('href'), '/opportunities')
    assert.equal(await homepageDeals.getByRole('link', { name: 'See search criteria' }).getAttribute('href'), '/opportunities#buyer-searches')
    assert.equal(await homepageDeals.getByRole('link', { name: 'View property & 3D tour' }).getAttribute('href'), '/opportunities#2524-nicollet')
    if (width === 390) await page.screenshot({ path: `${output}/mobile.png`, fullPage: true })
    await checkPrimaryNavigation(width)
    await checkContactOptions(width)
    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
    await page.getByRole('link', { name: 'Explore property studies' }).click()
    for (const [id, target] of [
      ['burnsville-center', '44.74458,-93.28769'],
      ['asia-mall', '44.86286,-93.43259'],
      ['asia-village', '45.128090,-93.260068'],
    ]) {
      const card = page.locator('#' + id)
      const link = card.getByRole('link', { name: /View in Google Earth/i })
      const url = new URL(await link.getAttribute('href'))
      assert.equal(url.origin, 'https://earth.google.com')
      assert.ok(url.pathname.startsWith('/web/@' + target + ','))
      assert.equal(await card.locator('.study-image img:visible').getAttribute('src'), '/images/' + id + '-front-aerial.webp')
      await checkTouchTarget(link)
      const map = card.locator('.study-map')
      await card.locator('.study-map-open').click()
      await map.locator('.study-pin').nth(1).click()
      assert.equal(await map.locator('.study-map-notes button').nth(1).getAttribute('aria-pressed'), 'true')
      await page.keyboard.press('Escape')
      assert.ok(await map.isHidden())
    }
    await checkSiteAccess(width)
    await page.locator('#asia-mall .study-details > summary').click()
    await page.locator('#asia-mall .study-notes').waitFor({ state: 'visible' })
    await checkWidth()
    assert.ok(await page.locator('#asia-mall .study-notes').isVisible())
  }

  await page.setViewportSize({ width: 390, height: 844 })
  for (const [route, title, canonical] of [
    ['privacy', 'Privacy Policy', 'privacy'], ['privacy-policy', 'Privacy Policy', 'privacy'],
    ['terms', 'Terms of Use', 'terms'], ['terms-of-use', 'Terms of Use', 'terms'],
  ]) {
    const response = await page.goto(`${base}/${route}`)
    assert.equal(response.status(), 200)
    assert.equal(await page.locator('h1').textContent(), title)
    assert.equal(await page.title(), `${title} | Danilo Ojeda`)
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), `https://daniloojeda.com/${canonical}`)
    const policyLogo = page.getByRole('banner').getByRole('link', { name: 'Danilo Ojeda, home' }).locator('img')
    assert.equal(await policyLogo.getAttribute('src'), '/brand/danilo-ojeda-on-dark.svg')
    await policyLogo.evaluate(image => image.decode())
    if (route === 'privacy') await page.screenshot({ path: `${output}/wyn-red-privacy-390.png` })
    await checkWidth()
  }

  await checkSpanishPages()
  await checkPropertyGallery()
  assert.deepEqual(errors, [])
  console.log('Passed mobile and desktop navigation, standalone deals and AI pages, legacy links, landscape touch navigation, tablet layout, contact prompts, tap targets, hero motion, WYN red and off-white branding, property studies, AI walkthroughs, site access, and legal routes.')
} finally {
  await browser.close()
}
