import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { LANG_CODES, LANG_NAMES, LOCALES } from '../i18n.js'
import { scrollToSelector } from '../utils.js'

const MENU = [
  { to: '/lifting', key: 'lifting' },
  { to: '/wart', key: 'wart' },
  { to: '/recovery', key: 'recovery' },
  { to: '/clinic', key: 'clinic' },
]

function LangDropdown({ lang, onLang }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    const close = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('click', close)
    return () => document.removeEventListener('click', close)
  }, [])
  return (
    <div className="lang-dd" ref={ref}>
      <button type="button" className="lang-dd-btn" onClick={() => setOpen(!open)} aria-expanded={open}>
        {LANG_CODES[lang]} <span aria-hidden="true">▾</span>
      </button>
      {open && (
        <div className="lang-dd-menu" role="menu">
          {Object.keys(LANG_CODES).map((code) => (
            <button
              key={code}
              type="button"
              role="menuitem"
              className={code === lang ? 'on' : ''}
              onClick={() => {
                setOpen(false)
                onLang(code)
              }}
            >
              <b>{LANG_CODES[code]}</b> {LANG_NAMES[code]}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Header({ t, lang, onLang }) {
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" to="/" aria-label="홈">
          <img className="brand-logo" src="images/logo.svg" alt="로담한의원" />
          <span className="brand-divider" aria-hidden="true" />
          <span className="brand-name">{t.brand.name}</span>
        </Link>
        <nav className="main-nav" aria-label="주 메뉴">
          {MENU.map((m) => (
            <NavLink key={m.to} to={m.to} className={({ isActive }) => (isActive ? 'on' : '')}>
              {t.nav[m.key]}
            </NavLink>
          ))}
        </nav>
        <div className="header-actions">
          <LangDropdown lang={lang} onLang={onLang} />
        </div>
      </div>
    </header>
  )
}
