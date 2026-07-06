// js/classes.js

export class Despesa {
    constructor(id, descricao, valor, categoria) {
        this.id = id;
        this.descricao = descricao;
        this.valor = parseFloat(valor);
        this.categoria = categoria;
    }
}

export class GerenciadorDeDespesas {
    constructor() {
        this.despesas = [];
    }

    adicionar(despesa) {
        this.despesas.push(despesa);
    }

    // Aplicação de reduce() para somar todos os valores
    calcularTotal() {
        return this.despesas.reduce((acumulador, despesa) => acumulador + despesa.valor, 0);
    }

    // Aplicação de reduce() (ou sort) para encontrar a despesa mais cara
    buscarDespesaMaisCara() {
        if (this.despesas.length === 0) return null;
        return this.despesas.reduce((maisCara, atual) => (atual.valor > maisCara.valor ? atual : maisCara));
    }

    // Aplicação de find() para buscar uma despesa específica por ID
    buscarPorId(id) {
        return this.despesas.find(despesa => despesa.id === id);
    }
}