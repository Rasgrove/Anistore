import { useState } from 'react';
import testimonioData from '../data/testimonio';

export default function Testimonial() {
  const t = testimonioData;
  const [videoActive, setVideoActive] = useState(false);
  const initials = t.nombreCliente.split(' ').map(n => n[0]).join('').substring(0, 2);

  const videoUrl = t.linkVideo.includes('?')
    ? `${t.linkVideo}&autoplay=1`
    : `${t.linkVideo}?autoplay=1`;

  return (
    <section id="testimonios" className="section testimonials">
      <div className="container">
        <h2 className="section-title reveal">
          Lo que dicen los <span className="gradient-text">Fans</span>
        </h2>
        <div className="testimonial-wrapper">
          <div
            id="video-container"
            className="video-container reveal"
            style={{ '--delay': '0.1s' }}
            onClick={() => setVideoActive(true)}
          >
            {videoActive ? (
              <iframe
                width="100%"
                height="100%"
                src={videoUrl}
                title="Testimonio AniStore"
                frameBorder="0"
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div className="play-btn">
                <svg width="24" height="28" viewBox="0 0 24 28" fill="none">
                  <path d="M22 14L2 27V1L22 14Z" fill="white" />
                </svg>
              </div>
            )}
          </div>

          <div className="testimonial-content reveal" style={{ '--delay': '0.3s' }}>
            <div className="testimonial-stars">⭐⭐⭐⭐⭐</div>
            <blockquote id="testi-text">"{t.textoTestimonio}"</blockquote>
            <div className="testimonial-author">
              <div id="testi-avatar" className="testimonial-avatar">{initials}</div>
              <div className="testimonial-author-info">
                <h4 id="testi-name">{t.nombreCliente}</h4>
                <p id="testi-info">{t.ubicacion} — Cliente desde {t.clienteDesde}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
