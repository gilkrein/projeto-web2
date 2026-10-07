# ListaGK - Projeto Integrador (Programação para Web II) 📝

Aplicação web completa para gerenciamento de tarefas, desenvolvida para a disciplina de Programação para Web II (2026.1). O projeto utiliza uma arquitetura Full-Stack com persistência real em banco de dados.

Link: https://lista-gk-frontend.vercel.app/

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

## 🧠 O que aprendi
Durante o desenvolvimento deste projeto, pude consolidar as seguintes competências técnicas e práticas:
- **Criação de rotas CRUD no Express:** Estruturação de uma API RESTful para criar, ler, atualizar e deletar dados.
- **Integração Fetch/JSON:** Comunicação assíncrona eficiente entre o frontend e o backend, consumindo APIs e manipulando dados no formato JSON.
- **Conexão com PostgreSQL via `pg`:** Modelagem do banco de dados, configuração da conexão e execução de queries SQL diretamente pelo Node.js.
- **Organização Arquitetural Frontend/Backend:** Separação clara de responsabilidades entre a interface visual do usuário e a lógica de negócios do servidor.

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
