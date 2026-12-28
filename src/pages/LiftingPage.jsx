import SectionBlock from '../components/SectionBlock.jsx'
import EventSection from '../components/EventSection.jsx'

/** LIFTING 페이지 — 시안 1~6을 HTML 섹션으로 재구성 (오프닝 · WHY ONDA · 풀블리드 · Shallow/Deep · 독점설계 · 추천) */
export default function LiftingPage({ t, event }) {
  const l = t.pages.lifting
  const open = {
    type: 'lifting-open',
    kicker: l.kicker,
    title: l.title,
    subtitle: l.subtitle,
    image: l.image,
  }
  const why = {
    type: 'why-onda',
    title: l.whyTitle,
    subtitle: l.whySubtitle,
    cards: l.features,
  }
  const photo = {
    type: 'full-photo',
    image: 'images/treatments/onda-handpiece.jpg',
    alt: l.duoTitle,
  }
  const shallow = {
    type: 'handpiece',
    label: l.lifting3.label,
    name: l.lifting3.name,
    tagline: l.lifting3.tagline,
    desc: l.lifting3.desc,
    rows: l.lifting3.rows,
    labels: l.lifting3.labels,
    image: l.lifting3.image,
    flip: false,
  }
  const deep = {
    type: 'handpiece',
    label: l.lifting4.label,
    name: l.lifting4.name,
    tagline: l.lifting4.tagline,
    rows: l.lifting4.rows,
    labels: l.lifting4.labels,
    image: l.lifting4.image,
    flip: true,
  }
  const exclusive = {
    type: 'exclusive',
    kicker: l.exclusiveKicker,
    title: l.exclusiveTitle,
    subtitle: l.exclusiveSubtitle,
    steps: l.exclusive,
    labels: l.exclusiveLabels,
    image: l.exclusiveImage,
  }
  const recommend = {
    type: 'recommend',
    kicker: 'RECOMMENDED FOR',
    title: l.recommendedTitle,
    cards: l.recommended,
  }
  const compare = { type: 'compare', ...l.compare }
  const blocks = [open, why, photo, shallow, deep, exclusive, recommend, compare]
  return (
    <main className="page">
      {blocks.map((s, i) => (
        <SectionBlock key={i} s={s} t={t} />
      ))}
      <EventSection event={event} t={t} />
      <div className="page-cta" style={{ paddingBottom: 28 }}>
        <a className="btn btn-primary" href={t.links.consult} target="_blank" rel="noopener">
          {l.cta}
        </a>
      </div>
    </main>
  )
}
