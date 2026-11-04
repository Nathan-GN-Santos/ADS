# Spec — os cards do guia ganham Bootstrap

> Contrato desta tarefa — e este arquivo é um **esqueleto**. Cada seção
> diz o que preencher e onde pesquisar. A spec final é escrita por você
> **antes** de pedir código à IA: pedido genérico ("aplique Bootstrap")
> devolve mudança genérica que ignora seu projeto.
>
> Fontes de pesquisa: `AGENTS.md` (mapa e invariantes do projeto),
> o código (`index.html`, `index.css`, `scripts.js`, `cola.js`),
> a documentação do Bootstrap e o enunciado/requisitos do exercício.

## 1. Objetivo e resultado esperado [fixa]

Os cards de locais da página inicial passam a usar classes Bootstrap —
grid responsivo, card, imagem, corpo, título, texto e ação. Fora do
objetivo: refatorar as demais páginas, mudar lógica ou conteúdo.

## 2. Contexto/arquitetura — preencha

Descreva com suas palavras como os cards chegam à tela hoje:

- Quem faz o `fetch` e de qual arquivo?
- Quem desenha cada card e injeta onde?
- Como os filtros sabem a categoria de um card?

_Dica: `AGENTS.md` → "Mapa de arquivos" e "Fluxo de dados"; confira no
código se bate._

## 3. Escopo incluído — preencha

Liste os arquivos e regiões que a IA **pode** alterar nesta tarefa.
Base: enunciado + `requisitos.md`.

## 4. Fora de escopo — preencha

Liste o que está congelado (arquivos, funções, comportamentos). Se a IA
sugerir tocar algo desta lista, a resposta é recusar ou pedir
autorização — escreva isso na sua spec também.

## 5. Plano visual — pesquise e decida

Abra a documentação do Bootstrap e registre suas escolhas antes de gerar:

- Grade: quais classes no contêiner e/ou em cada card? (pesquise
  `row`, `row-cols`, `col-*`, `g-*`)
- Card: quais classes compõem um card com imagem, título, texto e ação?
  (pesquise `card`, `card-img-top`, `card-body`, `card-title`,
  `card-text`, `btn`, utilitários de altura)
- O CSS próprio em `index.css`: quais regras conflitam com o Bootstrap
  e saem? O que fica e por quê? (cuidado: `.card` próprio colide com o
  componente — nome igual, decisões diferentes)

Justifique cada escolha: "o que esta classe declara?".

## 6. Arquivos — preencha

Monte a tabela a partir das seções 3 e 4:

| A IA pode alterar | A IA não pode alterar |
|---|---|
| | |

## 7. Restrições técnicas — pesquise e decida

- Bootstrap via **CDN** — pesquise os endereços na doc oficial; fixe a
  versão exata (a mesma em spec, código e registro).
- O bundle JS entra ou não? Decida e documente o critério.
- Sem pacotes, backend ou build.
- CSS próprio residual: qual a política?

## 8. Contratos de integração — preencha (a seção mais importante)

O JavaScript procura elementos e lê atributos do HTML para saber onde
agir — renomear um nome sem atualizar quem o consome quebra a conexão.
Vasculhe `index.html`, `scripts.js` e `cola.js` e preencha:

| Ponto de conexão (id, `data-*`, formato) | Quem consome | O que quebra se mudar |
|---|---|---|
| | | |

Pergunte-se também: o filtro precisa esconder o card **inteiro** — em
qual elemento o atributo de categoria precisa ficar?

## 9. Critérios de aceite testáveis — preencha

Transforme os requisitos em afirmações que dá para testar no navegador.
"Os 4 cards vêm do JSON" é testável; "ficou bonito" não é.

## 10. Procedimento com a IA [fixa]

1. IA lê `AGENTS.md` + esta `spec.md` (inclua no contexto se preciso).
2. Peça o **plano ou diff proposto** antes de qualquer alteração.
3. Aplique a mudança limitada; rode por HTTP local e teste.
4. Revise o diff: tocou arquivo fora do escopo? Recuse ou renegocie.
5. Falhou? A evidência (console, screenshot, trecho) volta ao pedido.
6. Marque a checklist só depois de testar cada item.

## 11. Registro pós-execução — preencha ao final

- Classes escolhidas e por quê:
- Arquivos efetivamente alterados:
- Testes realizados:
- Primeira falha encontrada e evidência usada:
- O que a IA entregou fora/errado em relação à spec:
- Pendências:

## 12. Checklist de aceite — monte a partir da seção 9

Itens estruturais já dados; complete com os seus critérios testáveis:

- [ ] Servido por HTTP local (`file://` não testa `fetch`).
- [ ] Console sem erros novos.
- [ ] Diff confere: nenhum arquivo fora do escopo alterado.
- [ ] Consigo explicar cada classe aplicada — nada sem justificativa ficou.
- [ ] _(seu critério da seção 9)_
- [ ] _(seu critério da seção 9)_
- [ ] _(seu critério da seção 9)_
- [ ] _(adicione quantos precisar — regressão: filtros, `?id=`, storage, responsividade)_
