import { useState, useEffect, useRef } from 'react';
import faqData from '../data/faq';

export default function FAQ() {
  const [activeId, setActiveId] = useState(null);
  const sectionRef = useRef(null);

  const toggle = (id) => setActiveId(prev => (prev === id ? null : id));

  // Self-manage reveal for FAQ items so toggling active doesn't break animation
  useEffect(() => {
    if (!sectionRef.current) return;
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); }
      }),
      { threshold: 0.08 }
    );
    sectionRef.current.querySelectorAll('.reveal').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="faq" className="section" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title reveal">
          Preguntas <span className="gradient-text">Frecuentes</span>
        </h2>
        <p className="section-subtitle reveal">
          Respuestas rápidas a las dudas más comunes sobre envíos y pagos
        </p>
        <div id="faq-list" className="faq-list">
          {faqData.map((f, i) => {
            const isActive = activeId === f.id;
            return (
              /* Wrapper reveal-only: nunca cambia className después del mount */
              <div
                key={f.id}
                className="faq-item reveal"
                style={{ '--delay': `${(i * 0.05).toFixed(2)}s` }}
                data-active={isActive ? 'true' : 'false'}
              >
                <button
                  className="faq-question"
                  onClick={() => toggle(f.id)}
                  style={{ color: isActive ? 'var(--clr-primary)' : undefined }}
                >
                  {f.pregunta}
                  <svg
                    className="faq-chevron"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    style={{ transform: isActive ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s ease' }}
                  >
                    <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </button>
                <div
                  className="faq-answer"
                  style={{ maxHeight: isActive ? '300px' : '0' }}
                >
                  <div className="faq-answer-inner">{f.respuesta}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
