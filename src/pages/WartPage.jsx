import SectionBlock from '../components/SectionBlock.jsx'
import EventSection from '../components/EventSection.jsx'
import Reveal from '../components/Reveal.jsx'

/** 편평사마귀 페이지 — 시안 1~4를 HTML 섹션으로 재구성 (리드 · CLEAR REMOVAL · CLEAR DEFENSE · BEFORE & AFTER) */
export default function WartPage({ t, event }) {
  const w = t.pages.wart
  const laser = {
    type: 'laser2',
    kicker: w.laserKicker,
    title: w.laserTitle,
    subtitle: w.laserSubtitle,
    featureLabel: w.featureLabel,
    suitLabel: w.suitLabel,
    banner: w.laserNote,
    cards: w.lasers,
  }
  const care = {
    type: 'defense3',
    kicker: w.careKicker,
    title: w.careTitle,
    subtitle: w.careSubtitle,
    cards: w.care,
  }
  const compare = { type: 'compare', ...w.compare }
  const compare2 = { type: 'compare', ...w.compare2 }
  return (
    <main className="page">
      <section className="ps ps-split">
        <div className="ps-grid">
          <Reveal className="ps-photo-wrap">
            <div className="ps-photo big tall">
              <img src="images/treatments/wart-cheek.png" alt="편평사마귀가 보이는 볼 부위 확대" />
            </div>
          </Reveal>
          <div className="ps-copy">
            <Reveal>
              <p className="ps-kicker">{w.kicker}</p>
              <h2 className="ps-title">{w.title}</h2>
              <p className="ps-body">{w.subtitle}</p>
              <div className="fact-table">
                {w.facts.map((f) => (
                  <div className="fact-row" key={f.no}>
                    <span className="fact-no">{f.no}</span>
                    <strong>{f.label}</strong>
                    <span>{f.desc}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <SectionBlock s={laser} t={t} />
      <SectionBlock s={care} t={t} />
      <SectionBlock s={compare} t={t} />
      <SectionBlock s={compare2} t={t} />
      <EventSection event={event} t={t} />
      <div className="page-cta" style={{ paddingBottom: 28 }}>
        <a className="btn btn-primary" href={t.links.consult} target="_blank" rel="noopener">
          {w.cta}
        </a>
      </div>
    </main>
  )
}
