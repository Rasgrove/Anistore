import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Categories from './components/Categories';
import WhyAniStore from './components/WhyAniStore';
import Testimonial from './components/Testimonial';
import MangaCatalog from './components/MangaCatalog';
import Products from './components/Products';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

function RevealObserver() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('revealed');
          obs.unobserve(e.target);
        }
      }),
      { threshold: 0.08 }
    );
    // Re-observe on each render to catch new .reveal elements
    const attach = () => {
      document.querySelectorAll('.reveal:not(.revealed)').forEach(el => obs.observe(el));
    };
    attach();
    // Small timeout to catch elements rendered after initial mount
    const t = setTimeout(attach, 200);
    return () => { obs.disconnect(); clearTimeout(t); };
  }, []);

  return null;
}

export default function App() {
  return (
    <>
      <RevealObserver />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Categories />
        <WhyAniStore />
        <Products />
        <Testimonial />
        <MangaCatalog />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
