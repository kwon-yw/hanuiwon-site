import { Link } from 'react-router-dom'
import { scrollToSelector } from '../utils.js'

const SECTIONS = ['intro', 'clinic', 'events', 'youtube']

export default function Header({ t, lang }) {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link className="brand" to="/" aria-label="홈">
          <span className="brand-short">{t.brand.short}</span>
          <span className="brand-name">{t.brand.name}</span>
        </Link>
        <nav className="main-nav" aria-label="주 메뉴">
          {SECTIONS.map((id) => (
            <button key={id} type="button" onClick={() => scrollToSelector('#' + id)}>
              {t.nav[id]}
            </button>
          ))}
        </nav>
        <div className="header-actions">
          <div className="lang-switch" role="group" aria-label="언어 선택">
            <Link to="/" className={lang === 'ko' ? 'active' : ''}>한</Link>
            <Link to="/zh" className={lang === 'zh' ? 'active' : ''}>中</Link>
            <Link to="/ja" className={lang === 'ja' ? 'active' : ''}>日</Link>
          </div>
          <a className="btn btn-primary btn-sm" href={t.links.consult} target="_blank" rel="noopener">
            {t.nav.consult}
          </a>
        </div>
      </div>
    </header>
  )
}
