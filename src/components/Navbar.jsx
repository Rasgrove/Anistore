import { useState, useEffect } from 'react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#hero', label: 'Inicio' },
    { href: '#categorias', label: 'Categorías' },
    { href: '#productos', label: 'Productos' },
    { href: '#faq', label: 'FAQ' },
    { href: '#contacto', label: 'Contacto' },
  ];

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar">
      <div className="nav-container">
        <a href="#hero" className="nav-logo">
          <span className="logo-icon">⛩️</span>
          <span className="logo-glitch">Ani<span className="logo-accent">Store</span></span>
        </a>

        <div className={`nav-menu${menuOpen ? ' active' : ''}`} id="nav-menu">
          {links.map(l => (
            <a key={l.href} href={l.href} className="nav-link" onClick={handleLinkClick}>
              {l.label}
            </a>
          ))}
        </div>

        <button
          className={`nav-toggle${menuOpen ? ' active' : ''}`}
          id="nav-toggle"
          aria-label="Abrir menú"
          onClick={() => setMenuOpen(o => !o)}
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}
