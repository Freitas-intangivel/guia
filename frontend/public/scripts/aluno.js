  const token = localStorage.getItem("token");
    if (!token) window.location.href = '/login.html';

    let todasOportunidades = [];

    // Função para carregar cidades de SP da API do IBGE
    async function carregarCidadesSP() {
      const select = document.getElementById('filterCity');
      select.innerHTML = '<option value="">Todas as cidades</option>';
      
      try {
        const response = await fetch('https://servicodados.ibge.gov.br/api/v1/localidades/estados/35/municipios');
        const municipios = await response.json();
        
        // Ordena municípios em ordem alfabética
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

    // Controle das abas
    document.querySelectorAll('.tab-button').forEach(button => {
      button.addEventListener('click', () => {
        document.querySelectorAll('.tab-button').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        button.classList.add('active');
        document.getElementById(button.dataset.tab).classList.add('active');
      });
    });

    async function carregarOportunidades() {
      try {
        const res = await fetch("/aluno/oportunidades", {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) throw new Error('Erro ao carregar oportunidades');
        
        todasOportunidades = await res.json();
        aplicarFiltros();
      } catch (error) {
        console.error('Erro:', error);
        alert('Erro ao carregar oportunidades');
      }
    }

    function aplicarFiltros() {
  const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
  const cidadeSelecionada = document.getElementById('filterCity').value;
  const dataSelecionada = document.getElementById('filterDate').value;

  console.log('Aplicando filtros:', { searchTerm, cidadeSelecionada, dataSelecionada });
  console.log('Total de oportunidades:', todasOportunidades.length);

  const oportunidadesFiltradas = todasOportunidades.filter(oportunidade => {
    // Filtro de texto
    const titulo = (oportunidade.titulo || '').toLowerCase();
    const descricao = (oportunidade.descricao || '').toLowerCase();
    const matchSearch = !searchTerm || 
                       titulo.includes(searchTerm) || 
                       descricao.includes(searchTerm);

    // Filtro de cidade
    const matchCity = !cidadeSelecionada || 
                     (oportunidade.cidade && 
                      oportunidade.cidade.toLowerCase() === cidadeSelecionada.toLowerCase());

    // Debug
    if (cidadeSelecionada) {
      console.log('Cidade da oportunidade:', oportunidade.cidade);
      console.log('Cidade selecionada:', cidadeSelecionada);
      console.log('Match cidade:', matchCity);
    }

    return matchSearch && matchCity;
  });

  console.log('Oportunidades filtradas:', oportunidadesFiltradas.length);

  // Separar por tipo
  const empregos = oportunidadesFiltradas.filter(o => o.tipo === 'emprego');
  const cursos = oportunidadesFiltradas.filter(o => o.tipo === 'curso');

  renderizarLista(empregos, 'lista-empregos');
  renderizarLista(cursos, 'lista-cursos');
}

// Modifique também a função renderizarLista para garantir que a cidade apareça:
function renderizarLista(oportunidades, containerId) {
  const container = document.getElementById(containerId);
  
  if (oportunidades.length === 0) {
    container.innerHTML = '<p>Nenhuma oportunidade encontrada</p>';
    return;
  }

  container.innerHTML = oportunidades.map(o => `
    <div class="card">
      <h3>${o.titulo}</h3>
      <p>${o.descricao}</p>
      <p><strong>Cidade:</strong> ${o.cidade || 'Não informada'}</p>
      ${o.data ? `<p><strong>Data:</strong> ${new Date(o.data).toLocaleDateString()}</p>` : ''}
      ${o.beneficios ? `<p><strong>Benefícios:</strong> ${o.beneficios}</p>` : ''}
      ${o.remuneracao ? `<p><strong>Remuneração:</strong> ${o.remuneracao}</p>` : ''}
      <button class="btn" onclick="candidatar(${o.id})">Candidatar-se</button>
    </div>
  `).join('');
}

// Adicione eventos para os filtros
document.getElementById('filterCity').addEventListener('change', aplicarFiltros);
document.getElementById('filterDate').addEventListener('change', aplicarFiltros);

    async function candidatar(id) {
      try {
        const res = await fetch("/aluno/candidatar", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ id_oportunidade: id })
        });
        const data = await res.json();
        alert(data.message || 'Candidatura realizada com sucesso!');
      } catch (error) {
        console.error('Erro:', error);
        alert('Erro ao realizar candidatura');
      }
    }

    // Inicialização: primeiro carrega as cidades, depois as oportunidades
    (async () => {
      await carregarCidadesSP();
      await carregarOportunidades();
    })();

    // Evento de busca ao digitar
    let timeoutBusca;
    document.getElementById('searchInput').addEventListener('input', () => {
      clearTimeout(timeoutBusca);
      timeoutBusca = setTimeout(aplicarFiltros, 300);
    });