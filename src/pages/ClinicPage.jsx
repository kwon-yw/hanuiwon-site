import { useEffect, useRef, useState } from 'react'

/** 스크롤 진입 시 자연스럽게 등장 (애플식 프레젠테이션 톤) */
function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return undefined
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setInView(true)
            io.disconnect()
          }
        }),
      { threshold: 0.2 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div
      ref={ref}
      className={`reveal ${inView ? 'in' : ''} ${className}`.trim()}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  )
}

export default function ClinicPage({ t }) {
  const p = t.pages.clinic
  return (
    <main className="page">
      <section className="page-hero split">
        <div className="page-hero-img tall">
          <img src={p.reception} alt="" />
        </div>
        <div className="wrap page-hero-copy">
          <p className="page-kicker">{p.kicker}</p>
          <h1>{p.title}</h1>
          <p className="page-sub">{p.subtitle}</p>
        </div>
      </section>

      {p.story.map((s, i) => (
        <section
          key={i}
          className={`story${s.bg === 'silk' ? ' story-silk' : ''}${s.image ? ' story-split' : ''}`}
        >
          {s.image && (
            <div className="story-img" aria-hidden="true">
              <img src={s.image} alt="" loading="lazy" />
            </div>
          )}
          <div className="wrap story-inner">
            <Reveal>
              <p className="page-kicker">{s.kicker}</p>
              <h2 className="story-title">{s.title}</h2>
              {s.body && <p className="story-body">{s.body}</p>}
            </Reveal>
            {s.items && (
              <ul className="story-items">
                {s.items.map((it, j) => (
                  <li key={j}>
                    <Reveal delay={j * 130}>{it}</Reveal>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}

      <div className="impact-band top">
        <img src={p.receptionWide} alt="" loading="lazy" />
      </div>

      <section className="section">
        <div className="wrap">
          <h2 className="page-h2">{p.doctorsTitle}</h2>
          <p className="section-sub">{p.doctorsSubtitle}</p>
          <div className="doctors">
            {p.doctors.map((d) => (
              <div className="doctor" key={d.name}>
                <div className="doctor-photo lg">
                  <img src={d.photo} alt={d.name} onError={(e) => e.currentTarget.parentElement.style.display = 'none'} />
                </div>
                <div className="doctor-info">
                  <p className="doctor-name">
                    {d.name} <span className="doctor-role">{d.title}</span>
                  </p>
                  <p className="doctor-quote">“{d.quote}”</p>
                  <ul className="doctor-history">
                    {d.history.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="impact-band top">
        <img src={p.directorsImage} alt="" loading="lazy" />
      </div>

      <section className="section alt">
        <div className="wrap">
          <h2 className="page-h2">{p.galleryTitle}</h2>
          <div className="gallery">
            {p.gallery.map((src, i) => (
              <img key={src} src={src} alt={`${p.galleryTitle} ${i + 1}`} loading="lazy" />
            ))}
          </div>
          <div className="page-cta">
            <a className="btn btn-primary" href={t.links.consult} target="_blank" rel="noopener">
              {p.cta}
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
