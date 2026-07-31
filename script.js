// Pega a tela da calculadora
let display = document.getElementById("display");

// Guarda tudo que o usuário digita
let expressao = "";

// Adiciona números e operadores
function adicionar(valor) {
    expressao += valor;
    display.innerText = expressao;
}

// Limpa toda a calculadora
function limpar() {
    expressao = "";
    display.innerText = "0";
}

// Apaga o último caractere
function apagar() {
    expressao = expressao.slice(0, -1);

    if (expressao === "") {
        display.innerText = "0";
    } else {
        display.innerText = expressao;
    }
}

// Calcula o resultado
function calcular() {

    if (expressao === "") {
        return;
    }

    try {

        expressao = eval(expressao).toString();

        display.innerText = expressao;

    } catch (erro) {

        display.innerText = "Erro";

        expressao = "";

    }
}