# Casannova Residencial Geriátrico — briefing para o agente de código

Este arquivo é o contexto completo do projeto. Leia antes de qualquer alteração.

## O que é este projeto

Site institucional do Casannova Residencial Geriátrico, em Cuiabá/MT. Este repositório (`casannova2026/casannova`) hoje contém apenas uma **página de manutenção provisória** (`index.html` + `logo.png`), publicada no ar em `https://casannova.com.br`. O objetivo é substituí-la pelo site definitivo.

## Infraestrutura (já pronta — não mexer sem necessidade)

- **Domínio:** `casannova.com.br`, DNS no Registro.br (13 registros: e-mail + hospedagem).
- **Hospedagem:** GitHub Pages, deploy automático a partir da branch `main`, pasta raiz. Site **estático** — sem PHP, sem banco de dados, sem build server-side.
- **Deploy:** qualquer `git push` na branch `main` publica em ~1 minuto. Não há CI/CD adicional.
- **HTTPS:** certificado automático via GitHub (Let's Encrypt), "Enforce HTTPS" deve estar ativo.
- **Arquivo `CNAME`** na raiz do repositório contém `casannova.com.br` — **não apagar nem renomear**, é o que amarra o domínio ao Pages.
- **E-mail:** `@casannova.com.br` no Zoho Mail, com SPF/DKIM/DMARC configurados. Não relacionado ao site, mas o formulário de contato (se houver) deve respeitar isso — ver seção Formulário.

## Stack escolhida

**Astro + Tailwind CSS.**

- Astro gera HTML estático puro no output final — o GitHub Pages serve normalmente, sem servidor, sem runtime Node em produção.
- Componentização (header, footer, card de serviço, layout de página) evita repetir HTML entre páginas.
- Tailwind para estilização — visual atual, sem escrever CSS customizado extenso.
- **Build automático via GitHub Actions**: a cada push em `main`, uma Action roda `astro build` e publica o output (pasta `dist/`) no Pages. Configurar o workflow em `.github/workflows/deploy.yml` usando a action oficial `withastro/action` ou `actions/deploy-pages`. Isso substitui o deploy "Deploy from a branch" usado na página de manutenção — trocar para "GitHub Actions" em Settings → Pages → Source quando este projeto substituir a página atual.
- O `CNAME` (`casannova.com.br`) deve ser preservado — em Astro, colocar o arquivo `CNAME` na pasta `public/` para que ele seja copiado ao `dist/` no build.

## Restrições técnicas obrigatórias

- **Output final estático.** Nada de backend próprio, banco de dados, ou runtime server-side em produção — só o que o `astro build` gera.
- **Nomes de arquivo de imagem fixos e previsíveis.** Ex.: `src/assets/img/foto-01.jpg` ou `public/img/foto-01.jpg`. O dono troca fotos substituindo o arquivo pelo mesmo nome, sem tocar em código. Não gerar nomes com hash ou timestamp — cuidado com o processamento de imagens do Astro (`astro:assets`), que por padrão gera nomes com hash; se usar, documentar isso para o cliente ou preferir `public/` para as imagens que ele vai trocar manualmente.
- **Uma pasta única de imagens**, não espalhar por várias pastas.
- **Sem CMS, sem painel admin.** Decisão deliberada — o cliente edita fotos manualmente pelo navegador do GitHub, substituindo arquivos em `public/img/`.
- **Formulário de contato não pode depender de backend próprio** (não há servidor). Usar serviço externo (Formspree, Web3Forms, ou similar) ou, mais simples e adequado ao público, **botão direto de WhatsApp**.
- **Meta `noindex` da página atual deve ser removida** no site definitivo, senão o Google nunca indexa.
- **Favicon não existe hoje** — criar um novo a partir do logo.
- **JavaScript só como camada extra.** O site funcionava sem nenhum `<script>` e essa é a premissa a manter: o menu do celular é `<details>` puro, as animações são CSS. O carrossel de fotos e o visualizador ampliado (`CarrosselFotos.astro`, `Lightbox.astro`) são as únicas exceções, e são progressivos — sem JS o carrossel ainda rola com o dedo e as fotos continuam visíveis. Nada essencial (contato, navegação, conteúdo) pode depender de script.

## Identidade visual

- **Logo:** `logo.png` neste repositório. Original é pequeno (260×60px, fundo levemente acinzentado, não é PNG transparente). Baixa resolução — se o cliente tiver versão vetorial (AI/EPS/SVG) ou em alta resolução, pedir antes de finalizar o header/favicon.
- **Sem paleta de cores documentada** do site antigo (Joomla genérico). A página de manutenção atual usa um verde oliva (`#5f6b3f`) e vermelho (`#b5232c`) inspirados no logo (folhas/flor). Pode servir de partida, mas não é uma marca oficial — vale validar com o cliente.
- **Tom:** acolhedor, humano, sem jargão corporativo. Público-alvo inclui idosos e famílias decidindo onde internar um parente — evitar frieza institucional.

## Conteúdo (extraído do site antigo, para reaproveitar/reescrever)

> ### ⚠ Correções da diretoria — 05/08/2026
>
> O conteúdo desta seção veio do site antigo e **está desatualizado nestes
> pontos**. O que vale é a lista abaixo; a fonte de verdade no código é
> `src/data/site.ts` e `src/data/servicos.ts`.
>
> - **Telefone fixo (65) 3054-4445 saiu.** Só o celular **(65) 99947-6305**,
>   que atende ligação e WhatsApp.
> - **Endereço:** Rua José Villanova Torres, Quadra 12, nº 150 — Boa Esperança,
>   Cuiabá/MT. (Era "Rua 05" no material antigo.)
> - **Visita médica é 1x por semana**, clínica e geriátrica — não 3x.
> - **Não há terapeuta ocupacional** na equipe.
> - **A piscina não é aquecida.**
> - **Há sala de TV** entre os ambientes.

### Textos institucionais

**Quem somos** (texto literal do site antigo, pode reescrever mas mantém a essência):

> O Residencial Geriátrico CASANNOVA foi projetado para proporcionar conforto, qualidade de vida e principalmente muito carinho. Disponibilizamos uma estrutura de produtos e serviços que prima pelo bem-estar e tranquilidade de nossos clientes, oferecendo-lhes apoio e suporte durante as 24 horas. Nosso ideal é oferecer aos residentes uma extensão de seus lares, assegurando seu conforto, segurança, apoio, solidariedade e assistência especializada com uma equipe multiprofissional (médico, fisioterapeuta ocupacional, nutricionista e enfermagem 24 horas).
>
> Nossa visão é ser o residencial de referência em moradia para idosos em Cuiabá, através do atendimento e constante qualificação da equipe multiprofissional. Nossa missão é promover qualidade de vida aos nossos clientes e aos seus familiares através de um atendimento solidário aliado ao conhecimento mais atual em Gerontologia. Nosso lema é proporcionar qualidade de vida ao idoso.

### Serviços (12 destaques, resumo de cada)

| Serviço | Resumo |
|---|---|
| Visita médica 3x/semana | Acompanhamento geriátrico periódico |
| 6 refeições diárias balanceadas | Café da manhã, lanche da manhã, almoço, lanche da tarde, jantar, ceia — com nutricionista |
| Equipe de enfermagem completa | 24h/7 dias, incluindo fins de semana e feriados |
| Fisioterapia 5x/semana | Individual e/ou grupo, com fisioterapeuta gerontóloga |
| Hidroterapia 1x/semana | Piscina aquecida, com fisioterapeuta |
| Higienização das roupas pessoais | Lavanderia terceirizada |
| Nutricionista | Prevenção de dislipidemia, hipertensão, diabetes |
| Psicólogo 1x/semana | Atendimento a idosos e familiares |
| Ambulância 24h | Convênio com empresa de emergência |
| Arrumadeira e limpeza diária | Equipe de limpeza + governanta |
| Terapia ocupacional em grupo | Manutenção/restauração de capacidades funcionais |
| Roupas de cama e banho fornecidas | Kit enxoval na chegada |

Serviços adicionais mencionados no site antigo (sem card próprio): monitoramento por câmeras, atividades e eventos (culinária, jogos, cinema, musicoterapia, artesanato, comemorações de datas).

**Recomendação:** consolidar em uma única página "Serviços" bem categorizada (saúde/cuidado, alimentação, bem-estar/atividades, conveniência), em vez de 12 subpáginas individuais como no site antigo — isso era ruído de SEO, não estrutura útil.

### Estrutura física

Galeria de fotos das instalações, sem legendas no site antigo. Se possível, pedir ao cliente legendas por ambiente (quartos, refeitório, área de fisioterapia, jardim etc.) para dar contexto.

### Contato

```
Casannova Residencial Geriátrico
Rua 05, Quadra 12, nº 150 — Bairro Boa Esperança
Cuiabá — MT, CEP 78068-390

Telefone: (65) 3054-4445
WhatsApp: (65) 9 9947-6305  →  https://wa.me/5565999476305
E-mail:   diretoria@casannova.com.br

Instagram: https://www.instagram.com/residencialgeriatricocasannova/
Facebook:  https://www.facebook.com/Casannova-Residencial-Geri%C3%A1trico-179004249653213/
```

Ícones de Twitter/YouTube/FriendFeed/Scribd que existiam no rodapé antigo **não são contas reais** — lixo de template, não reproduzir.

### Fotos/álbuns antigos

5 álbuns de eventos de 2016–2018 (Festa Junina, aniversários, certificado empresarial, Dia do Idoso), 33 fotos ao todo, sem legendas. Baixa prioridade — perguntar ao cliente se quer manter histórico ou recomeçar só com conteúdo atual.

## Acervo de imagens disponível

Backup completo do site antigo em `Downloads\casannova-backup\` (fora deste repositório). **Resoluções são baixas para padrões atuais:**

| Conjunto | Resolução | Qtd |
|---|---|---|
| Slides do carrossel | 1171×600 | 9 |
| Fotos da estrutura | 640×426 | 9 |
| Fotos dos álbuns (originais) | 700×450 | 33 |
| Cards de serviços | variado, baixo | 15 |
| Logo | 260×60 | 1 |

**Resolvido em agosto/2026:** o residencial enviou 9 fotos profissionais, já tratadas e publicadas em `public/img/` (`hero.jpg` + `foto-01` a `foto-08`). O acervo antigo não é mais usado. As fotos novas misturam orientações (deitada, em pé, quadrada) — por isso a home usa carrossel de altura fixa e a página Estrutura usa mosaico em colunas: nenhuma foto é recortada. Ver `FOTOS.md` e `src/data/galeria.ts`.

## Estrutura de páginas sugerida

- **Home** — hero (foto/CTA), diferenciais, prova social, CTA de contato/WhatsApp
- **Quem somos** — história, missão, visão, equipe
- **Serviços** — lista única categorizada
- **Estrutura** — galeria com legendas
- **Fotos/eventos** (opcional)
- **Contato** — formulário ou WhatsApp, endereço, mapa

Usar URLs limpas (`/quem-somos`, `/servicos`), diferente do site antigo que usava query strings do Joomla.

## Coisas que faltam confirmar com o cliente

1. Manter os álbuns antigos ou recomeçar?
2. Fotos novas em alta resolução?
3. Logo em vetor?
4. Paleta de cores oficial da marca (se existir)?
5. Manter 12 subpáginas de serviço ou consolidar em uma página?

## Workflow de desenvolvimento

```powershell
Set-Location C:\casannova-site
# editar arquivos
git add .
git commit -m "descricao da mudanca"
git push
```

Publica automaticamente em ~1 minuto via GitHub Pages. Sem staging separado — `main` é produção.
