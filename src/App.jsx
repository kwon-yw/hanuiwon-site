import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { detectLang, CONTENT } from './i18n.js'
import videos from './data/videos.json'
import popups from './data/popups.json'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Intro from './components/Intro.jsx'
import Services from './components/Services.jsx'
import Events from './components/Events.jsx'
import YouTube from './components/YouTube.jsx'
import Visit from './components/Visit.jsx'
import Footer from './components/Footer.jsx'
import QuickFloat from './components/QuickFloat.jsx'
import Popup from './components/Popup.jsx'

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
      <Header t={t} lang={lang} />
      <main>
        <Hero t={t} />
        <Intro t={t} />
        <Services t={t} />
        <Events t={t} lang={lang} popups={popups.popups} />
        <YouTube t={t} lang={lang} videos={videos.videos} />
        <Visit t={t} />
      </main>
      <Footer t={t} />
      <QuickFloat t={t} />
      <Popup popups={popups.popups} />
    </>
  )
}
