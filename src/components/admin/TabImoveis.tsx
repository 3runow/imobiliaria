import { useState, type FormEvent } from 'react';
import { useAdmin, type ImovelAdmin } from '../../context/AdminContext';

type FormState = Omit<ImovelAdmin, 'id'>;

const EMPTY_FORM: FormState = {
  titulo: '', local: '', tipo: 'apartamento',
  quartos: 2, banheiros: 1, area: 70, vagas: 1,
  preco: 300000, imagem: '', badge: '', ativo: true,
};

const formatPrice = (v: number) =>
  v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

function ImovelForm({
  initial,
  onSave,
  onCancel,
}: {
  initial: FormState;
  onSave: (data: FormState) => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState<FormState>(initial);

  const set = <K extends keyof FormState>(key: K, val: FormState[K]) =>
    setForm((p) => ({ ...p, [key]: val }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.titulo || !form.local || !form.imagem || form.preco <= 0) return;
    onSave(form);
  };

  return (
    <form className="adm-imovel-form" onSubmit={handleSubmit}>
      <div className="adm-form-grid">
        <div className="adm-fg full">
          <label>Título *</label>
          <input value={form.titulo} onChange={(e) => set('titulo', e.target.value)} placeholder="Ex: Apartamento Beira Mar" required />
        </div>
        <div className="adm-fg full">
          <label>Localização *</label>
          <input value={form.local} onChange={(e) => set('local', e.target.value)} placeholder="Ex: Aviação, Praia Grande" required />
        </div>
        <div className="adm-fg">
          <label>Tipo *</label>
          <select value={form.tipo} onChange={(e) => set('tipo', e.target.value as ImovelAdmin['tipo'])}>
            <option value="apartamento">Apartamento</option>
            <option value="casa">Casa</option>
            <option value="cobertura">Cobertura</option>
          </select>
        </div>
        <div className="adm-fg">
          <label>Preço (R$) *</label>
          <input
            type="number" min={1} value={form.preco}
            onChange={(e) => set('preco', Number(e.target.value))}
            required
          />
        </div>
        <div className="adm-fg">
          <label>Quartos</label>
          <input type="number" min={0} max={20} value={form.quartos} onChange={(e) => set('quartos', Number(e.target.value))} />
        </div>
        <div className="adm-fg">
          <label>Banheiros</label>
          <input type="number" min={0} max={20} value={form.banheiros} onChange={(e) => set('banheiros', Number(e.target.value))} />
        </div>
        <div className="adm-fg">
          <label>Área (m²)</label>
          <input type="number" min={1} value={form.area} onChange={(e) => set('area', Number(e.target.value))} />
        </div>
        <div className="adm-fg">
          <label>Vagas</label>
          <input type="number" min={0} max={10} value={form.vagas} onChange={(e) => set('vagas', Number(e.target.value))} />
        </div>
        <div className="adm-fg">
          <label>Badge</label>
          <select value={form.badge ?? ''} onChange={(e) => set('badge', e.target.value as ImovelAdmin['badge'])}>
            <option value="">Nenhuma</option>
            <option value="Destaque">Destaque</option>
            <option value="Novo">Novo</option>
          </select>
        </div>
        <div className="adm-fg">
          <label>Status</label>
          <select value={form.ativo ? 'ativo' : 'inativo'} onChange={(e) => set('ativo', e.target.value === 'ativo')}>
            <option value="ativo">Ativo</option>
            <option value="inativo">Inativo</option>
          </select>
        </div>
        <div className="adm-fg full">
          <label>URL da Imagem *</label>
          <input value={form.imagem} onChange={(e) => set('imagem', e.target.value)} placeholder="https://..." required />
        </div>
        {form.imagem && (
          <div className="adm-fg full adm-img-preview">
            <img src={form.imagem} alt="preview" onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }} />
          </div>
        )}
      </div>

      <div className="adm-form-actions">
        <button type="button" className="adm-btn-sec" onClick={onCancel}>Cancelar</button>
        <button type="submit" className="adm-btn-pri">
          <i className="fa-solid fa-floppy-disk" /> Salvar Imóvel
        </button>
      </div>
    </form>
  );
}

