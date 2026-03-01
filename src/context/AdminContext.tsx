import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

/* ──────────────────────────────────────────
   Tipos
────────────────────────────────────────── */
export interface Lead {
  id: string;
  nome: string;
  telefone: string;
  email: string;
  tipo: string;
  mensagem: string;
  data: string; // ISO string
  lido: boolean;
}

export interface ImovelAdmin {
  id: number;
  titulo: string;
  local: string;
  tipo: 'apartamento' | 'casa' | 'cobertura';
  quartos: number;
  banheiros: number;
  area: number;
  vagas: number;
  preco: number;
  imagem: string;
  badge?: 'Destaque' | 'Novo' | '';
  ativo: boolean;
}

interface AdminContextType {
  isAdmin: boolean;
  login: (senha: string) => boolean;
  logout: () => void;

  imoveis: ImovelAdmin[];
  addImovel: (im: Omit<ImovelAdmin, 'id'>) => void;
  updateImovel: (id: number, data: Partial<ImovelAdmin>) => void;
  removeImovel: (id: number) => void;

  leads: Lead[];
  addLead: (lead: Omit<Lead, 'id' | 'data' | 'lido'>) => void;
  markLeadRead: (id: string) => void;
  removeLead: (id: string) => void;

  metrics: {
    totalImoveis: number;
    imoveisAtivos: number;
    totalLeads: number;
    leadsNaoLidos: number;
    visualizacoes: number;
  };
}

/* ──────────────────────────────────────────
   Dados iniciais de imóveis
────────────────────────────────────────── */
const IMOVEIS_INICIAIS: ImovelAdmin[] = [
  { id: 1, titulo: 'Apartamento Beira Mar',      local: 'Aviação, Praia Grande',        tipo: 'apartamento', quartos: 3, banheiros: 2, area: 90,  vagas: 1, preco: 580000,  imagem: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80', badge: 'Destaque', ativo: true },
  { id: 2, titulo: 'Casa com Quintal Amplo',      local: 'Canto do Forte, Praia Grande', tipo: 'casa',        quartos: 4, banheiros: 3, area: 180, vagas: 2, preco: 750000,  imagem: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80', badge: '',        ativo: true },
  { id: 3, titulo: 'Cobertura Duplex Vista Mar',  local: 'Guilhermina, Praia Grande',    tipo: 'cobertura',   quartos: 4, banheiros: 4, area: 220, vagas: 3, preco: 1200000, imagem: 'https://images.unsplash.com/photo-1582063289852-62e3ba2747f8?w=600&q=80', badge: 'Novo',     ativo: true },
  { id: 4, titulo: 'Studio Moderno',              local: 'Ocian, Praia Grande',          tipo: 'apartamento', quartos: 1, banheiros: 1, area: 45,  vagas: 1, preco: 280000,  imagem: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=80', badge: '',        ativo: true },
  { id: 5, titulo: 'Casa em Condomínio Fechado',  local: 'Tupi, Praia Grande',           tipo: 'casa',        quartos: 3, banheiros: 2, area: 130, vagas: 2, preco: 620000,  imagem: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80', badge: 'Novo',     ativo: true },
  { id: 6, titulo: 'Apartamento Alto Padrão',     local: 'Boqueirão, Praia Grande',      tipo: 'apartamento', quartos: 3, banheiros: 3, area: 120, vagas: 2, preco: 890000,  imagem: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600&q=80', badge: '',        ativo: true },
];

const SENHA = '123456';
const STORAGE_IMOVEIS = 'hml_imoveis_v2';
const STORAGE_LEADS   = 'hml_leads';
const STORAGE_VIEWS   = 'hml_views';
const STORAGE_AUTH    = 'hml_admin_session';

/* ──────────────────────────────────────────
   Context
────────────────────────────────────────── */
const AdminContext = createContext<AdminContextType | null>(null);

export function AdminProvider({ children }: { children: ReactNode }) {
  const [isAdmin, setIsAdmin]   = useState(() => !!sessionStorage.getItem(STORAGE_AUTH));
  const [imoveis, setImoveis]   = useState<ImovelAdmin[]>(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_IMOVEIS) ?? '') as ImovelAdmin[]; }
    catch { return IMOVEIS_INICIAIS; }
  });
  const [leads, setLeads] = useState<Lead[]>(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_LEADS) ?? '') as Lead[]; }
    catch { return []; }
  });

  // Incrementa visualizações por sessão
  useEffect(() => {
    const key = 'hml_session_counted';
    if (!sessionStorage.getItem(key)) {
      const v = parseInt(localStorage.getItem(STORAGE_VIEWS) ?? '0', 10);
      localStorage.setItem(STORAGE_VIEWS, String(v + 1));
      sessionStorage.setItem(key, '1');
    }
  }, []);

  // Persiste imoveis
  useEffect(() => { localStorage.setItem(STORAGE_IMOVEIS, JSON.stringify(imoveis)); }, [imoveis]);
  // Persiste leads
  useEffect(() => { localStorage.setItem(STORAGE_LEADS, JSON.stringify(leads)); }, [leads]);

  /* ── Auth ── */
  const login = (senha: string): boolean => {
    if (senha === SENHA) { sessionStorage.setItem(STORAGE_AUTH, '1'); setIsAdmin(true); return true; }
    return false;
  };
  const logout = () => { sessionStorage.removeItem(STORAGE_AUTH); setIsAdmin(false); };

  /* ── Imóveis CRUD ── */
  const addImovel = (im: Omit<ImovelAdmin, 'id'>) => {
    setImoveis((prev) => [...prev, { ...im, id: Date.now() }]);
  };
  const updateImovel = (id: number, data: Partial<ImovelAdmin>) => {
    setImoveis((prev) => prev.map((im) => (im.id === id ? { ...im, ...data } : im)));
  };
  const removeImovel = (id: number) => {
    setImoveis((prev) => prev.filter((im) => im.id !== id));
  };

  /* ── Leads ── */
  const addLead = (lead: Omit<Lead, 'id' | 'data' | 'lido'>) => {
    setLeads((prev) => [{ ...lead, id: Date.now().toString(), data: new Date().toISOString(), lido: false }, ...prev]);
  };
  const markLeadRead = (id: string) => {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, lido: true } : l)));
  };
  const removeLead = (id: string) => {
    setLeads((prev) => prev.filter((l) => l.id !== id));
  };

  /* ── Métricas ── */
  const metrics = {
    totalImoveis:  imoveis.length,
    imoveisAtivos: imoveis.filter((im) => im.ativo).length,
    totalLeads:    leads.length,
    leadsNaoLidos: leads.filter((l) => !l.lido).length,
    visualizacoes: parseInt(localStorage.getItem(STORAGE_VIEWS) ?? '0', 10),
  };

  return (
    <AdminContext.Provider value={{ isAdmin, login, logout, imoveis, addImovel, updateImovel, removeImovel, leads, addLead, markLeadRead, removeLead, metrics }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin(): AdminContextType {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error('useAdmin must be used inside AdminProvider');
  return ctx;
}
