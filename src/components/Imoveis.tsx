import { useState } from 'react';
import { useAdmin } from '../context/AdminContext';
import type { TipoFiltro } from '../types';

const filters: { label: string; value: TipoFiltro }[] = [
  { label: 'Todos',       value: 'todos'       },
  { label: 'Apartamento', value: 'apartamento' },
  { label: 'Casa',        value: 'casa'        },
  { label: 'Cobertura',   value: 'cobertura'   },
];

const formatPrice = (value: number) =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

export default function Imoveis() {
  const { imoveis } = useAdmin();
  const [filtro, setFiltro] = useState<TipoFiltro>('todos');

  const listagem = imoveis.filter(
    (im) => im.ativo && (filtro === 'todos' || im.tipo === filtro)
  );

  const scrollContato = () => {
    const el = document.querySelector<HTMLElement>('#contato');
    if (el) window.scrollTo({ top: el.offsetTop - 72, behavior: 'smooth' });
  };

  return (
    <section id="imoveis" className="section imoveis">
      <div className="container">
        <div className="section-header fade-in">
          <span className="section-tag">Oportunidades</span>
          <h2>Imóveis em Destaque</h2>
          <p>Selecionamos os melhores imóveis disponíveis em Praia Grande para você.</p>
        </div>

        <div className="filter-bar">
          {filters.map((f) => (
            <button
              key={f.value}
              className={`filter-btn${filtro === f.value ? ' active' : ''}`}
              onClick={() => setFiltro(f.value)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="imoveis-grid">
          {listagem.map((im) => (
            <div className="imovel-card card-appear" key={im.id}>
              <div className="card-img">
                <img src={im.imagem} alt={im.titulo} loading="lazy" />
                {im.badge && <span className="card-badge">{im.badge}</span>}
                <span className="card-tipo">
                  {im.tipo.charAt(0).toUpperCase() + im.tipo.slice(1)}
                </span>
              </div>
              <div className="card-body">
                <h3>{im.titulo}</h3>
                <p className="card-local">
                  <i className="fa-solid fa-location-dot" /> {im.local}
                </p>
                <div className="card-features">
                  <span><i className="fa-solid fa-bed" /> {im.quartos} Quarto{im.quartos > 1 ? 's' : ''}</span>
                  <span><i className="fa-solid fa-bath" /> {im.banheiros} Banheiro{im.banheiros > 1 ? 's' : ''}</span>
                  <span><i className="fa-solid fa-ruler-combined" /> {im.area}m²</span>
                  <span><i className="fa-solid fa-car" /> {im.vagas} Vaga{im.vagas > 1 ? 's' : ''}</span>
                </div>
                <div className="card-footer">
                  <strong className="card-price">{formatPrice(im.preco)}</strong>
                  <button className="btn btn-card" onClick={scrollContato}>Ver Mais</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="imoveis-cta">
          <button className="btn btn-primary" onClick={scrollContato}>
            Ver Todos os Imóveis
          </button>
        </div>
      </div>
    </section>
  );
}
