import { useAdmin } from '../../context/AdminContext';
import type { ImovelAdmin } from '../../context/AdminContext';

const formatPrice = (v: number) =>
  v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

export default function TabMetricas() {
  const { metrics, imoveis, leads } = useAdmin();

  const totalValor = imoveis
    .filter((im) => im.ativo)
    .reduce((acc, im) => acc + im.preco, 0);

  const porTipo = imoveis.reduce<Record<string, number>>((acc, im) => {
    acc[im.tipo] = (acc[im.tipo] ?? 0) + 1;
    return acc;
  }, {});

  const leadsUltimos7 = leads.filter((l) => {
    const diff = Date.now() - new Date(l.data).getTime();
    return diff <= 7 * 24 * 60 * 60 * 1000;
  }).length;

  const cards = [
    { icon: 'fa-house', label: 'Imóveis Cadastrados', value: metrics.totalImoveis,  sub: `${metrics.imoveisAtivos} ativos`, color: 'blue'   },
    { icon: 'fa-users', label: 'Leads Recebidos',     value: metrics.totalLeads,    sub: `${metrics.leadsNaoLidos} não lidos`, color: 'gold' },
    { icon: 'fa-eye',   label: 'Visitas ao Site',     value: metrics.visualizacoes, sub: 'sessões únicas', color: 'green'  },
    { icon: 'fa-tags',  label: 'Leads (7 dias)',      value: leadsUltimos7,         sub: 'últimos 7 dias',  color: 'purple' },
  ];

  const tipoLabels: Record<string, string> = {
    apartamento: 'Apartamentos',
    casa:        'Casas',
    cobertura:   'Coberturas',
  };

  const maxTipo = Math.max(...Object.values(porTipo), 1);

  return (
    <div className="adm-tab-content">
      <h3 className="adm-tab-title">Visão Geral</h3>

      {/* Cards de métricas */}
      <div className="adm-metrics-grid">
        {cards.map((c) => (
          <div key={c.label} className={`adm-metric-card adm-mc-${c.color}`}>
            <div className="adm-mc-icon"><i className={`fa-solid ${c.icon}`} /></div>
            <div className="adm-mc-info">
              <strong>{c.value}</strong>
              <span>{c.label}</span>
              <small>{c.sub}</small>
            </div>
          </div>
        ))}
      </div>

      <div className="adm-metrics-row">
        {/* Imóveis por tipo */}
        <div className="adm-chart-card">
          <h4><i className="fa-solid fa-chart-bar" /> Imóveis por Tipo</h4>
          <div className="adm-bars">
            {Object.entries(porTipo).map(([tipo, count]) => (
              <div key={tipo} className="adm-bar-row">
                <span className="adm-bar-label">{tipoLabels[tipo] ?? tipo}</span>
                <div className="adm-bar-track">
                  <div
                    className="adm-bar-fill"
                    style={{ width: `${(count / maxTipo) * 100}%` }}
                  />
                </div>
                <span className="adm-bar-count">{count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Portfólio valor */}
        <div className="adm-chart-card">
          <h4><i className="fa-solid fa-circle-dollar-to-slot" /> Portfólio Total</h4>
          <div className="adm-valor-total">
            <strong>{formatPrice(totalValor)}</strong>
            <span>em imóveis ativos</span>
          </div>
          <div className="adm-portfolio-list">
            {imoveis
              .filter((im: ImovelAdmin) => im.ativo)
              .sort((a, b) => b.preco - a.preco)
              .slice(0, 4)
              .map((im) => (
                <div key={im.id} className="adm-portfolio-item">
                  <span>{im.titulo}</span>
                  <strong>{formatPrice(im.preco)}</strong>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
