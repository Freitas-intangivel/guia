    const token = localStorage.getItem("token");
    if (!token) window.location.href = '/login.html';

    // Controle das abas
    document.querySelectorAll('.tab-button').forEach(button => {
      button.addEventListener('click', () => {
        document.querySelectorAll('.tab-button').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        button.classList.add('active');
        document.getElementById(button.dataset.tab).classList.add('active');
      });
    });

    // Criar curso
    document.getElementById("form-curso").addEventListener("submit", async (e) => {
  e.preventDefault();
  const curso = {
    titulo: document.getElementById('titulo').value,
    descricao: document.getElementById('descricao').value,
    data: document.getElementById('data').value,
    cidade: document.getElementById('cidade').value, // Importante: pegando valor do select
    beneficios: document.getElementById('beneficios').value
  };

  try {
    const res = await fetch("/professor/criar", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(curso)
    });
    // ...existing code...
  } catch (error) {
    console.error('Erro:', error);
    alert('Erro ao criar curso');
  }
});

    // Carregar oportunidades e candidatos
    async function carregarOportunidades() {
      try {
        const res = await fetch("/professor/oportunidades", {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) throw new Error('Erro ao carregar oportunidades');
        
        const oportunidades = await res.json();
        const container = document.getElementById("lista-oportunidades");
        container.innerHTML = "";
        
        oportunidades.forEach(op => {
          const div = document.createElement("div");
          div.className = "oportunidade-item";
          div.innerHTML = `
            <div class="oportunidade-header">
              <h4>${op.titulo}</h4>
              <span>${new Date(op.data).toLocaleDateString()}</span>
            </div>
            <p>${op.descricao}</p>
            ${op.beneficios ? `<p><strong>Benefícios:</strong> ${op.beneficios}</p>` : ''}
            <div class="candidatos-lista">
              <h5>Candidatos:</h5>
              <div id="candidatos-${op.id}">Carregando candidatos...</div>
            </div>
          `;
          container.appendChild(div);
          
          // Carregar candidatos para esta oportunidade
          carregarCandidatos(op.id);
        });
      } catch (error) {
        console.error('Erro:', error);
        alert('Erro ao carregar oportunidades');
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
    

    // Carregar oportunidades inicialmente
    carregarOportunidades();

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

// Adicionar cidade ao objeto do curso
document.getElementById("form-curso").addEventListener("submit", async (e) => {
  e.preventDefault();
  const curso = {
    titulo: titulo.value,
    descricao: descricao.value,
    data: data.value,
    cidade: document.getElementById('cidade').value,
    beneficios: beneficios.value
  };
  // ...resto do código continua igual
});

// Carregar cidades ao iniciar
carregarCidadesSP();