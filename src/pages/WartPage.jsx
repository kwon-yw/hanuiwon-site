export default function WartPage({ t }) {
  const p = t.pages.wart
  return (
    <main className="page">
      <section className="page-hero split">
        <div className="page-hero-img tall">
          <img src={p.image} alt="" />
        </div>
        <div className="wrap page-hero-copy">
          <p className="page-kicker">{p.kicker}</p>
          <h1>{p.title}</h1>
          <p className="page-sub">{p.subtitle}</p>
          <div className="fact-table">
            {p.facts.map((f) => (
              <div className="fact-row" key={f.no}>
                <span className="fact-no">{f.no}</span>
                <strong>{f.label}</strong>
                <span>{f.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="page-h2">{p.laserTitle}</h2>
          <p className="section-sub">{p.laserSubtitle}</p>
          <div className="cards duo">
            {p.lasers.map((l) => (
              <article className="card" key={l.name}>
                <div className="card-img circle">
                  <img src={l.image} alt={l.name} loading="lazy" />
                </div>
                <p className="card-label">{l.badge}</p>
                <h3>{l.name}</h3>
                <p>{l.desc}</p>
                <p className="card-row"><strong>핵심 특징</strong> {l.feature}</p>
                <p className="card-row"><strong>적합 병변</strong> {l.fit}</p>
              </article>
            ))}
          </div>
          <p className="note-bar">{p.laserNote}</p>
        </div>
      </section>

      <section className="section alt dark">
        <div className="wrap">
          <h2 className="page-h2">{p.careTitle}</h2>
          <p className="section-sub">{p.careSubtitle}</p>
          <div className="cards">
            {p.care.map((c) => (
              <article className="card" key={c.name}>
                <div className="card-img">
                  <img src={c.image} alt={c.name} loading="lazy" />
                </div>
                <p className="card-label">{c.badge}</p>
                <h3>{c.name}</h3>
                <p>{c.desc}</p>
              </article>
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
