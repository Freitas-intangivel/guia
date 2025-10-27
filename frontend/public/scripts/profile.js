// ...existing code...
document.addEventListener('DOMContentLoaded', () => {
  const token = localStorage.getItem('token');
  if (!token) return window.location.href = './login.html';

  const form = document.getElementById('profileForm');
  const btnEdit = document.getElementById('btnEdit');
  const btnSave = document.getElementById('btnSave');
  const btnCancel = document.getElementById('btnCancel');
  const btnLogout = document.getElementById('btnLogout');
  const avatarEl = document.getElementById('avatar');
  const nomeDisplay = document.getElementById('nomeDisplay');
  const emailDisplay = document.getElementById('emailDisplay');
  const cidadeMeta = document.getElementById('cidadeMeta');
  const instituicaoMeta = document.getElementById('instituicaoMeta');
  const camposExtras = document.getElementById('camposExtras');

  let profileData = null;

  function safeSetText(el, value) { if (el) el.textContent = value || '—'; }
  function safeSetValue(id, value) { const el = document.getElementById(id); if (el) el.value = value || ''; }

  async function carregarPerfil() {
    try {
      const res = await fetch('/profile', { headers: { Authorization: `Bearer ${token}` }});
      if (!res.ok) throw new Error('Erro ao carregar perfil');
      profileData = await res.json();

      nomeDisplay.textContent = profileData.nome || 'Usuário';
      emailDisplay.textContent = profileData.email || '';
      safeSetText(cidadeMeta, `Cidade: ${profileData.cidade || '—'}`);
      safeSetText(instituicaoMeta, `Instituição: ${profileData.instituicao || '—'}`);
      avatarEl.textContent = (profileData.nome ? profileData.nome.charAt(0).toUpperCase() : 'U');

      safeSetValue('nome', profileData.nome);
      safeSetValue('telefone', profileData.telefone);
      safeSetValue('cidade', profileData.cidade);
      safeSetValue('descricao', profileData.descricao);

      camposExtras.innerHTML = '';
      if (profileData.tipo === 'aluno') {
        camposExtras.appendChild(createFieldNode('Instituição', 'instituicao', profileData.instituicao));
        camposExtras.appendChild(createFieldNode('RA/RGA', 'ra_rga', profileData.ra_rga));
      } else if (profileData.tipo === 'professor') {
        camposExtras.appendChild(createFieldNode('Instituição', 'instituicao_prof', profileData.instituicao));
        camposExtras.appendChild(createFieldNode('Registro/RS', 'rs', profileData.rs));
      } else if (profileData.tipo === 'empresa') {
        camposExtras.appendChild(createFieldNode('CNPJ', 'cnpj', profileData.cnpj));
      }

      updateDisplayFields();
    } catch (err) {
      console.error('Erro ao carregar perfil:', err);
      alert('Erro ao carregar perfil');
    }
  }

  function createFieldNode(labelText, inputId, value) {
    const wrapper = document.createElement('div');
    wrapper.className = 'field';
    const label = document.createElement('label');
    label.textContent = labelText;
    const display = document.createElement('div');
    display.id = 'display' + inputId.charAt(0).toUpperCase() + inputId.slice(1);
    display.className = 'display-text';
    display.textContent = value || '—';
    const input = document.createElement('input');
    input.id = inputId;
    input.className = 'editable';
    input.type = 'text';
    input.value = value || '';
    wrapper.appendChild(label);
    wrapper.appendChild(display);
    wrapper.appendChild(input);
    return wrapper;
  }

  function updateDisplayFields() {
    const ids = ['nome','telefone','cidade','descricao'];
    ids.forEach(id => {
      const displayEl = document.getElementById('display' + id.charAt(0).toUpperCase() + id.slice(1));
      const val = profileData && profileData[id] ? profileData[id] : '';
      if (displayEl) displayEl.textContent = val || '—';
    });
  }

  function enterEditMode() {
    form.classList.remove('view-mode');
    form.classList.add('edit-mode');
    btnEdit.classList.add('hidden');
  }
  function exitEditMode() {
    form.classList.remove('edit-mode');
    form.classList.add('view-mode');
    btnEdit.classList.remove('hidden');
  }

  btnEdit.addEventListener('click', enterEditMode);
  btnCancel.addEventListener('click', () => { exitEditMode(); carregarPerfil(); });

  btnSave.addEventListener('click', async () => {
    const dados = {
      nome: document.getElementById('nome').value,
      telefone: document.getElementById('telefone').value,
      cidade: document.getElementById('cidade').value,
      descricao: document.getElementById('descricao').value
    };

    if (profileData.tipo === 'aluno') {
      dados.instituicao = document.getElementById('instituicao') ? document.getElementById('instituicao').value : undefined;
      dados.ra_rga = document.getElementById('ra_rga') ? document.getElementById('ra_rga').value : undefined;
    } else if (profileData.tipo === 'professor') {
      dados.instituicao = document.getElementById('instituicao_prof') ? document.getElementById('instituicao_prof').value : undefined;
      dados.rs = document.getElementById('rs') ? document.getElementById('rs').value : undefined;
    } else if (profileData.tipo === 'empresa') {
      dados.cnpj = document.getElementById('cnpj') ? document.getElementById('cnpj').value : undefined;
    }

    try {
      const res = await fetch('/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(dados)
      });
      if (!res.ok) throw new Error('Erro ao atualizar perfil');
      alert('Perfil atualizado com sucesso!');
      exitEditMode();
      carregarPerfil();
    } catch (err) {
      console.error('Erro ao atualizar perfil:', err);
      alert('Erro ao atualizar perfil');
    }
  });

  btnLogout.addEventListener('click', () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userType');
    localStorage.removeItem('userName');
    window.location.href = './login.html';
  });

  carregarPerfil();
});
// ...existing code...