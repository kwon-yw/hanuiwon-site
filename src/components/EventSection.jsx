import Reveal from './Reveal.jsx'

/** 이벤트 섹션 — events.json 계열 데이터(kicker·title·note·moreLabel·cards)를 렌더.
    카드별 wasPrice(정가 취소선)가 있으면 가격 위에 취소선으로 표시. */
export default function EventSection({ event, t }) {
  const ev = event
  if (!ev || !ev.cards || ev.cards.length === 0) return null
  return (
    <section className="ps ps-event">
      <div className="wrap-inner">
        <Reveal>
          <p className="ps-kicker">{ev.kicker}</p>
          <h2 className="ps-title">{ev.title}</h2>
        </Reveal>
        <div className="ev-grid">
          {ev.cards.map((c, j) => (
            <Reveal key={j} delay={j * 110} className="ev-reveal">
              <div className="ev-card">
                <div className="ev-photo">
                  <img src={c.image} alt={c.title} loading="lazy" />
                </div>
                <p className="ev-badge">{c.badge}</p>
                <h3 className="ev-title">{c.title}</h3>
                <p className="ev-sub">{c.sub}</p>
                {c.wasPrice && (
                  <p className="ev-was">
                    <del>{c.wasPrice}</del>
                  </p>
                )}
                <p className="ev-price">
                  {c.price}
                  <span>{c.unit}</span>
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="ev-note">{ev.note}</p>
        <Reveal>
          <a className="btn btn-dark ev-more" href={t.links.consult} target="_blank" rel="noopener">
            {ev.moreLabel}
          </a>
        </Reveal>
      </div>
    </section>
  )
}
