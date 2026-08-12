import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { CompanyLogos } from './components/sections/CompanyLogos'
import { Compare } from './components/sections/Compare'
import { Contact } from './components/sections/Contact'
import { FAQ } from './components/sections/FAQ'
import { FinalCTA } from './components/sections/FinalCTA'
import { Hero } from './components/sections/Hero'
import { Integrations } from './components/sections/Integrations'
import { Pricing } from './components/sections/Pricing'
import { Process } from './components/sections/Process'
import { Results } from './components/sections/Results'
import { Roadmap } from './components/sections/Roadmap'
import { Roles } from './components/sections/Roles'
import { Security } from './components/sections/Security'
import { UseCases } from './components/sections/UseCases'
import { useScrollReveal } from './hooks/useScrollReveal'

export default function App() {
  useScrollReveal()

  return <>
    <Header />
    <main>
      <Hero />
      <CompanyLogos />
      <Process />
      <UseCases />
      <Integrations />
      <Compare />
      <Roles />
      <Security />
      <Results />
      <Roadmap />
      <Pricing />
      <FAQ />
      <Contact />
      <FinalCTA />
    </main>
    <Footer />
  </>
}
