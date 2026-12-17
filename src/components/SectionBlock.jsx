import Reveal from './Reveal.jsx'

/** 시안 섹션 렌더러 — statement / split / steps / cards5 / team */
export default function SectionBlock({ s, t }) {
  switch (s.type) {
    case 'statement':
      return (
        <section className={`story${s.bg === 'silk' ? ' story-silk' : ''}${s.dark ? ' dark' : ''}`}>
          <div className="wrap story-inner center">
            <Reveal>
              <p className="page-kicker">{s.kicker}</p>
              <h2 className="story-title">{s.title}</h2>
              {s.body && <p className="story-body">{s.body}</p>}
            </Reveal>
          </div>
        </section>
      )
    case 'split':
      return (
        <section className={`story story-split${s.flip ? ' flip' : ''}${s.dark ? ' dark' : ''}`}>
          <div className="story-img" aria-hidden="true">
            <img src={s.image} alt="" loading="lazy" />
          </div>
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
      )
    case 'steps':
      return (
        <section className={`story story-steps${s.image ? ' has-img' : ''}${s.dark ? ' dark' : ''}`}>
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
            <ol className="steps">
              {s.items.map((it, j) => (
                <li key={j}>
                  <Reveal delay={j * 130}>{it}</Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )
    case 'cards5':
      return (
        <section className={`story story-cards5${s.dark ? ' dark' : ''}`}>
          <div className="wrap">
            <Reveal>
              <p className="page-kicker">{s.kicker}</p>
              {s.titleEn && <p className="story-title-en">{s.titleEn}</p>}
              <h2 className="story-title">{s.title}</h2>
              {s.body && <p className="story-body">{s.body}</p>}
            </Reveal>
            <div className="cards5">
              {s.cards.map((c, j) => (
                <article className="card card5" key={c.en || j}>
                  <Reveal delay={j * 110}>
                    <div className="card-img">
                      <img src={c.image} alt={c.name} loading="lazy" />
                    </div>
                    <p className="card-label">
                      {String(j + 1).padStart(2, '0')} · {c.en}
                    </p>
                    <h3>{c.name}</h3>
                    <p>{c.desc}</p>
                  </Reveal>
                </article>
              ))}
            </div>
          </div>
        </section>
      )
    case 'team':
      return (
        <section className="story story-team">
          <div className="wrap story-inner center">
            <Reveal>
              <p className="page-kicker">{s.kicker}</p>
              <h2 className="story-title">{s.title}</h2>
            </Reveal>
          </div>
          <div className="wrap">
            <div className="doctors">
              {((t.pages && t.pages.clinic && t.pages.clinic.doctors) || t.doctors || []).map((d) => (
                <div className="doctor" key={d.name}>
                  <div className="doctor-photo lg">
                    <img
                      src={d.photo}
                      alt={d.name}
                      loading="lazy"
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
          </div>
        </section>
      )
    default:
      return null
  }
}
