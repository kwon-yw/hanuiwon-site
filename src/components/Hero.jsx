import { useEffect, useRef, useState } from 'react'

function useReducedMotion() {
  const [reduce] = useState(
    () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  return reduce
}

/** 크림 배경 위로 떠오르는 골드 파티클 */
function Particles() {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    let W = 0
    let H = 0
    let dots = []
    let raf = 0
    function resize() {
      W = canvas.width = canvas.parentElement.clientWidth
      H = canvas.height = canvas.parentElement.clientHeight
      const n = Math.round((W * H) / 11000)
      dots = Array.from({ length: n }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 0.8 + Math.random() * 1.8,
        s: 0.2 + Math.random() * 0.6,
        d: Math.random() * 6,
      }))
    }
    function step() {
      ctx.clearRect(0, 0, W, H)
      ctx.fillStyle = '#c9a97e'
      for (const p of dots) {
        p.y += p.s
        p.x += Math.sin((p.y + p.d * 40) / 60) * 0.3
        if (p.y > H) {
          p.y = -4
          p.x = Math.random() * W
        }
        ctx.globalAlpha = 0.25 + p.r / 8
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, 7)
        ctx.fill()
      }
      raf = requestAnimationFrame(step)
    }
    resize()
    window.addEventListener('resize', resize)
    step()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])
  return <canvas ref={ref} className="hero-particles" aria-hidden="true" />
}

export default function Hero({ t }) {
  const hero = t.hero
  const sets = hero.sets && hero.sets.length ? hero.sets : [hero]
  const reduce = useReducedMotion()
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    if (sets.length < 2 || reduce) return undefined
    const iv = setInterval(() => setIdx((i) => (i + 1) % sets.length), 8000)
    return () => clearInterval(iv)
  }, [sets.length, reduce])

  return (
    <section className="hero" id="home">
      <div className="hero-model" aria-hidden="true">
        <img src="images/hero-model.jpg" alt="" />
      </div>
      <div className="hero-copy-col" style={hero.poster ? { backgroundImage: `url(${hero.poster})` } : undefined}>
        <Particles />
        <div className="hero-copy">
          <h1 className="sr-only">{sets[0].title}</h1>
          <div className="hero-sets">
            {sets.map((s, i) => (
              <div key={i} className={i === idx ? 'hero-set on' : 'hero-set'} aria-hidden={i !== idx}>
                {s.kicker && <p className="hero-kicker">{s.kicker}</p>}
                <span className="hero-divider" aria-hidden="true" />
                <p className="hero-title">{s.title}</p>
                <p className="hero-sub">{s.subtitle}</p>
              </div>
            ))}
          </div>
          <div className="hero-ctas">
            <a className="btn btn-primary" href={t.links.consult} target="_blank" rel="noopener">
              {hero.cta1}
            </a>
            <a className="btn btn-ghost" href={t.links.reserve} target="_blank" rel="noopener">
              {hero.cta2}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
