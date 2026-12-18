export default function LiftingPage({ t }) {
  const p = t.pages.lifting
  return (
    <main className="page">
      <section className="page-hero">
        <div className="wrap">
          <p className="page-kicker">{p.kicker}</p>
          <h1>{p.title}</h1>
          <p className="page-sub">{p.subtitle}</p>
        </div>
        <div className="page-hero-img">
          <img src={p.image} alt="" />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="page-h2">{p.whyTitle}</h2>
          <p className="section-sub">{p.whySubtitle}</p>
          <div className="cards">
            {p.features.map((f) => (
              <article className="card" key={f.label}>
                <div className="card-img">
                  <img src={f.image} alt={f.name} />
                </div>
                <p className="card-label">{f.label}</p>
                <h3>{f.name}</h3>
                <p>{f.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="impact-band">
        <img src="images/treatments/handpieces.jpg" alt="" />
      </div>

      <section className="section">
        <div className="wrap story-split">
          <div className="story-img">
            <img src={p.lifting3.image} alt="" />
          </div>
          <div>
            <p className="card-label">{p.lifting3.label}</p>
            <h2 className="page-h2">{p.lifting3.name}</h2>
            <p className="card-tagline">{p.lifting3.tagline}</p>
            <p className="card-row"><strong>적용 부위</strong> {p.lifting3.areas}</p>
            <p className="card-row"><strong>기대 효과</strong> {p.lifting3.effect}</p>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap story-split">
          <div>
            <p className="card-label">{p.lifting4.label}</p>
            <h2 className="page-h2">{p.lifting4.name}</h2>
            <p className="card-tagline">{p.lifting4.tagline}</p>
            <p className="card-row"><strong>적용 부위</strong> {p.lifting4.areas}</p>
            <p className="card-row"><strong>기대 효과</strong> {p.lifting4.effect}</p>
          </div>
          <div className="story-img">
            <img src={p.lifting4.image} alt="" />
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <h2 className="page-h2">{p.exclusiveTitle}</h2>
          <p className="section-sub">{p.exclusiveSubtitle}</p>
          <div className="story-img mesh-img">
            <img src={p.meshImage} alt="" />
          </div>
          <ol className="steps">
            {p.exclusive.map((s) => (
              <li key={s.no}>
                <span className="step-no">{s.no}</span>
                <div>
                  <h3>{s.name}</h3>
                  <p>{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section alt">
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
