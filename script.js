// Calculadora de partidas rankeadas!

function calcularPontosRankeados(vitorias, derrotas) {
  const saldoVitorias = vitorias - derrotas;

  let nivel = "";

  if (vitorias < 10) {
    nivel = "Ferro";
  } else if (vitorias >= 11 && vitorias <= 20) {
    nivel = "Bronze";
  } else if (vitorias >= 21 && vitorias <= 50) {
    nivel = "Prata";
  } else if (vitorias >= 51 && vitorias <= 80) {
    nivel = "Ouro";
  } else if (vitorias >= 81 && vitorias <= 90) {
    nivel = "Diamante";
  } else if (vitorias >= 91 && vitorias <= 100) {
    nivel = "Lendário";
  } else {
    nivel = "Imortal";
  }

  return {
    saldo: saldoVitorias,
    nivel: nivel,
  };
}

const resultadoDoPlayer = calcularPontosRankeados(65, 15);

console.log(
  `O Herói tem de saldo de ${resultadoDoPlayer.saldo} e está no nível de ${resultadoDoPlayer.nivel}!`
);
