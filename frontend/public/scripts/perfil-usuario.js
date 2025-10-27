        const token = localStorage.getItem('token');
        if (!token) window.location.href = '/login.html';

        const params = new URLSearchParams(window.location.search);
        const userId = params.get('id');

        async function carregarPerfil() {
            try {
                const response = await fetch(`/profile/aluno/${userId}`, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });

                if (!response.ok) {
                    throw new Error('Erro ao carregar perfil');
                }

                const usuario = await response.json();
                document.getElementById('profileContent').innerHTML = `
                    <div class="profile-header">
                        <img src="${usuario.foto || 'https://via.placeholder.com/100'}" alt="Foto do perfil">
                        <h1>${usuario.nome}</h1>
                    </div>
                    <div class="profile-info">
                        <p><strong>Email:</strong> ${usuario.email}</p>
                        <p><strong>Telefone:</strong> ${usuario.telefone || 'Não informado'}</p>
                        <p><strong>Cidade:</strong> ${usuario.cidade || 'Não informada'}</p>
                        <p><strong>Instituição:</strong> ${usuario.instituicao || 'Não informada'}</p>
                        ${usuario.ra_rga ? `<p><strong>RA/RGA:</strong> ${usuario.ra_rga}</p>` : ''}
                        ${usuario.descricao ? `<p><strong>Sobre:</strong><br>${usuario.descricao}</p>` : ''}
                        ${usuario.curriculo ? `
                            <p><strong>Currículo:</strong> 
                                <a href="${usuario.curriculo}" target="_blank">Visualizar currículo</a>
                            </p>
                        ` : ''}
                    </div>
                    <button onclick="history.back()" class="voltar-btn">Voltar</button>
                `;
            } catch (error) {
                console.error('Erro:', error);
                document.getElementById('profileContent').innerHTML = `
                    <p>Erro ao carregar perfil.</p>
                    <button onclick="history.back()" class="voltar-btn">Voltar</button>
                `;
            }
        }

        if (userId) {
            carregarPerfil();
        } else {
            document.getElementById('profileContent').innerHTML = `
                <p>ID do usuário não fornecido.</p>
                <button onclick="history.back()" class="voltar-btn">Voltar</button>
            `;
        }