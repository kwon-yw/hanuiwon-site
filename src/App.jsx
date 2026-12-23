import { Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import { initLang, writeLangCookie, CONTENT } from './i18n.js'
import { statusOf, pickLang } from './utils.js'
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

/** 이벤트 데이터(events.json)를 언어별 문자열로 풀고, 기간(start~end) 지난 카드는 제외.
    섹션과 팝업이 반드시 같은 목록을 쓰도록 여기서 한 번만 계산한다. */
function visibleEvent(lang) {
  const cards = (events.cards || []).filter((c) => statusOf(c, new Date()) === 'active')
  const L = (v) => pickLang(v, lang)
  const card = (c) => ({
    ...c,
    badge: L(c.badge),
    title: L(c.title),
    sub: L(c.sub),
    price: L(c.price),
    unit: L(c.unit),
  })
  return {
    kicker: L(events.kicker),
    title: L(events.title),
    note: L(events.note),
    moreLabel: L(events.moreLabel),
    popupDone: L(events.popupDone),
    cards: cards.map(card),
  }
}

function Home({ t, event }) {
  return (
    <main className="silk-home">
      {(t.main?.sections || []).map((s, i) => (
        <SectionBlock key={i} s={s} t={t} event={event} />
      ))}
      <YouTube t={t} lang={t.lang} videos={videos.videos} />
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
        <Route path="/" element={<Home t={t} event={visibleEvent(lang)} />} />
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
      <EventPopup event={visibleEvent(lang)} />
    </>
  )
}
