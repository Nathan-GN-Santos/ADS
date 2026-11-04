const status = document.getElementById('status');
const id = new URLSearchParams(location.search).get('id');

const carregarDetalhe = async () => {
  try {
    const resposta = await fetch('dados-guia.json');
    if (!resposta.ok) {
      status.textContent = 'Erro ao buscar os dados.';
      return;
    }
    const dados = await resposta.json();
    const local = dados.locais[Number(id)];
    if (!local) {
      status.textContent = 'Local não encontrado.';
      return;
    }
    mostrarDetalhe(local);
    status.textContent = '';
  } catch {
    status.textContent = 'Falha de rede — sirva a pasta por HTTP.';
  }
};

carregarDetalhe();
