# Site do Casannova Residencial Geriátrico

Site institucional estático, em Astro + Tailwind CSS, publicado no GitHub Pages
em [casannova.com.br](https://casannova.com.br).

O contexto do projeto (infraestrutura, conteúdo, decisões) está em
[AGENTS.md](AGENTS.md). O guia de fotos para o cliente está em
[FOTOS.md](FOTOS.md).

---

## Requisito de ambiente: Node 20 ou superior

**Node 18 não funciona**, apesar de o Astro 5 aceitá-lo formalmente.

O Tailwind 4 depende de `@tailwindcss/oxide`, um binário nativo cujo pacote
declara `engines: node >= 20`. No Node 18 o npm **pula silenciosamente** a
instalação desse binário (é uma dependência opcional), e o build falha com:

```
Cannot find module './tailwindcss-oxide.win32-x64-msvc.node'
```

Não é um erro de configuração — é o engine check. Instale Node 20+.

Se estiver preso no Node 18, dá para forçar o binário como paliativo:

```bash
npm install @tailwindcss/oxide-win32-x64-msvc --no-save --force
```

Isso resolve porque o binário é NAPI (ABI estável entre versões do Node). Mas o
`--no-save` significa que um `npm install` limpo derruba o paliativo de novo.
O CI usa Node 20 e não passa por isso.

---

## Comandos

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

```bash
npm run preview
```

O build sai em `dist/`. Nada de servidor: é HTML estático.

---

## Estrutura

| Caminho | O que é |
|---|---|
| `src/data/` | Fonte única de verdade: contatos, serviços, galeria |
| `src/layouts/BaseLayout.astro` | `<head>`, SEO, header, footer, barra mobile |
| `src/components/` | Componentes de UI |
| `src/pages/` | Uma rota por arquivo |
| `public/img/` | Imagens trocáveis pelo cliente, **nomes fixos** |
| `public/CNAME` | Amarra o domínio ao Pages — vai para `dist/` no build |

### Por que as imagens ficam em `public/`, não em `src/assets/`

Porque o cliente troca as fotos sozinho, pelo navegador do GitHub, substituindo
arquivos por nomes idênticos. O pipeline do Astro (`astro:assets`) renomeia tudo
com hash, o que quebraria esse fluxo. `public/` é copiado sem processamento.

O custo é não ter WebP nem `srcset` automáticos. Compensa-se pré-otimizando os
arquivos e usando `width`/`height` + `loading="lazy"`.

### `Foto.astro`

Checa em tempo de build se o arquivo existe em `public/`. Se não existir,
renderiza um placeholder **na proporção exata** da foto final, com o nome do
arquivo visível. Quando a foto aparece, ela ocupa o mesmo espaço e nada no
layout se desloca.

A proporção sai de `largura`/`altura` em `src/data/galeria.ts`, que são as
dimensões reais do arquivo.

### Fotos de proporções diferentes

O acervo mistura fotos deitadas, em pé e quadradas. Nenhuma é recortada:

- **Home** — `CarrosselFotos.astro`: faixa horizontal, todos os cartões com a
  mesma altura e a largura saindo da proporção real. A rolagem é nativa
  (`overflow-x` + `scroll-snap`); as setas são atalho, não mecanismo.
- **`/estrutura`** — `Galeria.astro`: mosaico em colunas CSS, cada foto na
  altura natural.
- **Ampliar** — `Lightbox.astro`: um `<dialog>` por página, compartilhado por
  todas as fotos. Nativo, então `Esc`, prisão de foco e retorno do foco vêm de
  graça. Os únicos `<script>` do site estão nesses dois componentes, e são
  progressivos: sem JS o carrossel ainda rola e as fotos continuam visíveis.

---

## Duas armadilhas já resolvidas (não reintroduzir)

**1. `CNAME` tem que existir na raiz E em `public/`.**

Enquanto o Pages estiver em "Deploy from a branch", quem amarra o domínio é o
`CNAME` da raiz. Removê-lo faz o GitHub desassociar o domínio customizado.
A cópia em `public/` é o que garante o `CNAME` no `dist/` depois da migração
para GitHub Actions. Só remova o da raiz **depois** que o deploy via Actions
estiver confirmado funcionando.

**2. O painel do menu mobile precisa de `hidden group-open:block`.**

Um filho de `<details>` com `position: absolute` escapa do mecanismo do
navegador que oculta o conteúdo fechado. Sem as classes explícitas, o menu
continua no layout com tamanho real e seus links seguem focáveis pelo teclado
e visíveis para leitores de tela, mesmo fechado.

---

## Publicação

O workflow em `.github/workflows/deploy.yml` está com gatilho **manual**
(`workflow_dispatch`) de propósito: enquanto o Pages estiver em "Deploy from a
branch", o passo `deploy-pages` falha.

Sequência do lançamento, na ordem:

1. ~~Colocar as fotos em `public/img/`~~ — feito, ver [FOTOS.md](FOTOS.md).
2. Mesclar na `main`.
3. Descomentar o gatilho `push` no workflow.
4. GitHub → **Settings → Pages → Source → "GitHub Actions"**.
5. Conferir a Action verde e o site no ar em `casannova.com.br`.
6. **Só então** remover `index.html`, `logo.png` e `CNAME` da raiz.

Inverter os passos 5 e 6 deixa o domínio em 404.
