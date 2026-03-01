import { useEffect, useState } from 'react';

const navLinks = [
  { href: '#inicio',      label: 'Início' },
  { href: '#imoveis',     label: 'Imóveis' },
  { href: '#sobre',       label: 'Sobre' },
  { href: '#servicos',    label: 'Serviços' },
  { href: '#depoimentos', label: 'Depoimentos' },
];

export default function Header() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [activeId, setActiveId]   = useState('inicio');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);

      // highlight active section
      const sections = document.querySelectorAll<HTMLElement>('section[id]');
      let current = 'inicio';
      sections.forEach((sec) => {
        if (window.scrollY >= sec.offsetTop - 130) current = sec.id;
      });
      setActiveId(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector<HTMLElement>(href);
    if (target) {
      const offset = 72;
      window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
    }
  };

  return (
    <>
      <header id="header" className={scrolled ? 'scrolled' : ''}>
        <div className="container header-inner">
          <a href="#inicio" className="logo" onClick={(e) => handleAnchor(e, '#inicio')}>
            <img
              src="/logo.png"
              alt="Home My Life"
              className="logo-img"
              onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'flex'; }}
            />
            <span className="logo-text" style={{ display: 'none' }}>
              <span className="logo-main">Home My Life</span>
              <span className="logo-sub">Consultoria Imobiliária</span>
            </span>
          </a>

          <nav id="nav">
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleAnchor(e, link.href)}
                    style={{ color: activeId === link.href.slice(1) ? 'var(--ouro-light)' : undefined }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#contato" className="btn-nav" onClick={(e) => handleAnchor(e, '#contato')}>
                  Contato
                </a>
              </li>
            </ul>
          </nav>

          <button
            className={`hamburger${menuOpen ? ' active' : ''}`}
            id="hamburger"
            aria-label="Menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <div
        className={`mobile-overlay${menuOpen ? ' show' : ''}`}
        onClick={() => setMenuOpen(false)}
      />

      {/* Mobile nav */}
      <nav className={`mobile-nav${menuOpen ? ' open' : ''}`}>
        <button className="close-nav" aria-label="Fechar menu" onClick={() => setMenuOpen(false)}>
          <i className="fa-solid fa-xmark" />
        </button>
        <ul>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="mobile-link" onClick={(e) => handleAnchor(e, link.href)}>
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#contato" className="mobile-link" onClick={(e) => handleAnchor(e, '#contato')}>
              Contato
            </a>
          </li>
        </ul>
        <div className="mobile-social">
          <a href="https://www.instagram.com/homemylifeimoveis.pg" target="_blank" rel="noopener noreferrer">
            <i className="fa-brands fa-instagram" /> @homemylifeimoveis.pg
          </a>
        </div>
      </nav>
    </>
  );
}
