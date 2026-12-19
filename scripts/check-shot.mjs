import { chromium } from 'playwright-core'

const exe =
  '/Users/yw-kwon/Library/Caches/ms-playwright/chromium-1255/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing'
const browser = await chromium.launch({ executablePath: exe })
const shots = [
  ['wart-d', '/#/wart', { width: 1440, height: 900 }, true],
  ['home-m', '/', { width: 390, height: 844 }, true],
]
for (const [tag, path, vp, full] of shots) {
  const ctx = await browser.newContext({ viewport: vp, reducedMotion: 'reduce' })
  await ctx.addInitScript(() => {
    try {
      localStorage.setItem('popup-hidden:wart-event', String(Date.now() + 86400000))
    } catch (e) {}
  })
  const page = await ctx.newPage()
  await page.goto('https://kwon-yw.github.io/hanuiwon-site' + path, { waitUntil: 'networkidle', timeout: 30000 }).catch(() => {})
  await page.evaluate(() => document.fonts.ready).catch(() => {})
  await page.evaluate(async () => {
    await new Promise((r) => {
      let y = 0
      const s = () => {
        y += 700
        scrollTo(0, y)
        y < document.body.scrollHeight + 700 ? setTimeout(s, 90) : r()
      }
      s()
    })
    scrollTo(0, 0)
  }).catch(() => {})
  await page.waitForTimeout(900)
  await page.screenshot({ path: `/tmp/shots/check-${tag}.png`, fullPage: full })
  await ctx.close()
  console.log('shot', tag)
}
await browser.close()
