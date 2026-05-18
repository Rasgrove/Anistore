import heroData from '../data/hero';

const CATEGORIES = [
  { icon: '📚', label: 'Manga', desc: 'Últimos lanzamientos y clásicos del manga japonés', gradient: 'linear-gradient(135deg,#ff2d75,#ff6b9d)', delay: '0.1s' },
  { icon: '🗡️', label: 'Figuras', desc: 'Figuras detalladas de tus personajes favoritos', gradient: 'linear-gradient(135deg,#9d4edd,#6930c3)', delay: '0.2s' },
  { icon: '🧸', label: 'Fumos', desc: 'Las adorables fumos que todo fan necesita', gradient: 'linear-gradient(135deg,#00e5ff,#0077b6)', delay: '0.3s' },
  { icon: '🐻', label: 'Peluches', desc: 'Peluches suaves y tiernos de personajes anime', gradient: 'linear-gradient(135deg,#ff6b9d,#ff9e6d)', delay: '0.4s' },
  { icon: '✨', label: 'Accesorios', desc: 'Llaveros, posters, pins y mucho más', gradient: 'linear-gradient(135deg,#ffe66d,#f4a261)', delay: '0.5s' },
];

export default function Categories() {
  return (
    <section id="categorias" className="section categories">
      <div className="container">
        <h2 className="section-title reveal">
          Nuestras <span className="gradient-text">Categorías</span>
        </h2>
        <p id="cat-intro" className="section-subtitle reveal">
          {heroData.introCategorias}
        </p>
        <div className="categories-grid">
          {CATEGORIES.map(cat => (
            <a
              key={cat.label}
              href="#productos"
              className="category-card reveal"
              style={{ '--delay': cat.delay }}
            >
              <div className="category-icon" style={{ '--cat-gradient': cat.gradient }}>
                {cat.icon}
              </div>
              <h3>{cat.label}</h3>
              <p>{cat.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
