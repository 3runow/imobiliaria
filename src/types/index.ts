export interface Imovel {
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
  badge?: 'Destaque' | 'Novo';
}

export interface Depoimento {
  id: number;
  texto: string;
  autor: string;
  descricao: string;
  iniciais: string;
}

export interface Servico {
  id: number;
  icon: string;
  titulo: string;
  descricao: string;
}

export interface StatItem {
  id: number;
  valor: number;
  sufixo: string;
  label: string;
}

export type TipoFiltro = 'todos' | 'apartamento' | 'casa' | 'cobertura';
