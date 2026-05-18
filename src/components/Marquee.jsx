import mangas from '../data/mangas';

export default function Marquee() {
  const names = mangas.map(m => m.nombre);
  const items = [...names, ...names]; // doble para loop infinito

  return (
    <div className="hero-marquee">
      <div id="marquee-track" className="marquee-track">
        {items.map((name, i) => (
          <span key={i}>
            {name.toUpperCase()}
            <span className="dot">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}
