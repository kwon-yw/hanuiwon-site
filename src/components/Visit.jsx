export default function Visit({ t }) {
  const parts = t.visit.phoneParts || []
  const phoneDisplay = parts.length ? parts.join(" - ") : ""
  const telHref = parts.length ? `tel:${parts.join("")}` : ""
  return (
    <section className="section" id="visit">
      <div className="wrap visit-grid">
        <div className="visit-info">
          <h2>{t.visit.title}</h2>
          <div className="visit-map">
            <img src="images/map-visit.jpg" alt={t.visit.address} loading="lazy" />
          </div>
          <h3 className="visit-sub">{t.visit.hoursTitle}</h3>
          <table className="hours">
            <tbody>
              {t.visit.hours.map((row) => (
                <tr key={row[0]}>
                  <td>{row[0]}</td>
                  <td>{row[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="visit-line">
            <strong>{t.visit.addressLabel}</strong> {t.visit.address}
          </p>
          {telHref && (
            <p className="visit-line">
              <strong>{t.visit.phoneLabel}</strong>{' '}
              <a className="visit-phone" href={telHref}>{phoneDisplay}</a>
            </p>
          )}
        </div>
        <div className="visit-cta">
          <p>{t.visit.ctaText}</p>
          <a className="btn btn-primary" href={t.links.consult} target="_blank" rel="noopener">
            {t.nav.consult}
          </a>
        </div>
      </div>
    </section>
  )
}
