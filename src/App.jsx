import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Services from './components/Services'
import Experience from './components/Experience'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Location from './components/Location'
import Booking from './components/Booking'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Marquee />
      <main>
        <Services />
        <Experience />
        <Gallery />
        <Testimonials />
        <Location />
        <Booking />
      </main>
      <Footer />
    </>
  )
}
