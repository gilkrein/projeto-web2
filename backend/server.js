const express = require('express');
const cors = require('cors');
const pool = require('./database/conexao'); 

const app = express();

app.use(cors()); 
app.use(express.json()); 

// --- ROTAS DA API (CRUD) ---

// 1. LISTAR TAREFAS (GET)
app.get('/tarefas', async (req, res) => {
    try {
        const query = 'SELECT * FROM tarefas ORDER BY criado_em DESC';
        const resultado = await pool.query(query);
        res.json(resultado.rows); // Retorna a lista em formato JSON
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: 'Erro ao buscar tarefas' });
    }
});

// 2. INSERIR TAREFA (POST)
app.post('/tarefas', async (req, res) => {
    try {
        const { titulo, descricao } = req.body;
        const query = 'INSERT INTO tarefas (titulo, descricao) VALUES ($1, $2) RETURNING *';
        const valores = [titulo, descricao];
        
        // Uso de parâmetros seguros ($1, $2) conforme exigido
        const resultado = await pool.query(query, valores);
        res.status(201).json(resultado.rows[0]);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: 'Erro ao inserir tarefa' });
    }
});

// 3. ATUALIZAR STATUS (PUT)
app.put('/tarefas/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        const query = 'UPDATE tarefas SET status = $1 WHERE id = $2 RETURNING *';
        const resultado = await pool.query(query, [status, id]);
        res.json(resultado.rows[0]);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: 'Erro ao atualizar tarefa' });
    }
});

// 4. REMOVER TAREFA (DELETE) 
app.delete('/tarefas/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query('DELETE FROM tarefas WHERE id = $1', [id]);
        res.status(204).send(); // Sucesso sem conteúdo de retorno
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: 'Erro ao remover tarefa' });
    }
});

// Inicia o servidor na porta 3000
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});