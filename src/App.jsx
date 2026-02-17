import { useRef } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import About from './pages/About';
import Workshops from './pages/Workshops';
import Artist from './pages/Artist';
import Gallery from './pages/Gallery';
import Events from './pages/Events';
import Testimonials from './pages/Testimonials';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';

import SEO from './components/SEO';

function App() {
  return (
    <div className="app-container">
      <SEO
        title="Home"
        description="Organic Strokes by Indu Rao - Premium Henna Art & Workshops in Chennai. Book custom mehndi designs or learn the art from a professional."
      />
      <Navbar />
      <main>
        <section id="home">
          <Hero />
        </section>
        <section id="about">
          <About />
        </section>
        <section id="services"> {/* Grouping Workshops and Events under Services conceptually, or separating them */}
          <Workshops />
        </section>
        <section id="artist">
          <Artist />
        </section>
        <section id="events">
          <Events />
        </section>
        <section id="gallery">
          <Gallery />
        </section>
        <section id="testimonials">
          <Testimonials />
        </section>
        <section id="faq">
          <FAQ />
        </section>
        <section id="contact">
          <Contact />
        </section>
      </main>
      <Footer />
      <a
        href="https://wa.me/917200643963"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Chat on WhatsApp"
      >
        <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" width="30" height="30" />
      </a>
    </div>
  );
}

export default App;
