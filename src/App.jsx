import { Routes, Route, useLocation } from 'react-router-dom'
import { detectLang, CONTENT } from './i18n.js'
import { useEffect } from 'react'
import shian from './data/shian.json'
import videos from './data/videos.json'
import popups from './data/popups.json'
import Header from './components/Header.jsx'
import SectionBlock from './components/SectionBlock.jsx'
import PromoSection from './components/PromoSection.jsx'
import YouTube from './components/YouTube.jsx'
import Visit from './components/Visit.jsx'
import Footer from './components/Footer.jsx'
import BottomBar from './components/BottomBar.jsx'
import Popup from './components/Popup.jsx'
import { ShianFlow, ShianPage } from './components/ShianFlow.jsx'
import WartPage from './pages/WartPage.jsx'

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
        <Route path="/lifting" element={<ShianPage t={t} images={shian.lifting} altPrefix="리프팅" />} />
        <Route path="/wart" element={<WartPage t={t} />} />
        <Route path="/recovery" element={<ShianPage t={t} images={shian.recovery} altPrefix="새살" />} />
        <Route path="/clinic" element={<ShianPage t={t} images={shian.clinic} altPrefix="클리닉" />} />
        <Route path="*" element={<Home t={t} lang={lang} />} />
      </Routes>
      <Footer t={t} />
      <BottomBar t={t} />
      <Popup popups={popups.popups} />
    </>
  )
}
