// ...existing code...
document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;

  try {
    const response = await fetch('/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, senha })
    });

    // lê o corpo UMA vez como texto e tenta parsear JSON
    const text = await response.text();
    let data = null;
    try {
      data = text ? JSON.parse(text) : null;
    } catch (err) {
      console.warn('Resposta do servidor não era JSON:', text);
    }

    if (response.ok) {
      if (!data || !data.token) {
        throw new Error('Resposta inválida do servidor (token ausente)');
      }
      localStorage.setItem('token', data.token);
      localStorage.setItem('userType', data.tipo);
      localStorage.setItem('userName', data.nome);
      switch (data.tipo) {
        case 'aluno': window.location.href = '/aluno.html'; break;
        case 'professor': window.location.href = '/professor.html'; break;
        case 'empresa': window.location.href = '/empresa.html'; break;
        default: window.location.href = '/';
      }
    } else {
      const msg = (data && data.message) ? data.message : text || `Erro ${response.status}`;
      console.error('Login falhou:', response.status, msg);
      alert(msg);
    }
  } catch (err) {
    console.error('Erro na requisição de login:', err);
    alert(err.message || 'Erro ao fazer login');
  }
});
// ...existing code...