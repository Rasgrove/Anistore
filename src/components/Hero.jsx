import { useEffect, useRef } from 'react';
import heroData from '../data/hero';

function fmt(text) {
  return text.replace(/\*([^*]+)\*/g, '<span class="gradient-text">$1</span>');
}

function Particles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let pts = [];
    let animId;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 40; i++) {
      pts.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        o: Math.random(),
        r: Math.random() * 1.5 + 0.5,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pts.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(157,78,221,${p.o})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} id="hero-particles" />;
}

export default function Hero() {
  const h = heroData;

  return (
    <section id="hero" className="hero">
      <div className="hero-bg">
        <Particles />
        <div className="hero-blob hero-blob-1" />
        <div className="hero-blob hero-blob-2" />
        <div className="hero-blob hero-blob-3" />
        {h.imagenBanner && (
          <img
            id="hero-banner-img"
            src={h.imagenBanner}
            alt="AniStore Banner"
            className="hero-img"
            loading="eager"
          />
        )}
      </div>

      <div className="hero-content">
        <span id="hero-badge" className="hero-badge">{h.badge}</span>
        <h1
          id="hero-title"
          className="hero-title"
          dangerouslySetInnerHTML={{ __html: fmt(h.titulo) }}
        />
        <p id="hero-subtitle" className="hero-subtitle">{h.subtitulo}</p>
        <div className="hero-buttons">
          <a id="hero-btn-primary" href="#productos" className="btn btn-primary">
            {h.textoBoton1}
          </a>
          <a id="hero-btn-secondary" href="#categorias" className="btn btn-secondary">
            {h.textoBoton2}
          </a>
        </div>
      </div>
    </section>
  );
}
