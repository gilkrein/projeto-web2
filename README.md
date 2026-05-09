# ListaGK - Projeto Integrador (Programação para Web II) 📝

Aplicação web completa para gerenciamento de tarefas, desenvolvida para a disciplina de Programação para Web II (2026.1). O projeto utiliza uma arquitetura Full-Stack com persistência real em banco de dados.

## 🚀 Objetivo
Demonstrar a integração entre um frontend dinâmico (HTML/CSS/JS) e um backend (Node.js/Express) utilizando PostgreSQL para armazenamento de dados.

## 🛠️ Tecnologias Utilizadas
- **Frontend:** HTML5, CSS3 (Flexbox/Grid) e JavaScript Vanilla.
- **Backend:** Node.js com Framework Express.
- **Banco de Dados:** PostgreSQL (via biblioteca `pg`).
- **Comunicação:** AJAX (Fetch API) com trocas de dados em formato JSON.

## 📂 Estrutura do Projeto
- `/backend`: Servidor Express e conexão com o banco.
- `/frontend`: Interface do usuário e lógica de integração.

## ⚙️ Instalação e Execução

### 1. Requisitos
- Node.js instalado.
- PostgreSQL rodando localmente.

### 2. Configuração do Banco de Dados
No seu PostgreSQL (pgAdmin), crie um banco de dados e execute o seguinte script:
```sql
CREATE TABLE tarefas (
    id SERIAL PRIMARY KEY,
    titulo TEXT NOT NULL,
    descricao TEXT,
    status TEXT DEFAULT 'pendente',
    criado_em TIMESTAMP DEFAULT NOW()
);