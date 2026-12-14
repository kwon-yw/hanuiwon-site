import { useEffect, useRef, useState } from 'react'

function useReducedMotion() {
  const [reduce] = useState(
    () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  return reduce
}

/** 영상 위로 천천히 떠오르는 먼지·눈 파티클 (로담 스타일) */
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
      const n = Math.round((W * H) / 9000)
      dots = Array.from({ length: n }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 0.8 + Math.random() * 2.2,
        s: 0.25 + Math.random() * 0.7,
        d: Math.random() * 6,
      }))
    }
    function step() {
      ctx.clearRect(0, 0, W, H)
      ctx.fillStyle = '#fff8ec'
      for (const p of dots) {
        p.y += p.s
        p.x += Math.sin((p.y + p.d * 40) / 60) * 0.3
        if (p.y > H) {
          p.y = -4
          p.x = Math.random() * W
        }
        ctx.globalAlpha = 0.35 + p.r / 10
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
  const hasVideo = Boolean(hero.video)
  const reduce = useReducedMotion()
  const [idx, setIdx] = useState(0)
  const videoRef = useRef(null)

  /* 영상 재생 시간(없으면 타이머)에 맞춰 카피 세트를 교차페이드 */
  useEffect(() => {
    if (sets.length < 2 || reduce) return undefined
    const video = videoRef.current
    if (hasVideo && video) {
      const onTime = () => {
        const dur = video.duration
        if (!dur || Number.isNaN(dur)) return
        setIdx(Math.floor(video.currentTime / (dur / sets.length)) % sets.length)
      }
      video.addEventListener('timeupdate', onTime)
      return () => video.removeEventListener('timeupdate', onTime)
    }
    const iv = setInterval(() => setIdx((i) => (i + 1) % sets.length), 8000)
    return () => clearInterval(iv)
  }, [hasVideo, sets.length, reduce])

  /* iOS 등에서 음소거 자동재생이 막힐 경우 첫 상호작용 때 재시도 */
  useEffect(() => {
    const video = videoRef.current
    if (!hasVideo || !video) return undefined
    const kick = () => {
      if (video.paused) video.play().catch(() => {})
    }
    kick()
    video.addEventListener('loadeddata', kick)
    const evs = ['touchstart', 'touchend', 'click', 'scroll']
    evs.forEach((ev) => window.addEventListener(ev, kick, { passive: true }))
    return () => {
      video.removeEventListener('loadeddata', kick)
      evs.forEach((ev) => window.removeEventListener(ev, kick))
    }
  }, [hasVideo])

  return (
    <section className="hero" id="home">
      {hasVideo ? (
        <video
          ref={videoRef}
          className="hero-video"
          src={hero.video}
          poster={hero.poster || undefined}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />
      ) : hero.poster ? (
        /* 영상 없을 때 포스터 이미지로 대체 (파일 없으면 그라디언트 폴백 유지) */
        <img
          className="hero-video"
          src={hero.poster}
          alt=""
          aria-hidden="true"
          onError={(e) => e.currentTarget.remove()}
        />
      ) : null}
      <div className="hero-scrim" aria-hidden="true" />
      <Particles />
      <div className="wrap hero-content">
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
    </section>
  )
}
