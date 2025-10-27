
  const materiasContainer = document.getElementById('materias-container');
  const criterioInput = document.getElementById('criterio');

  // Lista inicial de bimestres
  let materias = [
    "Primeiro Bimestre", 
    "Segundo Bimestre", 
    "Terceiro Bimestre", 
    "Quarto Bimestre"
  ];

  function renderMaterias() {
    materiasContainer.innerHTML = '';
    materias.forEach((materia, index) => {
      const div = document.createElement('div');
      div.classList.add('input-group');
      div.innerHTML = `
        <label for="nota${index + 1}">${materia}:</label>
        <input type="number" id="nota${index + 1}" name="nota${index + 1}" min="0" max="10" placeholder="0 - 10" required>
      `;
      materiasContainer.appendChild(div);
    });
  }

  renderMaterias();

  // Adicionar novo bimestre
  document.getElementById('addMateria').addEventListener('click', () => {
    const nomeMateria = prompt("Digite o nome do novo bimestre:");
    if (nomeMateria && nomeMateria.trim() !== "") {
      materias.push(nomeMateria.trim());
      renderMaterias();
    }
  });

  // Remover último bimestre
  document.getElementById('removeMateria').addEventListener('click', () => {
    if (materias.length > 0) {
      materias.pop();
      renderMaterias();
    } else {
      alert("Não há mais bimestres para remover!");
    }
  });

  // Calcular média e verificar aprovação
  document.getElementById('calcForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const notas = [];
    materias.forEach((_, index) => {
      const valor = parseFloat(document.getElementById(`nota${index + 1}`).value) || 0;
      notas.push(valor);
    });

    const soma = notas.reduce((a, b) => a + b, 0);
    const media = (soma / notas.length).toFixed(2);

    // Pega o valor configurado pelo usuário
    const criterio = parseFloat(criterioInput.value) || 5;

    // Critério de aprovação ajustável
    let status = media >= criterio ? 'Aprovado ✅' : 'Reprovado ❌';

    document.getElementById('result').textContent = 
      `Média Final: ${media} - ${status} (Critério: ${criterio})`;
  });