/* ─── Inline price edit ─── */
function PriceEdit({ imovel }: { imovel: ImovelAdmin }) {
  const { updateImovel } = useAdmin();
  const [editing, setEditing] = useState(false);
  const [val, setVal]         = useState(String(imovel.preco));

  const save = () => {
    const n = Number(val);
    if (n > 0) updateImovel(imovel.id, { preco: n });
    setEditing(false);
  };

  if (editing) {
    return (
      <span className="adm-price-edit">
        <input
          type="number"
          value={val}
          onChange={(e) => setVal(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') save(); if (e.key === 'Escape') setEditing(false); }}
          autoFocus
        />
        <button onClick={save}><i className="fa-solid fa-check" /></button>
        <button onClick={() => setEditing(false)}><i className="fa-solid fa-xmark" /></button>
      </span>
    );
  }

  return (
    <span className="adm-price-view" onClick={() => setEditing(true)} title="Clique para editar o preço">
      {formatPrice(imovel.preco)} <i className="fa-solid fa-pencil" />
    </span>
  );
}

/* ─── Main component ─── */
export default function TabImoveis() {
  const { imoveis, addImovel, updateImovel, removeImovel } = useAdmin();
  const [mode, setMode]           = useState<'list' | 'add' | 'edit'>('list');
  const [editTarget, setEditTarget] = useState<ImovelAdmin | null>(null);
  const [confirmDel, setConfirmDel] = useState<number | null>(null);

  const handleSave = (data: FormState) => {
    if (mode === 'edit' && editTarget) {
      updateImovel(editTarget.id, data);
    } else {
      addImovel(data);
    }
    setMode('list');
    setEditTarget(null);
  };

  const openEdit = (im: ImovelAdmin) => {
    setEditTarget(im);
    setMode('edit');
  };

  return (
    <div className="adm-tab-content">
      <div className="adm-tab-header">
        <h3 className="adm-tab-title">Gerenciar Imóveis</h3>
        {mode === 'list' && (
          <button className="adm-btn-pri" onClick={() => setMode('add')}>
            <i className="fa-solid fa-plus" /> Novo Imóvel
          </button>
        )}
      </div>

      {mode !== 'list' ? (
        <>
          <h4 className="adm-form-title">
            {mode === 'add' ? 'Adicionar novo imóvel' : `Editar: ${editTarget?.titulo}`}
          </h4>
          <ImovelForm
            initial={mode === 'edit' && editTarget
              ? { ...editTarget }
              : EMPTY_FORM
            }
            onSave={handleSave}
            onCancel={() => { setMode('list'); setEditTarget(null); }}
          />
        </>
      ) : (
        <div className="adm-imoveis-table-wrap">
          <table className="adm-imoveis-table">
            <thead>
              <tr>
                <th>Imóvel</th>
                <th>Tipo</th>
                <th>Preço</th>
                <th>Detalhes</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {imoveis.map((im) => (
                <tr key={im.id} className={!im.ativo ? 'inativo' : ''}>
                  <td>
                    <div className="adm-im-cell">
                      <img src={im.imagem} alt={im.titulo} onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }} />
                      <div>
                        <strong>{im.titulo}</strong>
                        <small>{im.local}</small>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`adm-tipo-badge ${im.tipo}`}>
                      {im.tipo.charAt(0).toUpperCase() + im.tipo.slice(1)}
                    </span>
                  </td>
                  <td><PriceEdit imovel={im} /></td>
                  <td>
                    <div className="adm-im-details">
                      <span><i className="fa-solid fa-bed" /> {im.quartos}</span>
                      <span><i className="fa-solid fa-bath" /> {im.banheiros}</span>
                      <span><i className="fa-solid fa-ruler-combined" /> {im.area}m²</span>
                    </div>
                  </td>
                  <td>
                    <button
                      className={`adm-status-toggle ${im.ativo ? 'active' : 'inactive'}`}
                      onClick={() => updateImovel(im.id, { ativo: !im.ativo })}
                      title={im.ativo ? 'Desativar' : 'Ativar'}
                    >
                      {im.ativo ? 'Ativo' : 'Inativo'}
                    </button>
                  </td>
                  <td>
                    <div className="adm-im-actions">
                      <button className="adm-icon-btn edit" onClick={() => openEdit(im)} title="Editar">
                        <i className="fa-solid fa-pen-to-square" />
                      </button>
                      <button className="adm-icon-btn del" onClick={() => setConfirmDel(im.id)} title="Remover">
                        <i className="fa-solid fa-trash" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Confirm delete */}
      {confirmDel !== null && (
        <div className="adm-confirm-overlay" onClick={() => setConfirmDel(null)}>
          <div className="adm-confirm-box" onClick={(e) => e.stopPropagation()}>
            <i className="fa-solid fa-triangle-exclamation" />
            <h4>Remover imóvel?</h4>
            <p>Esta ação não pode ser desfeita.</p>
            <div className="adm-confirm-btns">
              <button onClick={() => setConfirmDel(null)}>Cancelar</button>
              <button className="danger" onClick={() => { removeImovel(confirmDel); setConfirmDel(null); }}>Remover</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
