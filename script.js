document.getElementById("gerarBtn").addEventListener("click", gerarTabuada);
document.getElementById("limparBtn").addEventListener("click", limpar);

function gerarTabuada() {
  const numero = parseInt(document.getElementById("numero").value);
  const operacao = document.getElementById("operacao").value;
  const resultadoDiv = document.getElementById("resultado");

  if (isNaN(numero) || numero < 1 || numero > 10) {
    resultadoDiv.innerHTML = "⚠️ Por favor, digite um número entre 1 e 10.";
    return;
  }

  let texto = `<h3>Tabuada do ${numero} (${operacao})</h3>`;
  
  for (let i = 1; i <= 10; i++) {
    let resultado;
    switch (operacao) {
      case '*': resultado = numero * i; break;
      case '+': resultado = numero + i; break;
      case '-': resultado = numero - i; break;
      case '/': resultado = (numero / i).toFixed(2); break;
    }
    texto += `${numero} ${operacao} ${i} = ${resultado}<br>`;
  }

  resultadoDiv.innerHTML = texto;
}

function limpar() {
  document.getElementById("numero").value = "";
  document.getElementById("resultado").innerHTML = "";
}
