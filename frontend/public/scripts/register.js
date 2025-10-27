
document.getElementById('registerForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const dados = {
    nome: document.getElementById('nome').value,
    email: document.getElementById('email').value,
    senha: document.getElementById('senha').value,
    tipo: document.getElementById('tipo').value
  };

  try {
    const res = await fetch('http://localhost:4000/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(dados)
    });

    const data = await res.json();

    if (res.ok) {
      alert('Registro realizado com sucesso!');
      window.location.href = '/login.html';
    } else {
      alert(data.message || 'Erro ao registrar');
    }

  } catch (error) {
    alert('Erro ao conectar com servidor');
  }
});