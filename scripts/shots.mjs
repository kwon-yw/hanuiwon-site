import { chromium } from 'playwright-core'

const exe =
  '/Users/yw-kwon/Library/Caches/ms-playwright/chromium-1255/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing'
const base = 'https://kwon-yw.github.io/hanuiwon-site'
const pages = [
  ['home', '/'],
  ['lifting', '/#/lifting'],
  ['wart', '/#/wart'],
  ['recovery', '/#/recovery'],
  ['clinic', '/#/clinic'],
]
const viewports = [
  ['m', { width: 390, height: 844 }],
  ['d', { width: 1440, height: 900 }],
]

const browser = await chromium.launch({ executablePath: exe, headless: true })
for (const [name, path] of pages) {
  for (const [tag, viewport] of viewports) {
    const ctx = await browser.newContext({ viewport, reducedMotion: 'reduce', deviceScaleFactor: 1 })
    const page = await ctx.newPage()
    await page.goto(base + path, { waitUntil: 'networkidle', timeout: 45000 }).catch(() => {})
    await page.waitForTimeout(1200)
    // lazy 이미지 로드를 위해 끝까지 스크롤
    await page.evaluate(async () => {
      await new Promise((r) => {
        let y = 0
        const step = () => {
          y += 700
          window.scrollTo(0, y)
          if (y < document.body.scrollHeight + 700) setTimeout(step, 90)
          else r()
        }
        step()
      })
      window.scrollTo(0, 0)
    })
    await page.waitForTimeout(800)
    await page.screenshot({ path: `/tmp/shots/${name}-${tag}.png`, fullPage: true })
    await ctx.close()
    console.log(`shot ${name}-${tag}`)
  }
}
await browser.close()
