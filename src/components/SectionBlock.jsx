import Reveal from './Reveal.jsx'

export default function SectionBlock({ s, t }) {
  switch (s.type) {
    case 'statement':
      return (
        <section className={`story${s.bg === 'silk' ? ' story-silk' : ''}${s.dark ? ' dark' : ''}`}>
          <div className="wrap story-inner center">
            <R>
              <p className="page-kicker">{s.kicker}</p>
              <h2 className="story-title">{s.title}</h2>
              {s.body && <p className="story-body">{s.body}</p>}
            </R>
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
            <R>
              <p className="page-kicker">{s.kicker}</p>
              <h2 className="story-title">{s.title}</h2>
              {s.body && <p className="story-body">{s.body}</p>}
            </R>
            {s.items && (
              <ul className="story-items">
                {s.items.map((it, j) => (
                  <li key={j}><R delay={j * 130}>{it}</R></li>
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
            <R>
              <p className="page-kicker">{s.kicker}</p>
              <h2 className="story-title">{s.title}</h2>
              {s.body && <p className="story-body">{s.body}</p>}
            </R>
            <ol className="steps">
              {s.items.map((it, j) => (
                <li key={j}><R delay={j * 130}>{it}</R></li>
              ))}
            </ol>
          </div>
        </section>
      )
    case 'cards5':
      return (
        <section className={`story story-cards5${s.dark ? ' dark' : ''}`}>
          <div className="wrap">
            <R>
              <p className="page-kicker">{s.kicker}</p>
              <h2 className="story-title">{s.title}</h2>
              {s.titleEn && <p className="story-title-en">{s.titleEn}</p>}
              {s.body && <p className="story-body">{s.body}</p>}
            </R>
            <div className="cards5">
              {s.cards.map((c, j) => (
                <article className="card card5" key={c.en || j}>
                  <R delay={j * 110}>
                    <div className="card-img">
                      <img src={c.image} alt={c.name} loading="lazy" />
                    </div>
                    <p className="card-label">{String(j + 1).padStart(2, '0')} · {c.en}</p>
                    <h3>{c.name}</h3>
                    <p>{c.desc}</p>
                  </R>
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
            <R>
              <p className="page-kicker">{s.kicker}</p>
              <h2 className="story-title">{s.title}</h2>
            </R>
          </div>
          <div className="wrap">
            <div className="doctors">
              {(t.doctors || []).map((d) => (
                <div className="doctor" key={d.name}>
                  <div className="doctor-photo lg">
                    <img src={d.photo} alt={d.name} loading="lazy" onError={(e) => (e.currentTarget.parentElement.style.display = 'none')} />
                  </div>
                  <div className="doctor-info">
                    <p className="doctor-name">{d.name} <span className="doctor-role">{d.title}</span></p>
                    <p className="doctor-quote">“{d.quote}”</p>
                    <ul className="doctor-history">{d.history.map((h) => <li key={h}>{h}</li>)}</ul>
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
