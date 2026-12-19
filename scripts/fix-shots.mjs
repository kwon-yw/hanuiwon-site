import { chromium } from 'playwright-core'

const exe =
  '/Users/yw-kwon/Library/Caches/ms-playwright/chromium-1255/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing'
const browser = await chromium.launch({ executablePath: exe })
const shots = [
  // [tag, path, viewport, selector]
  ['dual-m', '/', { width: 390, height: 844 }, '.ps:nth-of-type(3)'],
  ['person-m', '/', { width: 390, height: 844 }, '.ps-photo'],
  ['cards5-d', '/', { width: 1440, height: 900 }, '.cards5-grid'],
  ['event-m', '/', { width: 390, height: 844 }, '.ps-event'],
  ['event-d', '/', { width: 1440, height: 900 }, '.ps-event'],
  ['team-m', '/', { width: 390, height: 844 }, '.ps-team'],
]
for (const [tag, path, vp, sel] of shots) {
  const ctx = await browser.newContext({ viewport: vp, reducedMotion: 'reduce' })
  const page = await ctx.newPage()
  await page.goto('http://localhost:8191' + path, { waitUntil: 'networkidle', timeout: 30000 }).catch(() => {})
  await page.evaluate(() => document.fonts.ready).catch(() => {})
  const el = page.locator(sel).first()
  await el.scrollIntoViewIfNeeded().catch(() => {})
  await page.waitForTimeout(1600)
  await el.screenshot({ path: `/tmp/shots/fix-${tag}.png` }).catch(async () => {
    await page.screenshot({ path: `/tmp/shots/fix-${tag}.png` })
  })
  await ctx.close()
  console.log('shot', tag)
}
await browser.close()
