import { servicos } from '../data/content';

export default function Servicos() {
  return (
    <section id="servicos" className="section servicos">
      <div className="container">
        <div className="section-header fade-in">
          <span className="section-tag">O que oferecemos</span>
          <h2>Nossos Serviços</h2>
          <p>Acompanhamento completo para tornar sua compra simples e segura.</p>
        </div>

        <div className="servicos-grid">
          {servicos.map((s) => (
            <div className="servico-card fade-in" key={s.id}>
              <div className="servico-icon">
                <i className={`fa-solid ${s.icon}`} />
              </div>
              <h3>{s.titulo}</h3>
              <p>{s.descricao}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
