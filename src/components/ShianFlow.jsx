import Reveal from './Reveal.jsx'

/** 예시 완성본(시안) 이미지를 순서대로 배치하는 페이지 본문 */
export function ShianFlow({ images, altPrefix }) {
  return (
    <div className="shian-flow">
      {images.map((im, i) => (
        <Reveal key={im.src} delay={0}>
          <img src={im.src} width={im.w} height={im.h} alt={`${altPrefix} ${i + 1}`} />
        </Reveal>
      ))}
    </div>
  )
}

export function ShianPage({ t, images, altPrefix }) {
  return (
    <main className="page">
      <ShianFlow images={images} altPrefix={altPrefix} />
      <div className="page-cta" style={{ paddingBottom: 24 }}>
        <a className="btn btn-primary" href={t.links.consult} target="_blank" rel="noopener">
          {t.nav.consult}
        </a>
      </div>
    </main>
  )
}
