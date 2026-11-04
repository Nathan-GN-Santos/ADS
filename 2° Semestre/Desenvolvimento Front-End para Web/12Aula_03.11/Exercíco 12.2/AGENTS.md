# AGENTS.md — Guia de Locais (exercício 12.2)

Instruções persistentes para qualquer agente/IA que trabalhe nesta pasta.
A `spec.md` define o escopo **desta** tarefa; este arquivo define as
convenções do projeto que não mudam a cada tarefa.

## Contexto

Guia estático de locais e eventos de Mogi das Cruzes. Front-end puro:
HTML + CSS próprio + JavaScript. Sem backend, sem build, sem pacotes.

## Mapa de arquivos

| Arquivo | Papel |
|---|---|
| `index.html` | Página inicial: header/menu, filtros, hero, `#cards` (nasce vazio), agenda, rodapé, CSS em `style.css` + `index.css` |
| `scripts.js` | `fetch('dados-guia.json')` → `renderizarLocais(dados.locais)` + mensagem em `#status-locais` |
| `cola.js` | Funções de desenho + filtros: `renderizarLocais()` cria os cards; `mostrarDetalhe()` preenche `local.html` |
| `dados-guia.json` | Catálogo dos 4 locais (nome, categoria, `filtro`, descrição, avaliação, endereço, horário, destaques, imagem, alt) |
| `local.html` + `scripts-local.js` | Página-modelo de detalhe; lê `?id=` via `URLSearchParams` |
| `sugerir.html` + `scripts-sugerir.js` | Form + lista de sugestões: estado → `renderizar()` → `localStorage`, remoção por delegação |
| `*.svg` | Imagens dos locais e do hero |

## Fluxo de dados

`index.html` carrega → `scripts.js` faz `fetch` do JSON → `cola.js`
(`renderizarLocais`) cria os cards em `#cards` com `data-categoria` e link
`local.html?id=<pos>`. Os filtros re-consultam `[data-categoria]` a cada
clique porque os cards nascem depois do fetch. Em `sugerir.html`, o
submit altera o array `sugestoes` → `salvar()` grava no `localStorage`
→ `renderizar()`; remoção por delegação na `<ul>` com `data-indice`.

## Limites desta tarefa

Somente mudança visual da região de cards: `index.html` (CDN/grade),
`index.css` (regras que conflitarem) e ajuste localizado em
`renderizarLocais()` dentro de `cola.js`. Todo o
restante está congelado.

## Invariantes

- `fetch('dados-guia.json')` e o id `cards` continuam iguais.
- `#status-locais` continua recebendo mensagens de carregamento/erro.
- Valores de `data-filtro` e `data-categoria` e o formato
  `local.html?id=N` não mudam.
- O filtro precisa continuar escondendo o card **inteiro** — o elemento
  com `data-categoria` deve ser o contêiner visível do card.
- Formato dos dados do JSON não muda.

## Regras de implementação

- Bootstrap **somente via CDN**, versão fixada em `5.3.8`. Sem bundle
  por hábito — só se um componente com comportamento JS for usado.
- Mudança mínima; não reescrever o projeto nem codificar cards no HTML.
- Sem dependências, build system ou backend.
- Preservar responsividade e acessibilidade (`alt`, foco, contraste).
- Texto vindo de dados entra por `textContent`; nada de `innerHTML`
  com conteúdo não confiável.

## Regras para a IA

- Ler `AGENTS.md` e `spec.md` antes de editar. Se a ferramenta não os
  carregar sozinha, inclua-os explicitamente no contexto do pedido.
- Produzir plano ou diff proposto antes de alterar.
- Respeitar o escopo; preferir diff mínimo; explicar cada alteração.
- Não modificar arquivos fora do escopo. Sugestão que toque item
  congelado deve ser recusada ou pedir autorização.
- Não tratar a saída como fato sem testar.

## Validação exigida

Servir por HTTP local (Live Server ou `python -m http.server`) —
`file://` bloqueia o `fetch`. Testar: 4 cards do JSON, 4 filtros, links
`?id=`, viewport estreita e larga, console limpo e fumaça em
`sugerir.html`. Comparar tudo com a checklist da `spec.md`.

## Conflitos

`spec.md` = escopo/critérios desta tarefa; `AGENTS.md` = convenções
persistentes. Em caso de contradição, não decidir em silêncio: apontar
o conflito e pedir confirmação.
