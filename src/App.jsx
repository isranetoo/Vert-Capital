
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import WhyUs from './components/WhyUs'
import FeatureShowcase from './components/FeatureShowcase'
import Steps from './components/Steps'
import FAQ from './components/FAQ'
import Testimonial from './components/Testimonial'
import CTA from './components/CTA'
import Footer from './components/Footer'


export default function App() {
  return (
    <div className="relative overflow-hidden bg-gray-900 text-white min-h-screen">
      {/* Glow de fundo premium */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-teal/20 blur-3xl" />
        <div className="absolute top-1/3 right-0 h-96 w-96 rounded-full bg-mint/10 blur-3xl" />
        {/* Ornamentos extras podem ser adicionados aqui */}
      </div>

      <Navbar />
      <Hero />
      <Services />
      <WhyUs />
      <FeatureShowcase />
      <Steps />
      <FAQ />
      <Testimonial />
      <CTA />
      <Footer />
    </div>
  )
}
