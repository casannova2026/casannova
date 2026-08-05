/**
 * Fonte unica de verdade dos dados institucionais.
 *
 * Telefone, WhatsApp e endereco aparecem no header, no rodape, na barra fixa do
 * celular, na pagina de contato e no JSON-LD. Alterar aqui muda em todos.
 */

export const site = {
  nome: 'Casannova Residencial Geriátrico',
  nomeCurto: 'Casannova',
  slogan: 'Qualidade de vida ao idoso',
  url: 'https://casannova.com.br',
  descricao:
    'Residencial geriátrico em Cuiabá/MT com enfermagem 24 horas, equipe multiprofissional e estrutura pensada para o conforto do idoso.',
} as const;

/**
 * Um unico numero, celular, que atende ligacao e WhatsApp. O fixo
 * (65) 3054-4445 saiu do site em agosto/2026 a pedido da diretoria.
 */
export const contato = {
  /** Formato de exibicao, padrao brasileiro. */
  telefone: '(65) 99947-6305',
  /** Formato para href="tel:" — E.164, sem espacos. */
  telefoneLink: '+5565999476305',

  whatsapp: '(65) 99947-6305',
  whatsappLink: 'https://wa.me/5565999476305',

  email: 'diretoria@casannova.com.br',
} as const;

export const endereco = {
  logradouro: 'Rua José Villanova Torres, Quadra 12, nº 150',
  bairro: 'Bairro Boa Esperança',
  cidade: 'Cuiabá',
  estado: 'MT',
  cep: '78068-390',
  pais: 'BR',
} as const;

/** Linha unica, para rodape e meta tags. */
export const enderecoLinha = `${endereco.logradouro} — ${endereco.bairro}, ${endereco.cidade}/${endereco.estado}, CEP ${endereco.cep}`;

/** Busca por endereco em vez de coordenada: nao temos lat/long confirmados. */
export const mapaLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${endereco.logradouro}, ${endereco.bairro}, ${endereco.cidade} - ${endereco.estado}, ${endereco.cep}`,
)}`;

/** Credito de autoria, exibido no rodape. */
export const desenvolvedora = {
  nome: 'Live System',
  url: 'https://livesystem.app.br/',
} as const;

/**
 * Somente contas reais. O rodape do site antigo tinha icones de
 * Twitter/YouTube/FriendFeed/Scribd que eram lixo de template — nao existem.
 */
export const redes = [
  {
    nome: 'Instagram',
    url: 'https://www.instagram.com/residencialgeriatricocasannova/',
  },
  {
    nome: 'Facebook',
    url: 'https://www.facebook.com/Casannova-Residencial-Geri%C3%A1trico-179004249653213/',
  },
] as const;

/**
 * Barra final obrigatoria: o GitHub Pages redireciona /contato para /contato/.
 * Escrever o link ja na forma final evita um redirect em cada clique.
 */
export const navegacao = [
  { titulo: 'Início', href: '/' },
  { titulo: 'Quem somos', href: '/quem-somos/' },
  { titulo: 'Serviços', href: '/servicos/' },
  { titulo: 'Estrutura', href: '/estrutura/' },
  { titulo: 'Contato', href: '/contato/' },
] as const;

/**
 * Mensagem que ja vem preenchida ao abrir o WhatsApp. Reduz o atrito de
 * "nao sei o que escrever", comum em quem esta pesquisando pela primeira vez.
 */
export function whatsappCom(mensagem?: string): string {
  if (!mensagem) return contato.whatsappLink;
  return `${contato.whatsappLink}?text=${encodeURIComponent(mensagem)}`;
}
