import SectionBlock from '../components/SectionBlock.jsx'
import Visit from '../components/Visit.jsx'

/** CLINIC 페이지 — 시안을 HTML 섹션으로 재구성 (소개 히어로 · 의료진 · 둘러보기 · 오시는 길) */
export default function ClinicPage({ t }) {
  const c = t.pages.clinic
  const hero = {
    type: 'clinic-hero',
    image: c.reception,
    kicker: c.kicker,
    title: c.title,
    subtitle: c.subtitle,
  }
  const doctors = {
    type: 'doctors',
    kicker: 'RODAM MEDICAL TEAM',
    title: c.doctorsTitle,
    subtitle: c.doctorsSubtitle,
    clinicLabel: c.clinicLabel,
    doctors: c.doctors,
  }
  const gallery = {
    type: 'gallery',
    kicker: c.galleryKicker,
    title: c.galleryTitle,
    images: c.gallery,
    altPrefix: c.galleryTitle,
  }
  return (
    <main className="page">
      <SectionBlock s={hero} t={t} />
      <SectionBlock s={doctors} t={t} />
      <SectionBlock s={gallery} t={t} />
      <div className="page-cta" style={{ paddingBottom: 28 }}>
        <a className="btn btn-primary" href={t.links.consult} target="_blank" rel="noopener">
          {c.cta}
        </a>
      </div>
      <Visit t={t} />
    </main>
  )
}
