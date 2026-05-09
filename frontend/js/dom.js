// js/dom.js
// Objeto para armazenar referências aos elementos da DOM.
// Isso centraliza os seletores e facilita a manutenção.

const app = {
    // Navegação e Seções
    nav: {
        lista: document.getElementById('nav-lista'),
        api: document.getElementById('nav-api'),
    },
    secoes: {
        lista: document.getElementById('secao-lista'),
        api: document.getElementById('secao-api'),
    },

    // Seção Lista Pessoal
    listaPessoal: {
        form: document.getElementById('form-tarefa'),
        input: document.getElementById('input-tarefa'),
        filtros: document.getElementById('filtros-lista'),
        listaTarefas: document.getElementById('lista-tarefas'),
    },

    // Seção API
    listaApi: {
        btnBuscar: document.getElementById('btn-buscar-api'),
        lista: document.getElementById('lista-api'),
    }
};