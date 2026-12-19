import Reveal from '../components/Reveal.jsx'
import { ShianFlow } from '../components/ShianFlow.jsx'
import shian from '../data/shian.json'

/** 편평사마귀 페이지 — 증상 사진 + 진단 표 (시안 1) + 시안 2~4 플로우 */
export default function WartPage({ t }) {
  const w = t.pages.wart
  return (
    <main className="page">
      <section className="ps ps-split">
        <div className="ps-grid">
          <Reveal className="ps-photo-wrap">
            <div className="ps-photo big">
              <img src="images/cutouts/wart1-t.png" alt="" />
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
      <ShianFlow images={shian.wart.slice(1)} altPrefix="편평사마귀" />
      <div className="page-cta" style={{ paddingBottom: 28 }}>
        <a className="btn btn-primary" href={t.links.consult} target="_blank" rel="noopener">
          {t.nav.consult}
        </a>
      </div>
    </main>
  )
}
