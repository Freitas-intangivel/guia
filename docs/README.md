# 🧑‍💻 GUIA - Plataforma de Oportunidades para Jovens

## 📖 Descrição
O **GUIA** é uma plataforma web desenvolvida para conectar **alunos, professores e empresas**.  
O objetivo é facilitar o acesso a **oportunidades de emprego, cursos e eventos** voltados para o público jovem.

## 🚀 Funcionalidades
- 👨‍🎓 **Alunos:** podem visualizar e se candidatar a oportunidades.
- 🧑‍🏫 **Professores:** podem divulgar eventos e cursos.
- 🏢 **Empresas:** podem publicar vagas de emprego e acompanhar candidaturas.
- 🔐 Sistema de login e registro com diferentes tipos de usuários.
- 🗄️ Banco de dados MySQL integrado.

## 🛠️ Tecnologias Utilizadas
- **Frontend:** HTML5, CSS3, JavaScript
- **Backend:** Node.js (Express)
- **Banco de Dados:** MySQL
- **Outros:** bcrypt, dotenv, nodemon

## Clone o repositório
- git clone https://github.com/Freitas-intangivel/guia
- cd guia 

## Instale as dependências
- npm install

## Configure o banco de dados
- Crie um banco MySQL chamado **guia**
- Configure as variáveis no **arquivo .env**

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=guia

## Inicie o servidor
- cd .\backend
- node server.js

