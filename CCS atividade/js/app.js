// js/app.js

import { Despesa, GerenciadorDeDespesas } from './classes.js';
import { formatarMoeda, validarEntrada, gerarId } from './utils.js';

const gerenciador = new GerenciadorDeDespesas();

// Seleção de elementos do DOM
const form = document.getElementById('form-despesa');
const inputDescricao = document.getElementById('descricao');
const inputValor = document.getElementById('valor');
const inputCategoria = document.getElementById('categoria');
const listaDespesas = document.getElementById('lista-despesas');
const totalDisplay = document.getElementById('total');
const btnBuscarCara = document.getElementById('btn-buscar-cara');

// Atualiza a interface usando map()
const atualizarInterface = () => {
    // Limpa a lista antes de renderizar
    listaDespesas.innerHTML = '';

    // Aplicação de map() para transformar o array de objetos em elementos HTML
    const itensHTML = gerenciador.despesas.map(despesa => {
        const li = document.createElement('li');
        li.innerHTML = `
            <strong>${despesa.descricao}</strong> (${despesa.categoria}) 
            <span>${formatarMoeda(despesa.valor)}</span>
        `;
        return li;
    });

    // Adiciona os itens gerados ao DOM
    itensHTML.forEach(item => listaDespesas.appendChild(item));

    // Atualiza o total
    totalDisplay.textContent = formatarMoeda(gerenciador.calcularTotal());
};

// Captura de Eventos (Event Listeners)
form.addEventListener('submit', (evento) => {
    evento.preventDefault(); // Evita o recarregamento da página

    const descricao = inputDescricao.value;
    const valor = parseFloat(inputValor.value);
    const categoria = inputCategoria.value;

    // Validação
    if (validarEntrada(descricao, valor)) {
        const novaDespesa = new Despesa(gerarId(), descricao, valor, categoria);
        gerenciador.adicionar(novaDespesa);
        
        atualizarInterface();
        
        // Limpa os campos e foca na descrição
        form.reset();
        inputDescricao.focus();
    } else {
        alert('Por favor, insira uma descrição válida e um valor maior que zero.');
    }
});

// Exemplo de uso do botão para testar a função que tem reduce/find
btnBuscarCara.addEventListener('click', () => {
    const maisCara = gerenciador.buscarDespesaMaisCara();
    if (maisCara) {
        alert(`A despesa mais cara é: ${maisCara.descricao} no valor de ${formatarMoeda(maisCara.valor)}`);
    } else {
        alert('Nenhuma despesa cadastrada ainda.');
    }
});