export default function Intro({ t }) {
  return (
    <section className="section" id="intro">
      <div className="wrap two-col">
        <div className="intro-copy">
          <h2>{t.intro.title}</h2>
          <p>{t.intro.p1}</p>
          <p>{t.intro.p2}</p>
          <div className="doctor">
            <div className="doctor-photo">
              <img src="/images/doctor.jpg" alt="" loading="lazy" onError={(e) => e.currentTarget.remove()} />
            </div>
            <div className="doctor-info">
              <p className="doctor-name">{t.doctor.name}</p>
              <p className="doctor-title">{t.doctor.title}</p>
              <p className="doctor-bio">{t.doctor.bio}</p>
            </div>
          </div>
        </div>
        <div className="intro-photo">
          <img src="/images/intro.jpg" alt="" loading="lazy" onError={(e) => e.currentTarget.remove()} />
        </div>
      </div>
    </section>
  )
}
