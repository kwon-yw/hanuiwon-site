import Reveal from './Reveal.jsx'
import { Link } from 'react-router-dom'

/** 메인 시리즈 — 휴대폰 세로 최적화 (메인4 스타일), 실크 캔버스 위 섹션 */
export default function SectionBlock({ s, t }) {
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
        <section className="ps ps-split">
          <Reveal>
            <p className="ps-kicker">{s.kicker}</p>
            {s.subtitle && <p className="ps-subtitle">{s.subtitle}</p>}
            <h2 className="ps-title">{s.title}</h2>
            {s.body && <p className="ps-body">{s.body}</p>}
          </Reveal>
          {s.image && (
            <Reveal>
              <div className="ps-photo">
                <img src={s.image} alt="" />
              </div>
            </Reveal>
          )}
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
        </section>
      )
    case 'steps':
      return (
        <section className="ps ps-steps">
          <Reveal>
            <p className="ps-kicker">{s.kicker}</p>
            <h2 className="ps-title">{s.title}</h2>
            {s.body && <p className="ps-body">{s.body}</p>}
          </Reveal>
          {s.image && (
            <Reveal>
              <div className="ps-photo big">
                <img src={s.image} alt="" />
              </div>
            </Reveal>
          )}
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
        </section>
      )
    case 'cards5':
      return (
        <section className="ps ps-cards5">
          <Reveal>
            <p className="ps-kicker">{s.kicker}</p>
            {s.titleEn && <p className="ps-title-en">{s.titleEn}</p>}
            <h2 className="ps-title">{s.title}</h2>
            {s.body && <p className="ps-body">{s.body}</p>}
          </Reveal>
          <div className="ps-cards5">
            {s.cards.map((c, j) => (
              <Reveal key={c.en || j} delay={j * 90}>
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
        </section>
      )
    case 'team':
      return (
        <section className="ps ps-team">
          <Reveal>
            <p className="ps-kicker">{s.kicker}</p>
            <h2 className="ps-title">{s.title}</h2>
          </Reveal>
          <div className="doctors">
            {((t.pages && t.pages.clinic && t.pages.clinic.doctors) || t.doctors || []).map((d) => (
              <div className="doctor" key={d.name}>
                <div className="doctor-photo lg">
                  <img
                    src={d.photo}
                    alt={d.name}
                    onError={(e) => (e.currentTarget.parentElement.style.display = 'none')}
                  />
                </div>
                <div className="doctor-info">
                  <p className="doctor-name">
                    {d.name} <span className="doctor-role">{d.title}</span>
                  </p>
                  {d.quote && <p className="doctor-quote">“{d.quote}”</p>}
                  <ul className="doctor-history">
                    {(d.history || []).map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
          {linkBtn}
        </section>
      )
    default:
      return null
  }
}
