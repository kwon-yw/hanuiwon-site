import { Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import { initLang, writeLangCookie, CONTENT } from './i18n.js'
import { useEffect, useState } from 'react'
import videos from './data/videos.json'
import events from './data/events.json'
import popups from './data/popups.json'
import Header from './components/Header.jsx'
import SectionBlock from './components/SectionBlock.jsx'
import PromoSection from './components/PromoSection.jsx'
import YouTube from './components/YouTube.jsx'
import Visit from './components/Visit.jsx'
import Footer from './components/Footer.jsx'
import BottomBar from './components/BottomBar.jsx'
import Popup from './components/Popup.jsx'
import EventPopup from './components/EventPopup.jsx'
import WartPage from './pages/WartPage.jsx'
import RecoveryPage from './pages/RecoveryPage.jsx'
import ClinicPage from './pages/ClinicPage.jsx'
import LiftingPage from './pages/LiftingPage.jsx'
import PrivacyPage from './pages/PrivacyPage.jsx'
import FeesPage from './pages/FeesPage.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function Home({ t, lang }) {
  return (
    <main className="silk-home">
      {(t.main?.sections || []).map((s, i) => (
        <SectionBlock key={i} s={s} t={t} event={events[lang] || events.ko} />
      ))}
      <YouTube t={t} lang={lang} videos={videos.videos} />
      <Visit t={t} />
    </main>
  )
}

export default function App() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [lang, setLang] = useState(() => initLang(window.location.pathname))
  const t = CONTENT[lang]

  useEffect(() => {
    document.title = t.meta.title
    document.documentElement.lang = lang
    const desc = document.querySelector('meta[name="description"]')
    if (desc) desc.setAttribute('content', t.meta.description)
  }, [lang, t])

  // 과거 언어 경로(/en·/zh·/ja)는 쿠키로 승격 후 홈으로 조용히 교체 — 언어는 경로가 아니라 쿠키가 소유
  useEffect(() => {
    const m = pathname.match(/^\/(en|zh|ja)(\/|$)/)
    if (m) {
      writeLangCookie(m[1])
      setLang(m[1])
      navigate('/', { replace: true })
    }
  }, [pathname, navigate])

  const changeLang = (code) => {
    if (code !== lang) {
      writeLangCookie(code)
      setLang(code)
    }
  }

  return (
    <>
      <ScrollToTop />
      <Header t={t} lang={lang} onLang={changeLang} />
      <Routes>
        <Route path="/" element={<Home t={t} lang={lang} />} />
        <Route path="/lifting" element={<LiftingPage t={t} />} />
        <Route path="/wart" element={<WartPage t={t} />} />
        <Route path="/recovery" element={<RecoveryPage t={t} />} />
        <Route path="/clinic" element={<ClinicPage t={t} />} />
        <Route path="/privacy" element={<PrivacyPage t={t} />} />
        <Route path="/fees" element={<FeesPage />} />
        <Route path="*" element={<Home t={t} lang={lang} />} />
      </Routes>
      <Footer t={t} />
      <BottomBar t={t} />
      <Popup popups={popups.popups} />
      <EventPopup event={events[lang] || events.ko} />
    </>
  )
}
