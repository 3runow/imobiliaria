import { useState } from 'react';
import { useAdmin, type Lead } from '../../context/AdminContext';

export default function TabClientes() {
  const { leads, markLeadRead, removeLead } = useAdmin();
  const [selected, setSelected] = useState<Lead | null>(null);
  const [confirmDel, setConfirmDel] = useState<string | null>(null);

  const openLead = (lead: Lead) => {
    setSelected(lead);
    if (!lead.lido) markLeadRead(lead.id);
  };

  const handleDelete = (id: string) => {
    removeLead(id);
    setConfirmDel(null);
    if (selected?.id === id) setSelected(null);
  };

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });

  const tipoLabel: Record<string, string> = {
    apartamento: 'Apartamento',
    casa: 'Casa',
    cobertura: 'Cobertura',
    outro: 'Outro',
  };

  return (
    <div className="adm-tab-content">
      <div className="adm-tab-header">
        <h3 className="adm-tab-title">Clientes / Leads</h3>
        <span className="adm-badge-count">{leads.filter((l) => !l.lido).length} não lidos</span>
      </div>

      {leads.length === 0 ? (
        <div className="adm-empty">
          <i className="fa-solid fa-inbox" />
          <p>Nenhum lead recebido ainda.</p>
          <small>As mensagens enviadas pelo formulário de contato aparecerão aqui.</small>
        </div>
      ) : (
        <div className="adm-leads-layout">
          {/* Lista */}
          <div className="adm-leads-list">
            {leads.map((lead) => (
              <div
                key={lead.id}
                className={`adm-lead-item${!lead.lido ? ' unread' : ''}${selected?.id === lead.id ? ' active' : ''}`}
                onClick={() => openLead(lead)}
              >
                <div className="adm-lead-avatar">{lead.nome.charAt(0).toUpperCase()}</div>
                <div className="adm-lead-info">
                  <strong>{lead.nome}</strong>
                  <span>{lead.telefone}</span>
                  <small>{formatDate(lead.data)}</small>
                </div>
                {!lead.lido && <div className="adm-unread-dot" />}
              </div>
            ))}
          </div>

          {/* Detalhe */}
          <div className="adm-lead-detail">
            {selected ? (
              <>
                <div className="adm-lead-detail-header">
                  <div className="adm-lead-avatar lg">{selected.nome.charAt(0).toUpperCase()}</div>
                  <div>
                    <h4>{selected.nome}</h4>
                    <small>{formatDate(selected.data)}</small>
                  </div>
                  <button
                    className="adm-del-btn"
                    onClick={() => setConfirmDel(selected.id)}
                    title="Remover lead"
                  >
                    <i className="fa-solid fa-trash" />
                  </button>
                </div>

                <div className="adm-lead-fields">
                  <div className="adm-lf-row">
                    <i className="fa-solid fa-phone" />
                    <div>
                      <small>Telefone</small>
                      <a href={`tel:${selected.telefone}`}>{selected.telefone}</a>
                    </div>
                  </div>
                  {selected.email && (
                    <div className="adm-lf-row">
                      <i className="fa-solid fa-envelope" />
                      <div>
                        <small>E-mail</small>
                        <a href={`mailto:${selected.email}`}>{selected.email}</a>
                      </div>
                    </div>
                  )}
                  {selected.tipo && (
                    <div className="adm-lf-row">
                      <i className="fa-solid fa-house" />
                      <div>
                        <small>Interesse</small>
                        <span>{tipoLabel[selected.tipo] ?? selected.tipo}</span>
                      </div>
                    </div>
                  )}
                  {selected.mensagem && (
                    <div className="adm-lf-row adm-lf-msg">
                      <i className="fa-solid fa-message" />
                      <div>
                        <small>Mensagem</small>
                        <p>{selected.mensagem}</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="adm-lead-actions">
                  <a
                    href={`https://wa.me/55${selected.telefone.replace(/\D/g, '')}?text=Olá ${selected.nome}! Sou da Home My Life. Vi sua mensagem no site e gostaria de te ajudar.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="adm-action-btn wa"
                  >
                    <i className="fa-brands fa-whatsapp" /> Responder no WhatsApp
                  </a>
                  {selected.email && (
                    <a href={`mailto:${selected.email}`} className="adm-action-btn email">
                      <i className="fa-solid fa-envelope" /> Enviar E-mail
                    </a>
                  )}
                </div>
              </>
            ) : (
              <div className="adm-empty">
                <i className="fa-solid fa-hand-pointer" />
                <p>Selecione um lead para ver os detalhes.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Confirm delete modal */}
      {confirmDel && (
        <div className="adm-confirm-overlay" onClick={() => setConfirmDel(null)}>
          <div className="adm-confirm-box" onClick={(e) => e.stopPropagation()}>
            <i className="fa-solid fa-triangle-exclamation" />
            <h4>Remover este lead?</h4>
            <p>Esta ação não pode ser desfeita.</p>
            <div className="adm-confirm-btns">
              <button onClick={() => setConfirmDel(null)}>Cancelar</button>
              <button className="danger" onClick={() => handleDelete(confirmDel)}>Remover</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
