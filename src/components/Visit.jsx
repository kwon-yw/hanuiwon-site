export default function Visit({ t }) {
  const phone = t.visit.phone
  return (
    <section className="section" id="visit">
      <div className="wrap visit-grid">
        <div className="visit-info">
          <h2>{t.visit.title}</h2>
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
          <p className="visit-line">
            <strong>{t.visit.phoneLabel}</strong>{' '}
            <a href={`tel:${phone.replace(/[^\d+]/g, '')}`}>{phone}</a>
          </p>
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
