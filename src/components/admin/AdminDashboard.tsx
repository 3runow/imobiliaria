import { useState } from 'react';
import { useAdmin } from '../../context/AdminContext';
import TabMetricas from './TabMetricas';
import TabClientes from './TabClientes';
import TabImoveis  from './TabImoveis';

type Tab = 'metricas' | 'clientes' | 'imoveis';

export default function AdminDashboard() {
  const { logout, metrics } = useAdmin();
  const [tab, setTab]       = useState<Tab>('metricas');
  const [confirmLogout, setConfirmLogout] = useState(false);

  const tabs: { id: Tab; icon: string; label: string; badge?: number }[] = [
    { id: 'metricas', icon: 'fa-chart-line',       label: 'Métricas' },
    { id: 'clientes', icon: 'fa-users',             label: 'Clientes', badge: metrics.leadsNaoLidos || undefined },
    { id: 'imoveis',  icon: 'fa-building',          label: 'Imóveis' },
  ];

  return (
    <div className="adm-dashboard">
      {/* Sidebar */}
      <aside className="adm-sidebar">
        <div className="adm-sidebar-brand">
          <i className="fa-solid fa-shield-halved" />
          <span>Admin Panel</span>
        </div>

        <nav className="adm-sidebar-nav">
          {tabs.map((t) => (
            <button
              key={t.id}
              className={`adm-nav-item${tab === t.id ? ' active' : ''}`}
              onClick={() => setTab(t.id)}
            >
              <i className={`fa-solid ${t.icon}`} />
              <span>{t.label}</span>
              {t.badge ? <span className="adm-nav-badge">{t.badge}</span> : null}
            </button>
          ))}
        </nav>

        <div className="adm-sidebar-footer">
          <div className="adm-sidebar-site">
            <i className="fa-solid fa-house" />
            <span>Home My Life</span>
          </div>
          <button className="adm-logout-btn" onClick={() => setConfirmLogout(true)}>
            <i className="fa-solid fa-right-from-bracket" /> Sair
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="adm-main">
        <div className="adm-topbar">
          <h2>
            {tabs.find((t) => t.id === tab)?.label}
          </h2>
          <div className="adm-topbar-right">
            <span className="adm-topbar-badge">
              <i className="fa-solid fa-circle-check" /> Administrador
            </span>
          </div>
        </div>

        <div className="adm-content">
          {tab === 'metricas' && <TabMetricas />}
          {tab === 'clientes' && <TabClientes />}
          {tab === 'imoveis'  && <TabImoveis />}
        </div>
      </main>

      {/* Confirm logout */}
      {confirmLogout && (
        <div className="adm-confirm-overlay" onClick={() => setConfirmLogout(false)}>
          <div className="adm-confirm-box" onClick={(e) => e.stopPropagation()}>
            <i className="fa-solid fa-right-from-bracket" style={{ color: 'var(--azul-med)' }} />
            <h4>Sair do painel?</h4>
            <p>Você será desconectado como administrador.</p>
            <div className="adm-confirm-btns">
              <button onClick={() => setConfirmLogout(false)}>Cancelar</button>
              <button className="danger" onClick={logout}>Sair</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
