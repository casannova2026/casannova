/**
 * Os 12 servicos do site antigo, consolidados em 4 categorias.
 *
 * O site antigo tinha uma subpagina por servico — 12 paginas quase vazias, que
 * so diluiam a relevancia. Aqui viram uma pagina unica categorizada.
 *
 * `destaque: true` marca os que aparecem na Home.
 */

export type CategoriaId = 'saude' | 'alimentacao' | 'bem-estar' | 'conveniencia';

export interface Servico {
  titulo: string;
  /** Periodicidade quando o material antigo a informava. Vira selo no card. */
  frequencia?: string;
  descricao: string;
  icone: string;
  categoria: CategoriaId;
  destaque?: boolean;
}

export const categorias: Record<CategoriaId, { titulo: string; resumo: string }> = {
  saude: {
    titulo: 'Saúde e cuidado',
    resumo:
      'Acompanhamento clínico contínuo, com equipe multiprofissional presente na rotina do residente.',
  },
  alimentacao: {
    titulo: 'Alimentação',
    resumo:
      'Refeições planejadas por nutricionista, respeitando restrições e preferências de cada residente.',
  },
  'bem-estar': {
    titulo: 'Bem-estar e convivência',
    resumo:
      'Atividades que mantêm o vínculo social, a autonomia e o prazer no dia a dia.',
  },
  conveniencia: {
    titulo: 'Conveniência',
    resumo:
      'O que tira da família a preocupação com a logística do cuidado diário.',
  },
};

export const servicos: Servico[] = [
  // ---------- Saúde e cuidado ----------
  {
    titulo: 'Visita médica',
    frequencia: '1x por semana',
    descricao:
      'Avaliação clínica e geriátrica semanal, com ajuste de conduta conforme a necessidade de cada residente.',
    icone: 'medico',
    categoria: 'saude',
    destaque: true,
  },
  {
    titulo: 'Equipe de enfermagem',
    frequencia: '24 horas, todos os dias',
    descricao:
      'Enfermagem completa presente sem interrupção, incluindo fins de semana e feriados. Administração de medicação e cuidados de rotina sempre com alguém de plantão.',
    icone: 'enfermagem',
    categoria: 'saude',
    destaque: true,
  },
  {
    titulo: 'Fisioterapia',
    frequencia: '5x por semana',
    descricao:
      'Atendimento individual e em grupo com fisioterapeuta gerontóloga, voltado à mobilidade e à prevenção de quedas.',
    icone: 'fisioterapia',
    categoria: 'saude',
    destaque: true,
  },
  {
    titulo: 'Hidroterapia',
    frequencia: '1x por semana',
    descricao:
      'Sessões na piscina acompanhadas por fisioterapeuta — trabalho articular com menos impacto.',
    icone: 'piscina',
    categoria: 'saude',
    destaque: true,
  },
  {
    titulo: 'Atendimento psicológico',
    frequencia: '1x por semana',
    descricao:
      'Atendimento ao residente e também aos familiares, que costumam precisar de apoio na fase de adaptação.',
    icone: 'psicologia',
    categoria: 'saude',
  },
  {
    titulo: 'Ambulância',
    frequencia: '24 horas',
    descricao:
      'Convênio com empresa de emergência para remoção imediata quando necessário.',
    icone: 'ambulancia',
    categoria: 'saude',
    destaque: true,
  },

  // ---------- Alimentação ----------
  {
    titulo: '6 refeições diárias',
    frequencia: 'todos os dias',
    descricao:
      'Café da manhã, lanche da manhã, almoço, lanche da tarde, jantar e ceia — balanceadas e acompanhadas por nutricionista.',
    icone: 'refeicao',
    categoria: 'alimentacao',
    destaque: true,
  },
  {
    titulo: 'Acompanhamento nutricional',
    frequencia: '2x por semana',
    descricao:
      'Cardápio planejado com atenção à prevenção e ao controle de dislipidemia, hipertensão e diabetes.',
    icone: 'nutricao',
    categoria: 'alimentacao',
  },

  // ---------- Bem-estar e convivência ----------
  {
    titulo: 'Arteterapia',
    frequencia: '5x por semana',
    descricao:
      'Expressão criativa como parte da rotina, trabalhando memória, coordenação e vínculo entre os residentes.',
    icone: 'terapia',
    categoria: 'bem-estar',
  },
  {
    titulo: 'Atividades e eventos',
    descricao:
      'Culinária, jogos, cinema, musicoterapia, artesanato e comemoração de datas especiais — rotina com convivência, não só cuidado.',
    icone: 'atividades',
    categoria: 'bem-estar',
  },

  // ---------- Conveniência ----------
  {
    titulo: 'Higienização das roupas pessoais',
    descricao:
      'Lavanderia terceirizada cuida das roupas do residente, com controle de devolução.',
    icone: 'lavanderia',
    categoria: 'conveniencia',
  },
  {
    titulo: 'Arrumadeira e limpeza diária',
    descricao:
      'Equipe de limpeza e governanta mantêm quartos e áreas comuns em ordem todos os dias.',
    icone: 'limpeza',
    categoria: 'conveniencia',
  },
  {
    titulo: 'Roupas de cama e banho',
    descricao:
      'Kit enxoval fornecido na chegada e reposto pela casa — a família não precisa providenciar.',
    icone: 'enxoval',
    categoria: 'conveniencia',
  },
  {
    titulo: 'Monitoramento por câmeras',
    descricao:
      'Áreas comuns monitoradas, reforçando a segurança na circulação dentro do residencial.',
    icone: 'camera',
    categoria: 'conveniencia',
  },
];

export const servicosDestaque = servicos.filter((s) => s.destaque);

export function servicosPorCategoria(categoria: CategoriaId): Servico[] {
  return servicos.filter((s) => s.categoria === categoria);
}

/**
 * Os quatro numeros da faixa de diferenciais da Home.
 * Todos verificaveis no material institucional — nada estimado.
 */
export const diferenciais = [
  { valor: '24h', rotulo: 'Enfermagem no local', icone: 'enfermagem' },
  { valor: '6', rotulo: 'Refeições por dia', icone: 'refeicao' },
  { valor: '5x', rotulo: 'Fisioterapia por semana', icone: 'fisioterapia' },
  { valor: '1x', rotulo: 'Visita médica por semana', icone: 'medico' },
] as const;
