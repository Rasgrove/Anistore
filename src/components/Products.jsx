import { useEffect, useRef } from 'react';
import productos from '../data/productos';

const TAG_CLASSES = {
  manga: 'tag-manga',
  figura: 'tag-figura',
  fumo: 'tag-fumo',
  peluche: 'tag-peluche',
};

export default function Products() {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('revealed');
          obs.unobserve(e.target);
        }
      }),
      { threshold: 0.1 }
    );
    containerRef.current.querySelectorAll('.reveal').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="productos" className="section">
      <div className="container">
        <h2 className="section-title reveal">
          Productos <span className="gradient-text">Destacados</span>
        </h2>
        <p className="section-subtitle reveal">
          Explora nuestra selección curada de merchandise anime original
        </p>
        <div id="products-container" className="products-grid" ref={containerRef}>
          {productos.map((p, i) => {
            const tagClass = TAG_CLASSES[(p.etiqueta || '').toLowerCase()] || 'tag-manga';
            return (
              <div
                key={p.id}
                className="product-card reveal"
                style={{ '--delay': `${(i * 0.05).toFixed(2)}s` }}
              >
                <div className="product-img-wrapper">
                  {p.imagen ? (
                    <img src={p.imagen} alt={p.nombre} loading="lazy" />
                  ) : (
                    <div className="product-no-img">📦</div>
                  )}
                  <span className={`product-tag ${tagClass}`}>{p.etiqueta || 'Nuevo'}</span>
                </div>
                <div className="product-info">
                  <h3>{p.nombre}</h3>
                  <p className="product-series">{p.serie}</p>
                  <p className="product-price">
                    Bs. {p.precio} <span>BOB</span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
