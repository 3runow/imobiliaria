import type { Depoimento, Servico, StatItem } from '../types';

export const depoimentos: Depoimento[] = [
  {
    id: 1,
    texto:
      'Atendimento incrível! Me ajudaram a encontrar o apartamento perfeito em Praia Grande. Todo o processo foi muito tranquilo e seguro. Super recomendo!',
    autor: 'Maria Aparecida S.',
    descricao: 'Comprou apartamento na Aviação',
    iniciais: 'MA',
  },
  {
    id: 2,
    texto:
      'Profissionais extremamente dedicados! A Home My Life foi essencial na conquista da nossa casa própria. Eles cuidaram de tudo com muita competência.',
    autor: 'Roberto e Carla',
    descricao: 'Compraram casa no Canto do Forte',
    iniciais: 'RC',
  },
  {
    id: 3,
    texto:
      'Melhor decisão foi confiar na Home My Life. Eles entenderam exatamente o que eu precisava e me apresentaram opções incríveis. Muito obrigado!',
    autor: 'Felipe Santos',
    descricao: 'Comprou cobertura na Guilhermina',
    iniciais: 'FS',
  },
  {
    id: 4,
    texto:
      'Empresa séria, confiável e com excelente atendimento. Realizaram meu sonho de ter um imóvel na praia de forma simples e sem estresse. Nota 10!',
    autor: 'Juliana Oliveira',
    descricao: 'Comprou apartamento no Ocian',
    iniciais: 'JO',
  },
];

export const servicos: Servico[] = [
  { id: 1, icon: 'fa-magnifying-glass-location', titulo: 'Busca de Imóveis', descricao: 'Analisamos seu perfil e encontramos os imóveis mais adequados à sua necessidade e orçamento.' },
  { id: 2, icon: 'fa-handshake',                 titulo: 'Negociação',       descricao: 'Intermediamos a negociação para garantir o melhor negócio, com total transparência para todas as partes.' },
  { id: 3, icon: 'fa-file-contract',             titulo: 'Assessoria Documental', descricao: 'Cuidamos de toda a parte burocrática e documental, do contrato ao registro em cartório.' },
  { id: 4, icon: 'fa-landmark',                  titulo: 'Crédito Imobiliário',   descricao: 'Auxiliamos na obtenção do melhor financiamento com as principais instituições financeiras do país.' },
  { id: 5, icon: 'fa-house-circle-check',        titulo: 'Avaliação de Imóveis',  descricao: 'Avaliamos seu imóvel com base no mercado atual de Praia Grande para uma venda justa e rápida.' },
  { id: 6, icon: 'fa-headset',                   titulo: 'Suporte Pós-Venda',     descricao: 'Nossa relação não termina na assinatura. Estamos disponíveis para todo suporte que você precisar.' },
];

export const stats: StatItem[] = [
  { id: 1, valor: 150, sufixo: '+', label: 'Imóveis Vendidos' },
  { id: 2, valor: 8,   sufixo: '+', label: 'Anos de Experiência' },
  { id: 3, valor: 98,  sufixo: '%', label: 'Clientes Satisfeitos' },
  { id: 4, valor: 40,  sufixo: '+', label: 'Imóveis Disponíveis' },
];
