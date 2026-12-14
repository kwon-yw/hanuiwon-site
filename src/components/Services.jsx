export default function Services({ t }) {
  return (
    <section className="section alt" id="clinic">
      <div className="wrap">
        <h2>{t.services.title}</h2>
        <p className="section-sub">{t.services.subtitle}</p>
        <div className="cards">
          {t.services.items.map((s) => (
            <article className="card" key={s.name}>
              <h3>{s.name}</h3>
              <p>{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
