# Exercício 12.2 — pacote inicial

O guia completo no estado pós-12.1 + os dois documentos que dirigem a IA.

| Arquivo | Papel |
|---|---|
| `index.html`, `sugerir.html`, `local.html` | As três páginas do guia |
| `style.css` + `index.css`/`sugerir.css`/`local.css` | Skin comum + estilo de cada página — **só `index.css` entra no escopo** |
| `cola.js` | Desenho fornecido — **só `renderizarLocais()` entra no escopo** |
| `dados-guia.json` + `.svg` | Catálogo e imagens |
| `scripts.js`, `scripts-sugerir.js`, `scripts-local.js` | Estado pós-12.1 (fetch + storage + `?id=`) |
| `AGENTS.md` | Contexto persistente do projeto — inclua no pedido à IA |
| `spec.md` | **O contrato desta tarefa — esqueleto** — pesquise e preencha cada seção antes de usar |

## Fluxo

1. Revise a `spec.md` → monte o pedido com `AGENTS.md` + `spec.md`.
2. Peça o plano/diff proposto antes de aplicar.
3. Aplique, sirva por **HTTP local** (Live Server/`python -m http.server`)
   e marque a checklist item a item.
4. Preencha a seção 11 da spec com o registro.

Se perdeu o projeto, esta pasta é o ponto de partida.
