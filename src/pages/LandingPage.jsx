import Header from '../components/sections/Header'
import Hero from '../components/sections/Hero'
import Problema from '../components/sections/Problema'
import Solucion from '../components/sections/Solucion'
import Beneficios from '../components/sections/Beneficios'
import Indicadores from '../components/sections/Indicadores'
import CTA from '../components/sections/CTA'
import Footer from '../components/sections/Footer'

const LandingPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Problema />
        <Solucion />
        <Beneficios />
        <Indicadores />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}

export default LandingPage
