import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import NovaAssistant from './components/NovaAssistant'
import Hero from './sections/Hero'
import About from './sections/About'
import Team from './sections/Team'
import ProblemSolution from './sections/ProblemSolution'
import Services from './sections/Services'
import Showcases from './sections/Showcases'
import Industries from './sections/Industries'
import Projects from './sections/Projects'
import Gallery from './sections/Gallery'
import Process from './sections/Process'
import Pricing from './sections/Pricing'
import WhyAbhinova from './sections/WhyAbhinova'
import Technology from './sections/Technology'
import Testimonials from './sections/Testimonials'
import GlobalReach from './sections/GlobalReach'
import Faq from './sections/Faq'
import QuoteCalculator from './sections/QuoteCalculator'
import Contact from './sections/Contact'
import FinalCta from './sections/FinalCta'
import { CurrencyProvider } from './context/CurrencyContext'

export default function App() {
  return (
    <CurrencyProvider>
      <div className="min-h-screen overflow-x-clip bg-white font-sans text-navy-900">
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-royal-500 focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <Navbar />
        <main>
          <Hero />
          <About />
          <Team />
          <ProblemSolution />
          <Services />
          <Showcases />
          <Industries />
          <Projects />
          <Gallery />
          <Process />
          <Pricing />
          <WhyAbhinova />
          <Technology />
          <Testimonials />
          <GlobalReach />
          <Faq />
          <QuoteCalculator />
          <Contact />
          <FinalCta />
        </main>
        <Footer />
        <WhatsAppButton />
        <NovaAssistant />
      </div>
    </CurrencyProvider>
  )
}