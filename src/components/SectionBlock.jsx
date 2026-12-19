import Reveal from './Reveal.jsx'
import { Link } from 'react-router-dom'

/** 메인 시리즈 — 반응형 최적 배치 (모바일 세로 스택 / 태블릿 2단 / PC 여유 2~3단) */
export default function SectionBlock({ s, t, event }) {
  const linkBtn = s.link && (
    <Reveal>
      <Link className="btn btn-ghost btn-sm ps-link" to={s.link}>
        {s.linkLabel}
      </Link>
    </Reveal>
  )

  switch (s.type) {
    case 'statement':
      return (
        <section className="ps ps-statement">
          <Reveal>
            <p className="ps-kicker">{s.kicker}</p>
            <span className="ps-line" aria-hidden="true" />
            <h2 className="ps-title">{s.title}</h2>
            <span className="ps-line" aria-hidden="true" />
            {s.body && <p className="ps-body">{s.body}</p>}
          </Reveal>
        </section>
      )
    case 'split':
      return (
        <section className={`ps ps-split${s.flip ? ' flip' : ''}`}>
          <div className="ps-grid">
            <div className="ps-copy">
              <Reveal>
                <p className="ps-kicker">{s.kicker}</p>
                {s.subtitle && <p className="ps-subtitle">{s.subtitle}</p>}
                <h2 className="ps-title">{s.title}</h2>
                {s.body && <p className="ps-body">{s.body}</p>}
              </Reveal>
              {s.items && (
                <ul className="ps-items">
                  {s.items.map((it, j) => (
                    <li key={j}>
                      <Reveal delay={j * 120}>
                        <span className="ps-no">{String(j + 1).padStart(2, '0')}</span>
                        <p>{it}</p>
                      </Reveal>
                    </li>
                  ))}
                </ul>
              )}
              {linkBtn}
            </div>
            {s.image && (
              <Reveal className="ps-photo-wrap">
                <div className="ps-photo">
                  <img src={s.image} alt="" />
                </div>
              </Reveal>
            )}
          </div>
        </section>
      )
    case 'steps':
      return (
        <section className="ps ps-steps">
          <div className="ps-grid">
            <div className="ps-copy">
              <Reveal>
                <p className="ps-kicker">{s.kicker}</p>
                <h2 className="ps-title">{s.title}</h2>
                {s.body && <p className="ps-body">{s.body}</p>}
              </Reveal>
              <div className="ps-steps3">
                {s.items.map((it, j) => (
                  <Reveal key={j} delay={j * 110}>
                    <div className="step-card">
                      <span>{String(j + 1).padStart(2, '0')}</span>
                      <p>{it}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
              {linkBtn}
            </div>
            {s.image && (
              <Reveal className="ps-photo-wrap">
                <div className="ps-photo big">
                  <img src={s.image} alt="" />
                </div>
              </Reveal>
            )}
          </div>
        </section>
      )
    case 'cards5':
      return (
        <section className="ps ps-cards5">
          <div className="wrap-inner">
            <Reveal>
              <p className="ps-kicker">{s.kicker}</p>
              {s.titleEn && <p className="ps-title-en">{s.titleEn}</p>}
              <h2 className="ps-title">{s.title}</h2>
              {s.body && <p className="ps-body">{s.body}</p>}
            </Reveal>
            <div className="cards5-grid">
              {s.cards.map((c, j) => (
                <Reveal key={c.en || j} delay={(j % 5) * 90} className="card5-reveal">
                  <div className="card5">
                    <div className="card5-img">
                      <img src={c.image} alt={c.name} loading="lazy" />
                    </div>
                    <div className="card5-body">
                      <p className="card5-no">
                        {String(j + 1).padStart(2, '0')} · {c.en}
                      </p>
                      <h3>{c.name}</h3>
                      <p>{c.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            {linkBtn}
          </div>
        </section>
      )
    case 'team':
      return (
        <section className="ps ps-team">
          <div className="wrap-inner">
            <Reveal>
              <p className="ps-kicker">{s.kicker}</p>
              <h2 className="ps-title">{s.title}</h2>
            </Reveal>
            <div className="doctors">
              {((t.pages && t.pages.clinic && t.pages.clinic.doctors) || t.doctors || []).map((d) => (
                <div className="doctor-story" key={d.name}>
                  <Reveal className="ds-photo-wrap" delay={100}>
                    <img
                      className="ds-photo"
                      src={d.photo}
                      alt={d.name}
                      onError={(e) => (e.currentTarget.parentElement.style.visibility = 'hidden')}
                    />
                  </Reveal>
                  <Reveal className="ds-body" delay={280}>
                    <p className="ds-quote">{d.quote}</p>
                    <p className="ds-name">
                      {d.name} <span className="doctor-role">{d.title}</span>
                    </p>
                    <ul className="ds-history">
                      {(d.history || []).map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </Reveal>
                </div>
              ))}
            </div>
            {linkBtn}
          </div>
        </section>
      )
    case 'recovery-open': {
      const lines = s.title.split('\n')
      return (
        <section className="ps ps-rec-open">
          <div className="wrap-inner">
            <Reveal>
              <h2 className="ps-title rec-open-title">
                {lines[0]}
                {lines.length > 1 && <span className="rec-gold">{lines.slice(1).join('\n')}</span>}
              </h2>
              <p className="ps-body rec-open-sub">{s.subtitle}</p>
            </Reveal>
            <Reveal>
              <p className="rec-process-label">{s.processLabel}</p>
            </Reveal>
            <div className="rec-steps">
              {s.cards.map((c, j) => (
                <Reveal key={j} delay={j * 120} className="rec-step-reveal">
                  <div className="rec-step-card">
                    <div className="rec-step-img">
                      <img src={c.image} alt={c.name} loading="lazy" />
                    </div>
                    <p className="rec-step-badge">{c.label}</p>
                    <p className="rec-step-text">{c.name}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )
    }
    case 'scar-types':
      return (
        <section className="ps ps-scar">
          <div className="wrap-inner">
            <Reveal>
              <h2 className="ps-title">{s.title}</h2>
              <p className="ps-body scar-sub">{s.subtitle}</p>
            </Reveal>
            <div className="scar-list">
              {s.cards.map((c, j) => (
                <Reveal key={j} delay={j * 110}>
                  <div className={"scar-card" + (j % 2 === 1 ? " flip" : "")}>
                    <div className="scar-photo">
                      <img src={c.image} alt={c.name} loading="lazy" />
                    </div>
                    <div className="scar-copy">
                      <span className="scar-no">{String(j + 1).padStart(2, '0')}</span>
                      <h3>{c.name}</h3>
                      <p className="scar-tag">{c.shape}</p>
                      <p className="scar-desc">{c.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )
    case 'recommend':
      return (
        <section className="ps ps-recommend">
          <div className="wrap-inner">
            <Reveal>
              <p className="ps-kicker">{s.kicker}</p>
              <h2 className="ps-title">{s.title}</h2>
            </Reveal>
            <div className="recmd-grid">
              {s.cards.map((c, j) => (
                <Reveal key={j} delay={j * 90} className="recmd-reveal">
                  <div className="recmd-card">
                    <span className="recmd-no">{String(j + 1).padStart(2, '0')}</span>
                    <p>{c}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )
    case 'clinic-hero':
      return (
        <section className="clinic-hero">
          <img className="clinic-hero-bg" src={s.image} alt="" />
          <div className="clinic-hero-shade" aria-hidden="true" />
          <div className="clinic-hero-copy wrap-inner">
            <Reveal>
              <p className="ps-kicker">{s.kicker}</p>
              <h1 className="clinic-hero-title">{s.title}</h1>
              <p className="clinic-hero-body">{s.subtitle}</p>
            </Reveal>
          </div>
        </section>
      )
    case 'doctors':
      return (
        <section className="ps ps-docs2">
          <div className="wrap-inner">
            <Reveal>
              <p className="ps-kicker">{s.kicker}</p>
              <h2 className="ps-title">{s.title}</h2>
              <p className="ps-body docs2-sub">{s.subtitle}</p>
            </Reveal>
            <div className="docs2-grid">
              {(s.doctors || []).map((d, j) => (
                <Reveal key={d.name} delay={j * 130} className="docs2-reveal">
                  <div className="docs2-card">
                    <div className="docs2-photo">
                      <img src={d.photo} alt={d.name} loading="lazy" />
                    </div>
                    <p className="docs2-clinic">{s.clinicLabel}</p>
                    <h3>
                      {d.name} <span>{d.title}</span>
                    </h3>
                    <p className="docs2-quote">{`“${d.quote}”`}</p>
                    <ul className="docs2-history">
                      {(d.history || []).map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )
    case 'gallery':
      return (
        <section className="ps ps-gallery">
          <div className="wrap-inner">
            <Reveal>
              <p className="ps-kicker">{s.kicker}</p>
              <h2 className="ps-title">{s.title}</h2>
            </Reveal>
            <div className="gallery-grid">
              {(s.images || []).map((src, j) => (
                <Reveal key={j} delay={(j % 3) * 100} className="gallery-reveal">
                  <figure className="gallery-item">
                    <img src={src} alt={s.altPrefix ? `${s.altPrefix} ${j + 1}` : ''} loading="lazy" />
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )
    case 'lifting-open':
      return (
        <section className="ps ps-lift-open">
          <div className="wrap-inner">
            <Reveal>
              <p className="ps-kicker">{s.kicker}</p>
              <h2 className="ps-title lift-open-title">{s.title}</h2>
              <p className="ps-body">{s.subtitle}</p>
            </Reveal>
            <Reveal className="lift-open-photo" delay={160}>
              <img src={s.image} alt="ONDA" />
            </Reveal>
          </div>
        </section>
      )
    case 'why-onda':
      return (
        <section className="ps ps-why">
          <div className="wrap-inner">
            <Reveal>
              <h2 className="ps-title">{s.title}</h2>
              <p className="ps-body why-sub">{s.subtitle}</p>
            </Reveal>
            <div className="why-grid">
              {(s.cards || []).map((c, j) => (
                <Reveal key={j} delay={j * 120} className="why-reveal">
                  <div className="why-card">
                    <div className="why-img">
                      <img src={c.image} alt={c.name} loading="lazy" />
                    </div>
                    <p className="why-label">{c.label}</p>
                    <h3>{c.name}</h3>
                    <p className="why-desc">{c.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )
    case 'full-photo':
      return (
        <section className="ps ps-fullphoto">
          <Reveal>
            <img src={s.image} alt={s.alt || ''} loading="lazy" />
          </Reveal>
        </section>
      )
    case 'handpiece':
      return (
        <section className={"ps ps-handpiece" + (s.flip ? " hp-flip" : "")}>
          <div className="wrap-inner">
            <div className="hp-grid">
              <Reveal className="hp-photo-wrap">
                <div className="hp-photo">
                  <img src={s.image} alt={s.name} loading="lazy" />
                  {(s.labels || []).map((l, j) => (
                    <span key={j} className={"hp-label" + (l.rev ? " rev" : "")} style={{ left: `${l.x}%`, top: `${l.y}%` }}>
                      <i aria-hidden="true" />
                      <span className="hp-lt">
                        <b>{l.text}</b>
                        {l.sub && <em className="hp-sub">{l.sub}</em>}
                      </span>
                    </span>
                  ))}
                </div>
              </Reveal>
              <Reveal className="hp-copy" delay={140}>
                <p className="ps-kicker">{s.label}</p>
                <h2 className="ps-title hp-name">{s.name}</h2>
                <p className="ps-body hp-tag">{s.tagline}</p>
                {s.desc && <p className="hp-desc">{s.desc}</p>}
                <div className="hp-table">
                  {(s.rows || []).map((r, j) => (
                    <div className="hp-row" key={j}>
                      <span>{r.k}</span>
                      <b>{r.v}</b>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      )
    case 'exclusive':
      return (
        <section className="ps ps-exclusive">
          <div className="wrap-inner">
            <div className="hp-grid">
              <Reveal className="hp-copy" delay={140}>
                <p className="ps-kicker">{s.kicker}</p>
                <h2 className="ps-title hp-name">{s.title}</h2>
                <p className="ps-body hp-tag">{s.subtitle}</p>
                <div className="ex-list">
                  {(s.steps || []).map((st, j) => (
                    <div className="ex-row" key={j}>
                      <span className="ex-no">{st.no}</span>
                      <div>
                        <b>{st.name}</b>
                        <p>{st.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
              <Reveal className="hp-photo-wrap" delay={200}>
                <div className="hp-photo ex-photo">
                  <img src={s.image} alt="" loading="lazy" />
                  <svg className="ex-mesh" viewBox="0 0 100 118" preserveAspectRatio="none" aria-hidden="true">
                    <g className="ex-frame" fill="none" stroke="#8a8580" strokeWidth="0.5">
                      <path d="M14 8 L14 14 M14 8 L20 8" />
                      <path d="M86 8 L86 14 M86 8 L80 8" />
                      <path d="M14 102 L14 96 M14 102 L20 102" />
                      <path d="M86 102 L86 96 M86 102 L80 102" />
                    </g>
                    <g fill="none" stroke="#f5f2ec" strokeWidth="0.4" opacity="0.85">
                      <path d="M50 12 L34 22 L50 20 L62 24 L50 12 M34 22 L30 34 L42 30 L50 20 M50 20 L62 24 L68 34 L58 34 M42 30 L58 34 M30 34 L36 46 L46 38 L50 20 M58 34 L54 44 L46 38 M54 44 L64 50 L68 34 M36 46 L44 54 L46 38 M54 44 L52 56 L44 54 M64 50 L56 58 L52 56 M30 34 L26 48 L36 46 M68 34 L72 46 L64 50 M26 48 L34 60 L44 54 M72 46 L70 58 L56 58 M34 60 L44 66 L44 54 M56 58 L52 66 L44 66 M52 66 L62 66 L56 58 M34 60 L30 72 L44 66 M62 66 L66 76 L52 66 M44 66 L46 78 L52 66 M30 72 L40 84 L46 78 M66 76 L56 84 L46 78 M40 84 L52 88 L56 84 M46 78 L52 88 M30 72 L26 84 L40 84 M66 76 L72 86 L56 84 M26 48 L22 62 L30 72 M72 46 L76 60 L70 58 M22 62 L26 84 M76 60 L72 86 M26 84 L24 94 L40 84 M72 86 L74 94 L56 84 M40 84 L48 96 L52 88 M56 84 L48 96 M24 94 L48 96 M74 94 L48 96" />
                    </g>
                    <g fill="#ffffff" opacity="0.9">
                      {[[50, 12], [34, 22], [50, 20], [62, 24], [30, 34], [42, 30], [58, 34], [68, 34], [46, 38], [36, 46], [54, 44], [64, 50], [44, 54], [52, 56], [56, 58], [26, 48], [72, 46], [34, 60], [70, 58], [44, 66], [52, 66], [62, 66], [30, 72], [66, 76], [46, 78], [40, 84], [56, 84], [52, 88], [22, 62], [76, 60], [24, 94], [74, 94], [48, 96]].map(([x, y], i) => (
                        <circle key={i} cx={x} cy={y} r="0.55" />
                      ))}
                    </g>
                  </svg>
                  {(s.labels || []).map((l, j) => (
                    <span key={j} className={"hp-label" + (l.rev ? " rev" : "")} style={{ left: `${l.x}%`, top: `${l.y}%` }}>
                      <i aria-hidden="true" />
                      <span className="hp-lt">
                        <b>{l.text}</b>
                        {l.sub && <em className="hp-sub">{l.sub}</em>}
                      </span>
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      )
    case 'laser2':
      return (
        <section className="ps ps-laser2">
          <div className="wrap-inner">
            <Reveal>
              <p className="ps-kicker">{s.kicker}</p>
              <h2 className="ps-title">{s.title}</h2>
              {s.subtitle && <p className="ps-body">{s.subtitle}</p>}
            </Reveal>
            <div className="laser-grid">
              {s.cards.map((c, j) => (
                <Reveal key={j} delay={j * 120} className="laser-reveal">
                  <div className="laser-card">
                    <div className="laser-device">
                      <img src={c.image} alt={c.name} loading="lazy" />
                    </div>
                    <p className="laser-badge">{c.badge}</p>
                    <h3>{c.name}</h3>
                    <p className="laser-desc">{c.desc}</p>
                    <div className="laser-rows">
                      <div className="laser-row">
                        <span>{s.featureLabel}</span>
                        <b>{c.feature}</b>
                      </div>
                      <div className="laser-row">
                        <span>{s.suitLabel}</span>
                        <b>{c.suit}</b>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            {s.banner && (
              <Reveal>
                <p className="laser-banner">{s.banner}</p>
              </Reveal>
            )}
          </div>
        </section>
      )
    case 'defense3':
      return (
        <section className="ps ps-defense3">
          <div className="wrap-inner">
            <Reveal>
              <p className="ps-kicker">{s.kicker}</p>
              <h2 className="ps-title">{s.title}</h2>
              {s.subtitle && <p className="ps-body">{s.subtitle}</p>}
            </Reveal>
            <div className="defense-grid">
              {s.cards.map((c, j) => (
                <Reveal key={j} delay={j * 110} className="defense-reveal">
                  <div className="defense-card">
                    <div className="defense-img">
                      <img src={c.image} alt={c.name} loading="lazy" />
                    </div>
                    <p className="defense-badge">{c.badge}</p>
                    <h3>{c.name}</h3>
                    <p>{c.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )
    case 'compare':
      return (
        <section className="ps ps-compare">
          <div className="wrap-inner">
            <Reveal>
              <p className="cmp-badge">{s.badge}</p>
              <h2 className="ps-title">{s.title}</h2>
              <span className="cmp-line" aria-hidden="true" />
            </Reveal>
            <div className="cmp-grid">
              {s.photos.map((p, j) => (
                <Reveal key={j} delay={j * 140} className="cmp-reveal">
                  <figure className="cmp-photo">
                    <img src={p.src} alt={p.label} loading="lazy" />
                    <span className="cmp-pill">{p.label}</span>
                  </figure>
                </Reveal>
              ))}
            </div>
            {s.caption && <Reveal><p className="cmp-caption">{s.caption}</p></Reveal>}
          </div>
        </section>
      )
    case 'event': {
      const ev = event || s
      if (!ev.cards) return null
      return (
        <section className="ps ps-event">
          <div className="wrap-inner">
            <Reveal>
              <p className="ps-kicker">{ev.kicker}</p>
              <h2 className="ps-title">{ev.title}</h2>
            </Reveal>
            <div className="ev-grid">
              {ev.cards.map((c, j) => (
                <Reveal key={j} delay={j * 110} className="ev-reveal">
                  <div className="ev-card">
                    <div className="ev-photo">
                      <img src={c.image} alt={c.title} loading="lazy" />
                    </div>
                    <p className="ev-badge">{c.badge}</p>
                    <h3 className="ev-title">{c.title}</h3>
                    <p className="ev-sub">{c.sub}</p>
                    <p className="ev-price">
                      {c.price}
                      <span>{c.unit}</span>
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="ev-note">{ev.note}</p>
            <Reveal>
              <a className="btn btn-dark ev-more" href={t.links.consult} target="_blank" rel="noopener">
                {ev.moreLabel}
              </a>
            </Reveal>
          </div>
        </section>
      )
    }
    default:
      return null
  }
}
