const WA_NUMBER = '5513999999999';

interface Props { onAdminClick: () => void; }

const navLinks = [
  { href: '#inicio',      label: 'Início' },
  { href: '#imoveis',     label: 'Imóveis' },
  { href: '#sobre',       label: 'Sobre nós' },
  { href: '#servicos',    label: 'Serviços' },
  { href: '#depoimentos', label: 'Depoimentos' },
  { href: '#contato',     label: 'Contato' },
];

export default function Footer({ onAdminClick }: Props) {
  const scrollTo = (id: string) => {
    const el = document.querySelector<HTMLElement>(id);
    if (el) window.scrollTo({ top: el.offsetTop - 72, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <img
            src="/logo.png"
            alt="Home My Life"
            className="footer-logo"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = 'none';
              (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'block';
            }}
          />
          <div className="footer-logo-text" style={{ display: 'none' }}>
            <span className="logo-main">Home My Life</span><br />
            <span className="logo-sub">Consultoria Imobiliária</span>
          </div>
          <p>Realizando o sonho da casa própria em Praia Grande com qualidade, confiança e dedicação.</p>
          <div className="footer-social">
            <a href="https://www.instagram.com/homemylifeimoveis.pg" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <i className="fa-brands fa-instagram" />
            </a>
            <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <i className="fa-brands fa-whatsapp" />
            </a>
          </div>
        </div>

        <div className="footer-links">
          <h4>Navegação</h4>
          <ul>
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={(e) => { e.preventDefault(); scrollTo(l.href); }}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-links">
          <h4>Imóveis</h4>
          <ul>
            {['Apartamentos', 'Casas', 'Coberturas'].map((tipo) => (
              <li key={tipo}>
                <a href="#imoveis" onClick={(e) => { e.preventDefault(); scrollTo('#imoveis'); }}>
                  {tipo}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-contato">
          <h4>Contato</h4>
          <ul>
            <li><i className="fa-brands fa-whatsapp" /> (13) 9 9999-9999</li>
            <li><i className="fa-solid fa-envelope" /> contato@homemylife.com.br</li>
            <li><i className="fa-solid fa-location-dot" /> Praia Grande – SP</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>&copy; 2026 Home My Life Consultoria Imobiliária. Todos os direitos reservados.</p>
          <button className="adm-entry-btn" onClick={onAdminClick} title="Acesso administrativo">
            <i className="fa-solid fa-lock" />
          </button>
        </div>
      </div>
    </footer>
  );
}
