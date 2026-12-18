export default function RecoveryPage({ t }) {
  const p = t.pages.recovery
  return (
    <main className="page">
      <section className="page-hero">
        <div className="wrap">
          <p className="page-kicker">{p.kicker}</p>
          <h1>{p.title}</h1>
          <p className="page-sub">{p.subtitle}</p>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <h2 className="page-h2">{p.processTitle}</h2>
          <div className="cards">
            {p.steps.map((s) => (
              <article className="card" key={s.label}>
                <div className="card-img">
                  <img src={s.image} alt={s.name} />
                </div>
                <p className="card-label">{s.label}</p>
                <h3>{s.name}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="page-h2">{p.typesTitle}</h2>
          <p className="section-sub">{p.typesSubtitle}</p>
          <div className="cards">
            {p.types.map((ty) => (
              <article className="card" key={ty.name}>
                <div className="card-img">
                  <img src={ty.image} alt={ty.name} />
                </div>
                <h3>{ty.name}</h3>
                <p className="card-tagline">{ty.shape}</p>
                <p>{ty.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="page-h2">BEFORE &amp; AFTER</h2>
          <div className="cases">
            {p.cases.map((c) => (
              <article className="case-card" key={c.title}>
                <div className="case-pair">
                  <figure>
                    <img src={c.before} alt="" />
                    <figcaption>BEFORE</figcaption>
                  </figure>
                  <figure>
                    <img src={c.after} alt="" />
                    <figcaption>AFTER</figcaption>
                  </figure>
                </div>
                <h3>{c.title}</h3>
                <p>{c.caption}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <h2 className="page-h2">{p.complexTitle}</h2>
          <p className="section-sub">{p.complexSubtitle}</p>
          <div className="cards">
            {p.complex.map((c) => (
              <article className="card" key={c.en}>
                <div className="card-img">
                  <img src={c.image} alt={c.name} />
                </div>
                <p className="card-label">{c.en}</p>
                <h3>{c.name}</h3>
                <p>{c.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="page-h2">{p.recommendedTitle}</h2>
          <div className="rec-grid">
            {p.recommended.map((r, i) => (
              <p className="rec-item" key={i}>{String(i + 1).padStart(2, '0')} · {r}</p>
            ))}
          </div>
          <div className="page-cta">
            <a className="btn btn-primary" href={t.links.consult} target="_blank" rel="noopener">{p.cta}</a>
          </div>
        </div>
      </section>
    </main>
  )
}
