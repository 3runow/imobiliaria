export default function Sobre() {
  return (
    <section id="sobre" className="section sobre">
      <div className="container sobre-inner">
        <div className="sobre-img fade-in">
          <img
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=700&q=80"
            alt="Equipe Home My Life"
            loading="lazy"
          />
          <div className="sobre-card-destaque">
            <i className="fa-solid fa-award" />
            <div>
              <strong>Consultoria Especializada</strong>
              <span>Desde o primeiro contato até a entrega das chaves</span>
            </div>
          </div>
        </div>

        <div className="sobre-content fade-in">
          <span className="section-tag">Quem somos</span>
          <h2>A Home My Life é mais do que uma imobiliária</h2>
          <p>
            Somos especialistas em realizar sonhos. Com sede em Praia Grande –&nbsp;SP, atuamos
            exclusivamente na <strong>venda de imóveis</strong>, oferecendo uma experiência
            personalizada, transparente e de alta qualidade para cada cliente.
          </p>
          <p>
            Nossa equipe está pronta para te acompanhar em cada etapa: da busca do imóvel ideal até
            a assinatura do contrato, garantindo segurança e confiança em todo o processo.
          </p>
          <ul className="sobre-valores">
            {[
              'Atendimento personalizado e humanizado',
              'Amplo portfólio de imóveis em Praia Grande',
              'Processo de compra seguro e transparente',
              'Parceria com os melhores bancos e financeiras',
            ].map((item) => (
              <li key={item}>
                <i className="fa-solid fa-check-circle" /> {item}
              </li>
            ))}
          </ul>
          <a
            href="#contato"
            className="btn btn-primary"
            onClick={(e) => {
              e.preventDefault();
              const el = document.querySelector<HTMLElement>('#contato');
              if (el) window.scrollTo({ top: el.offsetTop - 72, behavior: 'smooth' });
            }}
          >
            Fale Conosco
          </a>
        </div>
      </div>
    </section>
  );
}
