// sugerir.html — o form responde, a lista vive em estado e o estado persiste.
const form = document.getElementById('sugestao');
const nomeInput = document.getElementById('nome');
const localInput = document.getElementById('local');
const motivoInput = document.getElementById('motivo');
const erro = document.getElementById('erro');
const saida = document.getElementById('saida');
const lista = document.getElementById('lista');
 
// Única fonte de verdade: o array em memória, carregado do localStorage.
const sugestoes = JSON.parse(localStorage.getItem('sugestoes')) || [];
 
// Grava o estado atual. Chamada a cada mudança (adicionar/remover).
const salvar = () => {
  localStorage.setItem('sugestoes', JSON.stringify(sugestoes));
};
 
const renderizar = () => {
  lista.innerHTML = '';
  sugestoes.forEach((item, i) => {
    const li = document.createElement('li');
    const span = document.createElement('span');
    span.textContent = item; // textContent: conteúdo do usuário nunca vira HTML
    const btn = document.createElement('button');
    btn.textContent = 'Remover';
    btn.dataset.indice = i;
    li.appendChild(span);
    li.appendChild(btn);
    lista.appendChild(li);
  });
};
 
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const nome = nomeInput.value.trim();
  const local = localInput.value.trim();
  const motivo = motivoInput.value.trim();
 
  if (!nome || !local || !motivo) {
    erro.textContent = 'Preencha todos os campos.';
    erro.classList.add('erro');
    saida.textContent = '';
    saida.classList.remove('ok');
    return;
  }
 
  erro.textContent = '';
  erro.classList.remove('erro');
  sugestoes.push(`${local} — ${motivo} (por ${nome})`); // 1. altera o estado
  salvar();                                              // 2. salva
  renderizar();                                          // 3. renderiza
  saida.textContent = 'Sugestão registrada!';
  saida.classList.add('ok');
  form.reset();
});
 
lista.addEventListener('click', (e) => {
  if (e.target.tagName === 'BUTTON') {
    sugestoes.splice(Number(e.target.dataset.indice), 1); // 1. altera o estado
    salvar();                                              // 2. salva
    renderizar();                                          // 3. renderiza
  }
});
 
// Na abertura da página, mostra o que veio do localStorage.
renderizar();