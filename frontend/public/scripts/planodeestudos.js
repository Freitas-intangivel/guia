function criarTarefa(texto) {
      const li = document.createElement('li');
      li.contentEditable = "true";
      li.innerHTML = `${texto} <span class="remover">✖</span>`;
      return li;
    }

    // Adicionar tarefa
    document.querySelectorAll('.add-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.site-card');
        const input = card.querySelector('.nova-tarefa');
        const valor = input.value.trim();
        if(valor){
          const ul = card.querySelector('.tarefas');
          ul.appendChild(criarTarefa(valor));
          input.value = '';
        }
      });
    });

    // Remover tarefa
    document.addEventListener('click', e => {
      if(e.target.classList.contains('remover')){
        e.target.parentElement.remove();
      }
    });

    // Adicionar tarefa ao pressionar Enter
    document.querySelectorAll('.nova-tarefa').forEach(input => {
      input.addEventListener('keypress', e => {
        if(e.key === 'Enter'){
          e.preventDefault();
          input.nextElementSibling.click();
        }
      });
    });