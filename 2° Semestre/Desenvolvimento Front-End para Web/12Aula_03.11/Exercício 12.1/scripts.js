// index.html — os locais do guia chegam de um arquivo.
const statusLocais = document.getElementById('status-locais');

const carregarLocais = async () => {
  statusLocais.textContent = 'Carregando…';
  try {
    const resposta = await fetch('dados-guia.json');
    if (!resposta.ok) {
      statusLocais.textContent = 'Erro ao buscar os locais.';
      return;
    }
    const dados = await resposta.json();
    renderizarLocais(dados.locais);
    statusLocais.textContent = '';
  } catch {
    statusLocais.textContent = 'Falha de rede — sirva a pasta por HTTP.';
  }
};

carregarLocais();
