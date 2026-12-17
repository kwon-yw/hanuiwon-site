/** 진행 중인 이벤트 — 가격 카드(시안 이미지) 3장, 클릭 시 카톡 문의 */
export default function PromoSection({ t, id }) {
  const p = t.promo
  if (!p || !p.cards) return null
  return (
    <section className="section" id={id}>
      <div className="wrap">
        <h2 className="page-h2">{p.title}</h2>
        <div className="promo-cards">
          {p.cards.map((src) => (
            <a className="promo-card" key={src} href={t.links.consult} target="_blank" rel="noopener">
              <img src={src} alt={p.title} loading="lazy" />
            </a>
          ))}
        </div>
        <p className="promo-note">{p.note}</p>
        <div className="page-cta">
          <a className="btn btn-primary" href={t.links.consult} target="_blank" rel="noopener">
            {p.cta}
          </a>
        </div>
      </div>
    </section>
  )
}
