/**
 * Fotos dos ambientes do residencial.
 *
 * Os nomes de arquivo sao FIXOS de proposito. O dono troca a foto substituindo
 * o arquivo em public/img/ pelo navegador do GitHub, sem tocar em codigo.
 * Por isso as imagens ficam em public/ e nao em src/assets/ — o pipeline do
 * Astro (astro:assets) renomearia tudo com hash e quebraria esse fluxo.
 *
 * largura/altura sao as dimensoes reais do arquivo. Servem para reservar o
 * espaco da imagem antes do download (sem salto de layout) e para o carrossel
 * exibir cada foto na sua proporcao — o acervo mistura fotos deitadas, em pe e
 * quadradas, e nenhuma e cortada. Ao trocar uma foto por outra de proporcao
 * diferente, atualize os dois numeros. Ver FOTOS.md.
 */

export interface ItemGaleria {
  /** Caminho a partir da raiz publicada. */
  src: string;
  /** Nome do ambiente — vira legenda visivel. */
  legenda: string;
  /** Texto alternativo, para leitor de tela. */
  alt: string;
  /** Dimensoes reais do arquivo, em pixels. */
  largura: number;
  altura: number;
}

/** Fallback do placeholder, quando o arquivo ainda nao existe. */
export const PROPORCAO_GALERIA = '3 / 2';

export const heroImagem = {
  src: '/img/hero.jpg',
  alt: 'Pátio interno do Casannova, com pergolado, jardim e piscina',
  largura: 1448,
  altura: 1086,
} as const;

export const galeria: ItemGaleria[] = [
  {
    src: '/img/foto-01.jpg',
    legenda: 'Apartamento individual',
    alt: 'Apartamento individual com cama, armário, mesa para dois e janela ampla',
    largura: 1448,
    altura: 1086,
  },
  {
    src: '/img/foto-02.jpg',
    legenda: 'Apartamento duplo',
    alt: 'Apartamento com duas camas, criado-mudo e armário, com janela para a área externa',
    largura: 1086,
    altura: 1448,
  },
  {
    src: '/img/foto-03.jpg',
    legenda: 'Apartamento para três',
    alt: 'Apartamento com três camas arrumadas, ar-condicionado e nichos de madeira',
    largura: 1086,
    altura: 1448,
  },
  {
    src: '/img/foto-04.jpg',
    legenda: 'Refeitório',
    alt: 'Refeitório com mesa comunitária de granito e cadeiras de madeira',
    largura: 1086,
    altura: 1448,
  },
  {
    src: '/img/foto-05.jpg',
    legenda: 'Sala de fisioterapia',
    alt: 'Sala de fisioterapia com maca, bicicleta ergométrica, barra sueca e faixas elásticas',
    largura: 1254,
    altura: 1254,
  },
  {
    src: '/img/foto-06.jpg',
    legenda: 'Piscina aquecida',
    alt: 'Piscina cercada por guarda-corpo, com escada de acesso e área gramada ao redor',
    largura: 1086,
    altura: 1448,
  },
  {
    src: '/img/foto-07.jpg',
    legenda: 'Entrada e jardim',
    alt: 'Área de entrada com jardim, palmeira e o totem do Casannova Residencial Geriátrico',
    largura: 1086,
    altura: 1448,
  },
  {
    src: '/img/foto-08.jpg',
    legenda: 'Fachada',
    alt: 'Fachada do Casannova vista da rua, com árvores e portão de acesso',
    largura: 1309,
    altura: 1086,
  },
];
