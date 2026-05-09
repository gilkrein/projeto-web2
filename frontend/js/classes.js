// js/classes.js
// Definição da classe Tarefa para modelagem dos dados.
// Isso atende ao requisito de Orientação a Objetos (OOP).

/**
 * Representa uma única tarefa na lista pessoal.
 */
class Tarefa {
    /**
     * Cria uma nova instância de Tarefa.
     * @param {string} texto - O conteúdo/descrição da tarefa.
     */
    constructor(texto) {
        // Geramos um ID único baseado no timestamp atual.
        // Isso é suficiente para um app que salva localmente.
        this.id = Date.now();
        
        // O texto da tarefa.
        this.texto = texto;
        
        // Novas tarefas sempre começam como 'não concluídas'.
        this.concluida = false;
    }

    /**
     * Alterna o estado da tarefa (pendente <-> concluída).
     */
    toggle() {
        this.concluida = !this.concluida;
    }
}