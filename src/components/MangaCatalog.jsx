import mangas from '../data/mangas';

export default function MangaCatalog() {
  return (
    <section id="lista-mangas" className="section">
      <div className="container">
        <h2 className="section-title reveal">
          Catálogo de <span className="gradient-text">Series</span>
        </h2>
        <p className="section-subtitle reveal">
          Estas son algunas de las series que solemos tener en stock. ¡Pregúntanos por tu favorita!
        </p>
        <div id="manga-tags-container" className="manga-list-container reveal">
          {mangas.map(m => (
            <span key={m.nombre} className="manga-tag">
              {m.nombre}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
