import { useState } from 'react'
import { fmtDate } from '../i18n.js'

function Thumb({ src, alt }) {
  const [imgOk, setImgOk] = useState(Boolean(src))
  return (
    <div className="blog-thumb">
      {imgOk && <img src={src} alt={alt || ''} loading="lazy" onError={() => setImgOk(false)} />}
    </div>
  )
}

export default function Blog({ t, lang, posts }) {
  return (
    <section className="section alt" id="blog">
      <div className="wrap">
        <h2>{t.blog.title}</h2>
        <p className="section-sub">{t.blog.subtitle}</p>
        <div className="blog-grid">
          {posts.length === 0 && <p className="empty">{t.blog.empty}</p>}
          {posts.map((p) => (
            <a className="blog-card" key={p.id} href={p.url || '#'} target="_blank" rel="noopener">
              <Thumb src={p.thumbnail} alt={p.title} />
              <h3>{p.title}</h3>
              <time>{fmtDate(p.date, lang)}</time>
            </a>
          ))}
        </div>
        <a className="btn btn-ghost blog-more" href={t.links.blog} target="_blank" rel="noopener">
          {t.blog.more}
        </a>
      </div>
    </section>
  )
}
