// js/funcoes.js

/**
 * Armazena a lista de tarefas vindas do PostgreSQL.
 */
const estado = {
    tarefas: [],      
    filtroAtual: 'todas' 
};

// --- Funções de Renderização ---

/**
 * Renderiza a lista de tarefas na tela.
 */
function renderizarListaPessoal() {
    const listaTarefasElemento = app.listaPessoal.listaTarefas;
    listaTarefasElemento.innerHTML = '';

    // 1. Filtrar (Programação Funcional)
    const tarefasFiltradas = estado.tarefas.filter(tarefa => {
        if (estado.filtroAtual === 'pendentes') {
            return tarefa.status !== 'concluída';
        }
        if (estado.filtroAtual === 'concluidas') {
            return tarefa.status === 'concluída';
        }
        return true;
    });

    // 2. Mapear (Programação Funcional)
    const tarefasHtml = tarefasFiltradas.map(tarefa => {
        // Verifica se está concluída para aplicar a classe CSS
        const classeConcluida = tarefa.status === 'concluída' ? 'concluida' : '';
        
        return `
            <li class="tarefa-item ${classeConcluida}" data-id="${tarefa.id}">
                <span class="texto-tarefa">${tarefa.titulo}</span>
                <div class="botoes-tarefa">
                    <button class="btn-excluir">Excluir</button>
                </div>
            </li>
        `;
    }).join('');

    listaTarefasElemento.innerHTML = tarefasHtml;
}

/**
 * Renderiza os dados da API externa (JSONPlaceholder).
 */
function renderizarListaApi(tarefasApi) {
    const listaApiElemento = app.listaApi.lista;
    
    if (tarefasApi.length === 0) {
        listaApiElemento.innerHTML = '<li>Nenhuma tarefa encontrada.</li>';
        return;
    }

    const tarefasHtml = tarefasApi.map(tarefa => {
        const classeConcluida = tarefa.completed ? 'concluida-api' : '';
        return `
            <li class="${classeConcluida}">
                (ID: ${tarefa.id}) - ${tarefa.title}
            </li>
        `;
    }).join('');

    listaApiElemento.innerHTML = tarefasHtml;
}

// --- Funções de Lógica de Negócio (CRUD com Banco de Dados) ---

/**
 * Adiciona uma nova tarefa enviando-a para o Servidor Node.js.
 */
async function adicionarTarefa(texto) {

    const novaTarefa = await apiLocal.salvar(texto);
    
    if (novaTarefa) {
        // Adiciona ao estado local para atualizar a tela sem recarregar
        estado.tarefas.unshift(novaTarefa);
        renderizarListaPessoal();
    }
}

/**
 * Alterna o status da tarefa no Banco de Dados.
 */
async function toggleTarefa(id) {
    // Encontra a tarefa atual no estado
    const tarefa = estado.tarefas.find(t => t.id == id);
    
    if (tarefa) {
        // Define o novo status
        const novoStatus = tarefa.status === 'concluída' ? 'pendente' : 'concluída';
        
        // Faz a chamada PUT para o backend
        try {
            const res = await fetch(`https://lista-gk.onrender.com/tarefas/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: novoStatus })
            });

            if (res.ok) {
                tarefa.status = novoStatus;
                renderizarListaPessoal();
            }
        } catch (erro) {
            console.error('Erro ao atualizar status:', erro);
        }
    }
}

/**
 * Exclui uma tarefa do Banco de Dados.
 */
async function excluirTarefa(id) {
    if (confirm('Deseja realmente excluir esta tarefa?')) {
        await apiLocal.remover(id); // Chama o DELETE no backend
        estado.tarefas = estado.tarefas.filter(t => t.id != id);
        renderizarListaPessoal();
    }
}

/**
 * Busca dados da API externa de exemplo.
 */
async function manipularBuscaApi() {
    const listaApiElemento = app.listaApi.lista;
    listaApiElemento.innerHTML = '<li>Carregando tarefas externas...</li>';
    
    // Chama a função do api.js original
    const dados = await api.buscarTarefasExemplo();
    renderizarListaApi(dados);
}


// --- Funções de Configuração de Eventos ---

function configurarFormularioLista() {
    app.listaPessoal.form.addEventListener('submit', async (evento) => {
        evento.preventDefault();
        const textoTarefa = app.listaPessoal.input.value.trim();
        
        if (textoTarefa) {
            await adicionarTarefa(textoTarefa);
            app.listaPessoal.input.value = '';
            app.listaPessoal.input.focus();
        }
    });
}

function configurarEventosLista() {
    app.listaPessoal.listaTarefas.addEventListener('click', async (evento) => {
        const elementoClicado = evento.target;
        const itemLi = elementoClicado.closest('.tarefa-item');
        
        if (!itemLi) return;

        const idTarefa = itemLi.dataset.id;

        if (elementoClicado.classList.contains('btn-excluir')) {
            await excluirTarefa(idTarefa);
        } else if (elementoClicado.classList.contains('texto-tarefa')) {
            await toggleTarefa(idTarefa);
        }
    });
}

function configurarFiltros() {
    app.listaPessoal.filtros.addEventListener('click', (evento) => {
        if (evento.target.tagName === 'BUTTON' && evento.target.dataset.filtro) {
            estado.filtroAtual = evento.target.dataset.filtro;
            
            document.querySelectorAll('#filtros-lista button').forEach(btn => {
                btn.classList.remove('active');
            });
            evento.target.classList.add('active');
            
            renderizarListaPessoal();
        }
    });
}

function configurarBotaoApi() {
    app.listaApi.btnBuscar.addEventListener('click', manipularBuscaApi);
}

/**
 * Inicialização do App: Busca as tarefas direto do PostgreSQL ao carregar.
 */
async function inicializarApp() {
    configurarFormularioLista();
    configurarEventosLista();
    configurarFiltros();
    configurarBotaoApi();
    
    estado.tarefas = await apiLocal.buscarTodas(); 
    renderizarListaPessoal();
}