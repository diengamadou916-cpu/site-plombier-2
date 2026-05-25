import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Services from './components/Services'
import Emergency from './components/Emergency'
import BeforeAfter from './components/BeforeAfter'
import Reviews from './components/Reviews'
import Process from './components/Process'
import Contact from './components/Contact'
import WhatsAppButton from './components/WhatsAppButton'

export default function App() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <Emergency />
      <BeforeAfter />
      <Reviews />
      <Process />
      <Contact />
      <WhatsAppButton />
    </main>
  )
}
