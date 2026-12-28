import { useCallback, useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import { Culture, Events, Experience, Welcome } from './components/ExperienceSection.jsx'
import MenuSection from './components/MenuSection.jsx'
import MenuDrawer from './components/MenuDrawer.jsx'
import Gallery from './components/Gallery.jsx'
import Reviews from './components/Reviews.jsx'
import LocationSection from './components/LocationSection.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'
import { BUSINESS } from './data/business.js'
import { useReveal } from './hooks/useReveal.js'

export default function App() {
  const [menu, setMenu] = useState(null)
  const openMenu = useCallback((request) => setMenu(request), [])
  const openProduct = useCallback((product) => setMenu({ product, category: product.category }), [])
  useReveal()

  useEffect(() => {
    if (!BUSINESS.analytics) return
    const s = document.createElement('script')
    s.defer = true
    s.src = BUSINESS.analytics.src
    s.dataset.domain = BUSINESS.analytics.domain
    document.head.append(s)
  }, [])

  return (
    <>
      <a href="#contenido" className="skip">Saltar al contenido</a>
      <Header />
      <main>
        <Hero onOpenMenu={openMenu} onOpenProduct={openProduct} paused={Boolean(menu)} />
        <div id="contenido" tabIndex={-1} className="outline-none">
          <Welcome />
          <Experience onOpenMenu={openMenu} />
          <MenuSection onOpenMenu={openMenu} onOpenProduct={openProduct} />
          <Gallery />
          <Culture />
          <Events />
          <Reviews />
          <LocationSection />
        </div>
      </main>
      <Footer onOpenMenu={openMenu} />
      <WhatsAppButton />
      <MenuDrawer request={menu} onClose={() => setMenu(null)} />
    </>
  )
}
