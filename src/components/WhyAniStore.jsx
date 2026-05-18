const FEATURES = [
  { icon: '📦', label: 'Envío Rápido', desc: '3-7 días a todo el país.', delay: '0.1s' },
  { icon: '✅', label: 'Originales', desc: 'Licencia oficial garantizada.', delay: '0.2s' },
  { icon: '🏔️', label: 'La Paz', desc: 'Orgullosamente paceños.', delay: '0.3s' },
  { icon: '💬', label: 'WhatsApp', desc: 'Atención inmediata.', delay: '0.4s' },
];

export default function WhyAniStore() {
  return (
    <section id="porque" className="section why-section">
      <div className="container">
        <h2 className="section-title reveal">
          ¿Por qué <span className="gradient-text">AniStore</span>?
        </h2>
        <div className="features-grid">
          {FEATURES.map(f => (
            <div
              key={f.label}
              className="feature-card reveal"
              style={{ '--delay': f.delay }}
            >
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.label}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
