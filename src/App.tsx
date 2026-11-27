import { About } from './sections/About'
import { Awareness } from './sections/Awareness'
import { Contact } from './sections/Contact'
import { Hero } from './sections/Hero'
import { PracticeAreas } from './sections/PracticeAreas'
import { Services } from './sections/Services'
import { WhyChooseUs } from './sections/WhyChooseUs'
import { FloatingWhatsApp, Footer, Navbar } from './components/SiteChrome'
import { siteContent } from './data/siteContent'

function App() {
  return (
    <>
      <a className="skip-link" href="#main">{siteContent.copy.skipToContent}</a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <PracticeAreas />
        <WhyChooseUs />
        <Awareness />
        <Services />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}

export default App
