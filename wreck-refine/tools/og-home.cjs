// Renders the homepage share image (logo, slogan, phone over a job photo) to site/media/og-index.jpg.
// Run after tools/og.py, which makes the other pages' share images: node wreck-refine/tools/og-home.cjs
const { chromium } = require('playwright')
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process')
const media = path.resolve(__dirname, '..', 'site', 'media')
const html = path.join(require('os').tmpdir(), 'wr-og-home.html')
fs.writeFileSync(html, fs.readFileSync(path.join(__dirname, 'og-home.html'), 'utf8').replace(/__MEDIA__/g, 'file://' + media))
;(async () => {
  const b = await chromium.launch()
  const p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2 })
  await p.goto('file://' + html, { waitUntil: 'networkidle' })
  await p.evaluate(() => document.fonts.ready)
  const png = html.replace('.html', '.png')
  await p.screenshot({ path: png })
  await b.close()
  // 2x render scaled down to 1200x630 for crisp text
  execFileSync('python3', ['-I', '-c', `from PIL import Image\nImage.open(${JSON.stringify(png)}).convert('RGB').resize((1200,630),Image.LANCZOS).save(${JSON.stringify(path.join(media, 'og-index.jpg'))},quality=92,optimize=True,progressive=True)`])
  console.log('wrote media/og-index.jpg')
})()
