const display = document.getElementById("display");
const botoes = document.querySelectorAll("button");

let expressao = "";

function atualizarDisplay(valor) {
  display.textContent = valor || "0";
}

botoes.forEach((botao) => {
  botao.addEventListener("click", () => {
    const valor = botao.dataset.valor;
    const acao = botao.dataset.acao;

    if (acao === "limpar") {
      expressao = "";
      atualizarDisplay("0");
      return;
    }

    if (acao === "apagar") {
      expressao = expressao.slice(0, -1);
      atualizarDisplay(expressao);
      return;
    }

    if (acao === "porcentagem") {
      if (!expressao) return;

      const match = expressao.match(/(\d+(?:\.\d+)?)$/);
      if (!match) return;

      const ultimoNumero = parseFloat(match[1]);
      const inicioNumero = match.index;
      const antesDoNumero = expressao.slice(0, inicioNumero);

      const operadorAnteriorMatch = antesDoNumero.match(/([+\-])\s*$/);
      let valorPercentual;

      if (operadorAnteriorMatch) {
        const baseExpressao = antesDoNumero.slice(0, operadorAnteriorMatch.index).trim();
        try {
          const baseValor = baseExpressao
            ? Function(`"use strict"; return (${baseExpressao})`)()
            : 0;
          valorPercentual = (baseValor * ultimoNumero) / 100;
        } catch {
          valorPercentual = ultimoNumero / 100;
        }
      } else {
        valorPercentual = ultimoNumero / 100;
      }

      expressao = antesDoNumero + String(valorPercentual);
      atualizarDisplay(expressao);
      return;
    }

    if (acao === "calcular") {
      if (!expressao) return;
      try {
        const resultado = Function(`"use strict"; return (${expressao})`)();
        expressao = String(resultado);
        atualizarDisplay(expressao);
      } catch {
        expressao = "";
        atualizarDisplay("Erro");
      }
      return;
    }

    if (valor) {
      expressao += valor;
      atualizarDisplay(expressao);
    }
  });
});