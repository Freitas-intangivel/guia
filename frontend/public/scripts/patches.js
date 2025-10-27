document.addEventListener('DOMContentLoaded', () => {
  const patchContainer = document.getElementById('patchContainer');

  async function carregarPatches() {
    try {
      const response = await fetch('http://localhost:4000/patches');
      const patches = await response.json();

      if (!patches || patches.length === 0) {
        patchContainer.innerHTML = `
          <div class="patch-card">
            <h3 class="patch-versao">Nenhuma atualização disponível.</h3>
          </div>
        `;
        return;
      }

      patchContainer.innerHTML = patches.map(patch => `
        <div class="patch-card">
          <h3 class="patch-versao">${patch.titulo}</h3>
          <ul class="patch-notas">
            ${patch.notas.map(n => `<li>${n}</li>`).join('')}
          </ul>
          <p class="patch-data">Versão ${patch.versao} — ${new Date(patch.data_lancamento).toLocaleDateString('pt-BR')}</p>
        </div>
      `).join('');
    } catch (error) {
      patchContainer.innerHTML = `
        <div class="patch-card">
          <h3 class="patch-versao">Erro ao carregar atualizações</h3>
          <p>${error.message}</p>
        </div>
      `;
    }
  }

  carregarPatches();
});
