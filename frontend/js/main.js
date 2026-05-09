// js/main.js
// Ponto de entrada da aplicação.
// Aguarda o DOM estar pronto para começar a executar o código.

document.addEventListener('DOMContentLoaded', () => {

    console.log('ListaGK Iniciada!');
    
    // Referências curtas para os elementos de navegação
    const navLista = app.nav.lista;
    const navApi = app.nav.api;
    const secaoLista = app.secoes.lista;
    const secaoApi = app.secoes.api;

    /**
     * Gerencia a troca de seções (abas) da aplicação.
     * @param {string} secaoAlvo - O ID da seção para mostrar ('lista' ou 'api').
     */
    function mostrarSecao(secaoAlvo) {
        if (secaoAlvo === 'lista') {
            secaoLista.classList.remove('hidden');
            secaoApi.classList.add('hidden');
            navLista.classList.add('active');
            navApi.classList.remove('active');
        } else if (secaoAlvo === 'api') {
            secaoLista.classList.add('hidden');
            secaoApi.classList.remove('hidden');
            navLista.classList.remove('active');
            navApi.classList.add('active');
        }
    }

    // --- Event Listeners da Navegação ---
    navLista.addEventListener('click', () => {
        mostrarSecao('lista');
    });

    navApi.addEventListener('click', () => {
        mostrarSecao('api');
    });

    // --- INÍCIO DA APLICAÇÃO ---
    
    // Inicializa a navegação mostrando a seção 'lista'
    mostrarSecao('lista');
    
    // Chama a função principal de inicialização do funcoes.js
    // Isso irá carregar dados, renderizar a lista e configurar todos os eventos.
    inicializarApp();
});