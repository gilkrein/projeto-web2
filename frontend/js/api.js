// frontend/js/api.js
const URL_API = 'https://lista-gk.onrender.com/tarefas';

const apiLocal = {
    // Busca todas as tarefas do banco de dados (GET)
    async buscarTodas() {
        try {
            const resposta = await fetch(URL_API);
            return await resposta.json(); // Recebe o JSON do servidor
        } catch (erro) {
            console.error('Erro ao buscar do banco:', erro);
            return [];
        }
    },

    // Salva uma nova tarefa no banco de dados (POST)
    async salvar(titulo) {
        try {
            const resposta = await fetch(URL_API, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ titulo, descricao: 'Nova tarefa' })
            });
            return await resposta.json();
        } catch (erro) {
            console.error('Erro ao salvar no banco:', erro);
        }
    },

    // Remove uma tarefa do banco (DELETE)
    async remover(id) {
        try {
            await fetch(`${URL_API}/${id}`, { method: 'DELETE' });
        } catch (erro) {
            console.error('Erro ao remover do banco:', erro);
        }
    }
};