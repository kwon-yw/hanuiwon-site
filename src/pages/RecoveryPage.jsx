import SectionBlock from '../components/SectionBlock.jsx'

/** 새살RECOVERY 페이지 — 시안 1~6을 HTML 섹션으로 재구성 (오프닝·3단계 · 흉터유형 · CASE 01~03 · 추천) */
export default function RecoveryPage({ t }) {
  const r = t.pages.recovery
  const open = {
    type: 'recovery-open',
    title: r.title,
    subtitle: r.subtitle,
    processLabel: r.processTitle,
    cards: r.steps,
  }
  const scar = {
    type: 'scar-types',
    title: r.typesTitle,
    subtitle: r.typesSubtitle,
    cards: r.types,
  }
  const cases = (r.cases || []).map((c, i) => ({
    type: 'compare',
    badge: `BEFORE & AFTER · CASE 0${i + 1}`,
    title: c.title,
    caption: c.caption,
    photos: [
      { label: 'BEFORE', src: c.before },
      { label: 'AFTER', src: c.after },
    ],
  }))
  const recommend = {
    type: 'recommend',
    kicker: r.recommendedKicker,
    title: r.recommendedTitle,
    cards: r.recommended,
  }
  return (
    <main className="page">
      <SectionBlock s={open} t={t} />
      <SectionBlock s={scar} t={t} />
      {cases.map((c, i) => (
        <SectionBlock key={i} s={c} t={t} />
      ))}
      <SectionBlock s={recommend} t={t} />
      <div className="page-cta" style={{ paddingBottom: 28 }}>
        <a className="btn btn-primary" href={t.links.consult} target="_blank" rel="noopener">
          {r.cta}
        </a>
      </div>
    </main>
  )
}
