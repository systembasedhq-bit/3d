// Renders VSL caption overlays (transparent PNGs) with the site's fonts. Usage: node captions.js <out-dir>
const { chromium } = require('playwright')
const fs = require('fs'), path = require('path')
const scenes = JSON.parse(fs.readFileSync(path.join(__dirname, 'vsl.json'), 'utf8'))
const emblem = 'data:image/webp;base64,' + fs.readFileSync(path.join(__dirname, '../site/media/emblem.webp')).toString('base64')
const out = process.argv[2]; fs.mkdirSync(out, { recursive: true })
const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;')
const css = (W, H, tall) => `
*{margin:0;box-sizing:border-box}html,body{width:${W}px;height:${H}px;background:transparent}
body{font-family:'DM Sans',sans-serif;color:#f2f2ee;position:relative}
.box{position:absolute;left:${tall ? 48 : 72}px;right:${tall ? 48 : 72}px;bottom:${tall ? 230 : 70}px}
.center .box,.end .box{top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;align-items:${tall ? 'flex-start' : 'center'};text-align:${tall ? 'left' : 'center'}}
.sm{display:inline-block;font-weight:700;font-size:${tall ? 30 : 26}px;padding:8px 14px;background:rgba(12,13,11,.82);border-left:5px solid #5fd03f;margin-bottom:14px}
.winter .sm{border-color:#d7ebff}
.big{font-family:'Archivo';font-stretch:66%;font-weight:800;text-transform:uppercase;line-height:.9;font-size:${tall ? 112 : 104}px;text-shadow:0 4px 30px rgba(0,0,0,.7),0 2px 4px rgba(0,0,0,.6)}
.center .big{font-size:${tall ? 150 : 150}px}
.g{color:#5fd03f}
.end img{width:${tall ? 200 : 150}px;height:${tall ? 200 : 150}px;border-radius:50%;margin-bottom:28px}
.end .big{font-size:${tall ? 118 : 110}px}
.end .cta{margin-top:30px;display:flex;gap:14px;align-items:center;flex-wrap:wrap;justify-content:${tall ? 'flex-start' : 'center'}}
.end .cta b{background:#5fd03f;color:#0c0d0b;font-size:${tall ? 34 : 28}px;padding:16px 24px;border-radius:4px}
.end .cta span{font-size:${tall ? 34 : 28}px;font-weight:700}
.end .area{margin-top:16px;color:#b9b8ae;font-size:${tall ? 26 : 22}px}`
;(async () => {
  const b = await chromium.launch()
  for (const [W, H, tag] of [[1280, 720, 'land'], [720, 1280, 'tall']]) {
    const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1.5 }) // 1920x1080 / 1080x1920 PNGs
    for (let i = 0; i < scenes.length; i++) {
      const s = scenes[i]
      const cls = s.end ? 'end' : s.pos === 'center' ? 'center' : s.winter ? 'winter' : ''
      // for wipe scenes, two captions: before (small + big) and after (big2)
      const variants = s.big2 && !s.end ? [['a', s.small, s.big], ['b', s.small, s.big2]] : [['a', s.small, s.big]]
      for (const [v, sm, big] of variants) {
        const body = s.end
          ? `<div class="box"><img src="${emblem}"><div class="big">${esc(s.big)}<br><span class="g">${esc(s.big2)}</span></div><div class="cta"><b>Request an estimate</b><span>(585) 727-5050</span></div><div class="area">Wreck &amp; Refine Landscape · Rochester and Monroe County</div></div>`
          : `<div class="box">${sm ? `<div class="sm">${esc(sm)}</div>` : ''}<div class="big${s.green ? ' g' : ''}">${esc(big)}</div></div>`
        await p.setContent(`<!doctype html><html><head><link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,500..900&family=DM+Sans:wght@400..700&display=block" rel="stylesheet"><style>${css(W, H, tag === 'tall')}</style></head><body class="${cls}">${body}</body></html>`, { waitUntil: 'networkidle' })
        await p.evaluate(() => document.fonts.ready)
        await p.screenshot({ path: path.join(out, `${tag}-${i}${v}.png`), omitBackground: true })
      }
    }
    await p.close()
  }
  await b.close()
  console.log('captions done')
})()
