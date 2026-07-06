// js/utils.js

// Função pura para formatar moeda
export const formatarMoeda = (valor) => {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
};

// Função pura para validação de entradas
export const validarEntrada = (descricao, valor) => {
    return descricao.trim() !== '' && !isNaN(valor) && valor > 0;
};

// Função pura para gerar um ID único usando timestamp
export const gerarId = () => Date.now().toString();