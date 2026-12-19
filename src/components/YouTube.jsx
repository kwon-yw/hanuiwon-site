import { useState } from 'react'
import { fmtDate } from '../i18n.js'
import Reveal from './Reveal.jsx'

function Thumb({ src, alt }) {
  const [imgOk, setImgOk] = useState(Boolean(src))
  return (
    <div className="yt-thumb">
      {imgOk && <img src={src} alt={alt || ''} loading="lazy" onError={() => setImgOk(false)} />}
      <svg className="yt-play" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8 5.5v13l11-6.5z" />
      </svg>
    </div>
  )
}

/** 유튜브 섹션 — 썸네일 + 제목(세리프) + 소개글(크림 패널) + 날짜 */
export default function YouTube({ t, lang, videos }) {
  const y = t.youtube
  return (
    <section className="section" id="youtube">
      <div className="wrap">
        <Reveal>
          <p className="ps-kicker">{y.kicker}</p>
          <span className="ps-line ps-line-left" aria-hidden="true" />
          <h2 className="ps-title">{y.title}</h2>
          <p className="section-sub">{y.subtitle}</p>
        </Reveal>
        <div className="yt-grid">
          {videos.length === 0 && <p className="empty">{y.empty}</p>}
          {videos.map((v, i) => (
            <Reveal key={v.id} delay={(i % 3) * 110} className="yt-reveal">
              <a className="yt-card" href={v.url || '#'} target="_blank" rel="noopener">
                <Thumb src={v.thumbnail} alt={v.title} />
                <div className="yt-body">
                  <h3>{v.title}</h3>
                  {v.description && <p className="yt-desc">{v.description}</p>}
                  <time>{fmtDate(v.date, lang)}</time>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <a className="btn btn-ghost blog-more" href={t.links.youtube} target="_blank" rel="noopener">
            {y.more}
          </a>
        </Reveal>
      </div>
    </section>
  )
}
