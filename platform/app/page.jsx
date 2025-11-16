import Hero from '../sections/Hero'
import Services from '../sections/Services'
import About from '../sections/About'
import Contact from '../sections/Contact'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <About />
      <Contact />
      <Footer />
    </main>
  )
}