let myvar;
let soma;

function declararMyvar() {
  myvar = undefined;
  exibir("Variável 'myvar' declarada sem valor.");
}

function atribuirMyvar() {
  myvar = 10;
  exibir("Valor de 'myvar' atribuído: 10");
}

function criarSoma() {
  soma = 15 + 8;
  exibir(`Valor inicial de 'soma' (15 + 8): ${soma}`);
}

function somarMaisUm() {
  soma += 1;
  exibir(`Valor de 'soma' após soma += 1: ${soma}`);
}

function multiplicarPorTres() {
  soma *= 3;
  exibir(`Valor de 'soma' após multiplicação *= 3: ${soma}`);
}

function exibirValorSoma() {
  exibir(`Valor final de 'soma': ${soma}`);
}

function declararBooleano() {
  let unisenai = true;
  exibir(`Valor booleano atribuído à variável 'unisenai': ${unisenai}`);
}

function declararComida() {
  const comida = ['arroz', 'feijão', 'ovo'];
  exibir(`Valor da comida[1]: ${comida[1]}`);
}

function compararSomaMyvar() {
  const resultado = soma === myvar;
  exibir(`soma === myvar? ${resultado}`);
}

function verificarMyvarSoma() {
  const resultado = myvar <= soma;
  exibir(`myvar <= soma? ${resultado}`);
}

function divisao(a, b) {
  return a / b;
}

function executarDivisao() {
  const resultado = divisao(10, 2);
  exibir(`divisao(10, 2) = ${resultado}`);
}

function exibir(msg) {
  document.getElementById("saida").textContent = msg;
}

