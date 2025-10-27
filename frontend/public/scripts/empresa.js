
    const token = localStorage.getItem("token");
    if (!token) window.location.href = '/login.html';

    // abas
    document.querySelectorAll('.tab-button').forEach(button => {
      button.addEventListener('click', () => {
        document.querySelectorAll('.tab-button').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        button.classList.add('active');
        document.getElementById(button.dataset.tab).classList.add('active');
      });
    });

    // criar vaga
    document.getElementById("form-vaga").addEventListener("submit", async (e) => {
  e.preventDefault();
  const vaga = {
    titulo: document.getElementById('titulo').value,
    descricao: document.getElementById('descricao').value,
    data: document.getElementById('data').value,
    cidade: document.getElementById('cidade').value, // Importante: pegando valor do select
    beneficios: document.getElementById('beneficios').value,
    remuneracao: document.getElementById('remuneracao').value
  };

  try {
    const res = await fetch("/empresa/criar", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(vaga)
    });
    // ...existing code...
  } catch (error) {
    console.error('Erro:', error);
    alert('Erro ao criar vaga');
  }
});

    // carregar vagas
    async function carregarVagas() {
      try {
        const res = await fetch("/empresa/vagas", { headers: { Authorization: `Bearer ${token}` }});
        if (!res.ok) throw new Error('Erro ao carregar vagas');
        const vagas = await res.json();
        const container = document.getElementById("lista-oportunidades");
        container.innerHTML = "";
        vagas.forEach(v => {
          const div = document.createElement("div");
          div.className = "oportunidade-item";
          div.innerHTML = `
            <div class="oportunidade-header">
              <h4>${v.titulo}</h4>
              <span>${v.data ? new Date(v.data).toLocaleDateString() : ''}</span>
            </div>
            <p>${v.descricao}</p>
            ${v.beneficios ? `<p><strong>Benefícios:</strong> ${v.beneficios}</p>` : ''}
            ${v.remuneracao ? `<p><strong>Remuneração:</strong> ${v.remuneracao}</p>` : ''}
            <div class="candidatos-lista">
              <h5>Candidatos:</h5>
              <div id="candidatos-${v.id}">Carregando candidatos...</div>
            </div>
          `;
          container.appendChild(div);
          carregarCandidatos(v.id);
        });
      } catch (err) {
        console.error(err);
        alert('Erro ao carregar vagas');
      }
    }

    // ...existing code...
async function carregarCandidatos(idOportunidade) {
  try {
    const res = await fetch(`/professor/oportunidade/${idOportunidade}/candidatos`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (!res.ok) throw new Error('Erro ao carregar candidatos');
    
    const candidatos = await res.json();
    const container = document.getElementById(`candidatos-${idOportunidade}`);
    container.innerHTML = candidatos.length === 0 ? 
      '<p>Nenhum candidato até o momento</p>' : 
      candidatos.map(c => `
        <div class="candidato-item">
          <span>${c.nome} - ${c.email}</span>
          <button 
            onclick="window.location.href='/perfil-usuario.html?id=${c.id}'"
            class="ver-perfil-btn">
            Ver Perfil
          </button>
        </div>
      `).join('');
  } catch (error) {
    console.error('Erro:', error);
    document.getElementById(`candidatos-${idOportunidade}`).innerHTML = 
      '<p>Erro ao carregar candidatos</p>';
  }
}

    carregarVagas();


    async function carregarCidadesSP() {
  const select = document.getElementById('cidade');
  select.innerHTML = '<option value="">Selecione a cidade</option>';
  
  try {
    const response = await fetch('https://servicodados.ibge.gov.br/api/v1/localidades/estados/35/municipios');
    const municipios = await response.json();
    
    municipios.sort((a, b) => a.nome.localeCompare(b.nome));
    
    municipios.forEach(municipio => {
      const option = document.createElement('option');
      option.value = municipio.nome;
      option.textContent = municipio.nome;
      select.appendChild(option);
    });
  } catch (error) {
    console.error('Erro ao carregar cidades:', error);
  }
}

// Adicionar cidade ao objeto da vaga
document.getElementById("form-vaga").addEventListener("submit", async (e) => {
  e.preventDefault();
  const vaga = {
    titulo: document.getElementById('titulo').value,
    descricao: document.getElementById('descricao').value,
    data: document.getElementById('data').value || null,
    cidade: document.getElementById('cidade').value,
    beneficios: document.getElementById('beneficios').value || null,
    remuneracao: document.getElementById('remuneracao').value || null
  };
  // ...resto do código continua igual
});

// Carregar cidades ao iniciar
carregarCidadesSP();

