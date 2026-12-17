export default function Intro({ t }) {
  return (
    <section className="section" id="intro">
      <div className="wrap two-col">
        <div className="intro-copy">
          <h2>{t.intro.title}</h2>
          <p>{t.intro.p1}</p>
          <p>{t.intro.p2}</p>
          <div className="doctors">
            {(t.doctors || []).map((d) => (
              <div className="doctor" key={d.name}>
                <div className="doctor-photo">
                  <img src={d.photo} alt={d.name} loading="lazy" onError={(e) => e.currentTarget.remove()} />
                </div>
                <div className="doctor-info">
                  <p className="doctor-name">
                    {d.name} <span className="doctor-role">{d.title}</span>
                  </p>
                  <p className="doctor-bio">{d.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="intro-photo">
          <img src="images/intro.jpg" alt="" loading="lazy" onError={(e) => e.currentTarget.parentElement.style.display = 'none'} />
        </div>
      </div>
    </section>
  )
}
