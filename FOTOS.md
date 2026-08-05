# Guia de fotos do site

As fotos do site já estão no ar. Este arquivo diz **qual foto é qual** e como
trocar qualquer uma delas sem mexer em código.

Se um arquivo for apagado por engano, o site não quebra: aparece um espaço
tracejado no lugar, com o nome do arquivo escrito dentro.

---

## Como trocar uma foto (sem mexer em código)

1. Acesse a pasta [`public/img/`](public/img/) no GitHub.
2. Clique em **Add file → Upload files**.
3. Arraste a foto já **renomeada** conforme a tabela abaixo.
4. Escreva uma descrição curta em *Commit changes* e confirme.
5. Em cerca de 1 minuto o site atualiza sozinho.

Para **substituir** uma foto que já existe, suba um arquivo com o mesmo nome —
o GitHub sobrescreve. O nome precisa ser idêntico, inclusive a extensão em
minúsculas (`.jpg`, não `.JPG`).

> Os nomes são fixos de propósito. É isso que permite trocar as fotos sem
> precisar editar nenhuma página.

---

## Lista de fotos

| Arquivo | Ambiente | Onde aparece |
|---|---|---|
| `hero.jpg` | Pátio, pergolado e piscina | Abertura da página inicial |
| `foto-01.jpg` | Apartamento individual | Carrossel da home e página Estrutura |
| `foto-02.jpg` | Apartamento duplo | idem |
| `foto-03.jpg` | Apartamento para três | idem |
| `foto-04.jpg` | Refeitório | idem |
| `foto-05.jpg` | Sala de fisioterapia | idem |
| `foto-06.jpg` | Piscina aquecida | idem |
| `foto-07.jpg` | Entrada e jardim | idem |
| `foto-08.jpg` | Fachada vista da rua | idem |

Fotos **deitadas, em pé ou quadradas** funcionam: o carrossel da home mantém
todas na mesma altura e a página Estrutura monta um mosaico. Nenhuma foto é
recortada.

**Uma ressalva:** se a foto nova tiver formato diferente da que ela substitui
(por exemplo, entra uma deitada no lugar de uma em pé), avise — há dois números
por foto em `src/data/galeria.ts` que precisam acompanhar, senão o espaço
reservado fica com a proporção antiga por um instante ao carregar a página.
Trocar por uma foto de formato parecido não exige nada.

### Quer acrescentar uma foto nova?

Subir `foto-09.jpg` sozinho não faz nada — a lista de fotos fica em
`src/data/galeria.ts`, com a legenda e a descrição de cada uma. Peça o ajuste.

---

## Como tirar as fotos

Qualquer celular atual serve.

**O que faz diferença:**

- **Luz do dia.** Abra cortinas e persianas, acenda as luzes do ambiente.
  Evite fotografar contra a janela — o ambiente fica escuro.
- **Ambiente arrumado.** Cama feita, mesa posta, sem objetos pessoais soltos,
  sem material de limpeza à vista.
- **Fotografe do canto do ambiente**, na altura do peito. Mostra mais espaço e
  passa melhor a dimensão do lugar.
- **Uma foto por ambiente já basta**, mas tire três ou quatro de cada e escolha
  a melhor depois.
- **Não use zoom digital.** Chegue mais perto em vez disso.
- **Arquivos muito pesados deixam o site lento.** As fotos atuais têm cerca de
  1600 pixels de lado e 100–300 KB cada. Se a foto do celular sair com 4 MB,
  peça para reduzir antes de subir.

---

## Importante: imagem de pessoas

**Não inclua residentes, familiares ou funcionários identificáveis sem
autorização por escrito.**

Fotografar idosos residentes exige consentimento formal — do próprio residente
ou de quem responde legalmente por ele. Sem esse documento assinado, a foto não
pode ir para o site.

As fotos atuais mostram apenas ambientes, sem pessoas — é o caminho recomendado
e não tem essa restrição.

Se quiser mostrar pessoas em atividade mais adiante, é possível — mas o
consentimento precisa vir antes, e vale guardar os documentos.
