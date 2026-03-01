const WA_LINK =
  'https://wa.me/5513999999999?text=Olá!%20Vim%20pelo%20site%20e%20gostaria%20de%20saber%20mais%20sobre%20os%20imóveis.';

export default function Hero() {
  const scrollTo = (id: string) => {
    const el = document.querySelector<HTMLElement>(id);
    if (el) window.scrollTo({ top: el.offsetTop - 72, behavior: 'smooth' });
  };

  return (
    <section id="inicio" className="hero">
      <div className="hero-overlay" />
      <div className="hero-content container">
        <span className="hero-badge">Praia Grande • SP</span>
        <h1>
          Encontre o Imóvel<br />
          <span>dos seus Sonhos</span>
        </h1>
        <p>
          Especialistas em venda de imóveis em Praia Grande.<br />
          Qualidade, confiança e o lar que você sempre quis.
        </p>
        <div className="hero-btns">
          <button className="btn btn-primary" onClick={() => scrollTo('#imoveis')}>
            Ver Imóveis
          </button>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            Falar com Especialista
          </a>
        </div>
      </div>
      <div className="hero-scroll">
        <button aria-label="Rolar para baixo" onClick={() => scrollTo('#imoveis')}>
          <i className="fa-solid fa-chevron-down" />
        </button>
      </div>
    </section>
  );
}
