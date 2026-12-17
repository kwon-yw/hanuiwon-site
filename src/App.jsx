import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { detectLang, CONTENT } from './i18n.js'
import videos from './data/videos.json'
import popups from './data/popups.json'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import SectionBlock from './components/SectionBlock.jsx'
import YouTube from './components/YouTube.jsx'
import Visit from './components/Visit.jsx'
import Footer from './components/Footer.jsx'
import BottomBar from './components/BottomBar.jsx'
import Popup from './components/Popup.jsx'
import PromoSection from './components/PromoSection.jsx'
import LiftingPage from './pages/LiftingPage.jsx'
import WartPage from './pages/WartPage.jsx'
import RecoveryPage from './pages/RecoveryPage.jsx'
import ClinicPage from './pages/ClinicPage.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function Home({ t, lang }) {
  return (
    <main>
      <Hero t={t} />
      {(t.main?.sections || []).map((s, i) => (
        <SectionBlock key={i} s={s} t={t} />
      ))}
      <PromoSection t={t} id="event" />
      <YouTube t={t} lang={lang} videos={videos.videos} />
      <Visit t={t} />
    </main>
  )
}

export default function App() {
  const { pathname } = useLocation()
  const lang = detectLang(pathname)
  const t = CONTENT[lang]

  useEffect(() => {
    document.title = t.meta.title
    document.documentElement.lang = lang
    const desc = document.querySelector('meta[name="description"]')
    if (desc) desc.setAttribute('content', t.meta.description)
  }, [lang, t])

  return (
    <>
      <ScrollToTop />
      <Header t={t} lang={lang} />
      <Routes>
        <Route path="/" element={<Home t={t} lang={lang} />} />
        <Route path="/lifting" element={<LiftingPage t={t} lang={lang} />} />
        <Route path="/wart" element={<WartPage t={t} lang={lang} />} />
        <Route path="/recovery" element={<RecoveryPage t={t} lang={lang} />} />
        <Route path="/clinic" element={<ClinicPage t={t} lang={lang} />} />
        <Route path="*" element={<Home t={t} lang={lang} />} />
      </Routes>
      <Footer t={t} />
      <BottomBar t={t} />
      <Popup popups={popups.popups} />
    </>
  )
}
