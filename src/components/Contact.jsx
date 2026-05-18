import contactoData from '../data/contacto';

export default function Contact() {
  const c = contactoData;

  return (
    <section id="contacto" className="section">
      <div className="container">
        <h2 className="section-title reveal">
          ¿Quieres <span className="gradient-text"> Contactarnos</span>?
        </h2>
        <div className="contact-grid">
          <div className="contact-info reveal">
            <a id="wa-link" href={c.whatsappUrl} className="contact-item" target="_blank" rel="noopener noreferrer">
              <div className="contact-icon" style={{ background: '#25d36626', color: '#25d366' }}>💬</div>
              <div>
                <h4>WhatsApp</h4>
                <p id="wa-text">{c.whatsapp}</p>
              </div>
            </a>

            <a id="email-link" href={`mailto:${c.email}`} className="contact-item">
              <div className="contact-icon" style={{ background: '#00e5ff26', color: '#00e5ff' }}>✉️</div>
              <div>
                <h4>Email</h4>
                <p id="email-text">{c.email}</p>
              </div>
            </a>

            <div className="contact-item">
              <div className="contact-icon" style={{ background: '#ff2d7526', color: '#ff2d75' }}>📍</div>
              <div>
                <h4>Ubicación</h4>
                <p id="loc-text">{c.ubicacion}</p>
              </div>
            </div>
          </div>

          <div className="reveal">
            <div className="social-links">
              <a id="ig-link" href={c.linkInstagram} className="social-link" target="_blank" rel="noopener noreferrer" aria-label="Instagram">📸</a>
              <a id="tt-link" href={c.linkTiktok} className="social-link" target="_blank" rel="noopener noreferrer" aria-label="TikTok">🎵</a>
              <a id="fb-link" href={c.linkFacebook} className="social-link" target="_blank" rel="noopener noreferrer" aria-label="Facebook">📘</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
