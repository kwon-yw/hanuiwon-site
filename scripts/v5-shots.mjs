import { chromium } from 'playwright-core'

const exe =
  '/Users/yw-kwon/Library/Caches/ms-playwright/chromium-1255/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing'
const browser = await chromium.launch({ executablePath: exe })
const shots = [
  ['split-d', '/', { width: 1440, height: 900 }, '.ps-split'],
  ['cards5-d', '/#/lifting', { width: 1440, height: 900 }, '.ps-cards5'],
]
for (const [tag, path, vp, sel] of shots) {
  const ctx = await browser.newContext({ viewport: vp, reducedMotion: 'reduce' })
  await ctx.addInitScript(() => {
    try {
      localStorage.setItem('popup-hidden:wart-event', String(Date.now() + 86400000))
    } catch (e) {}
  })
  const page = await ctx.newPage()
  await page.goto('http://localhost:8191' + path, { waitUntil: 'networkidle', timeout: 30000 }).catch(() => {})
  await page.evaluate(() => document.fonts.ready).catch(() => {})
  const el = page.locator(sel).first()
  await el.scrollIntoViewIfNeeded().catch(() => {})
  await page.waitForTimeout(1300)
  await page.screenshot({ path: `/tmp/shots/v5-${tag}.png` })
  await ctx.close()
  console.log('shot', tag)
}
await browser.close()
