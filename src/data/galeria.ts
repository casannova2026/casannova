/**
 * Slots de imagem da galeria de estrutura.
 *
 * Os nomes de arquivo sao FIXOS de proposito. O dono troca a foto substituindo
 * o arquivo em public/img/ pelo navegador do GitHub, sem tocar em codigo.
 * Por isso as imagens ficam em public/ e nao em src/assets/ — o pipeline do
 * Astro (astro:assets) renomearia tudo com hash e quebraria esse fluxo.
 *
 * Enquanto o arquivo nao existir, Foto.astro renderiza um placeholder na
 * proporcao exata da foto final. Ver FOTOS.md.
 */

export interface ItemGaleria {
  /** Caminho a partir da raiz publicada. */
  src: string;
  /** Nome do ambiente — vira legenda visivel. */
  legenda: string;
  /** Texto alternativo, para leitor de tela. */
  alt: string;
  /** Aparece na previa da Home. */
  destaque?: boolean;
}

/** Proporcao unica para toda a galeria: mantem a grade alinhada. */
export const PROPORCAO_GALERIA = '3 / 2';
export const PROPORCAO_HERO = '16 / 9';

export const heroImagem = {
  src: '/img/hero.jpg',
  alt: 'Área de convivência do Casannova Residencial Geriátrico',
} as const;

export const galeria: ItemGaleria[] = [
  {
    src: '/img/foto-01.jpg',
    legenda: 'Quarto individual',
    alt: 'Quarto individual do residencial, com cama, criado-mudo e janela',
    destaque: true,
  },
  {
    src: '/img/foto-02.jpg',
    legenda: 'Quarto duplo',
    alt: 'Quarto compartilhado por dois residentes',
    destaque: true,
  },
  {
    src: '/img/foto-03.jpg',
    legenda: 'Refeitório',
    alt: 'Refeitório com mesas postas para as refeições',
    destaque: true,
  },
  {
    src: '/img/foto-04.jpg',
    legenda: 'Sala de convivência',
    alt: 'Sala de convivência com poltronas e televisão',
    destaque: true,
  },
  {
    src: '/img/foto-05.jpg',
    legenda: 'Sala de fisioterapia',
    alt: 'Sala de fisioterapia com equipamentos de reabilitação',
    destaque: true,
  },
  {
    src: '/img/foto-06.jpg',
    legenda: 'Piscina aquecida',
    alt: 'Piscina aquecida usada nas sessões de hidroterapia',
    destaque: true,
  },
  {
    src: '/img/foto-07.jpg',
    legenda: 'Jardim e área externa',
    alt: 'Área externa arborizada do residencial',
  },
  {
    src: '/img/foto-08.jpg',
    legenda: 'Espaço de atividades',
    alt: 'Espaço usado para terapia ocupacional e atividades em grupo',
  },
  {
    src: '/img/foto-09.jpg',
    legenda: 'Posto de enfermagem',
    alt: 'Posto de enfermagem, ocupado 24 horas por dia',
  },
  {
    src: '/img/foto-10.jpg',
    legenda: 'Fachada',
    alt: 'Fachada do Casannova Residencial Geriátrico',
  },
];

export const galeriaDestaque = galeria.filter((f) => f.destaque);
