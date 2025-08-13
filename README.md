# 🏆 Calculadora de Partidas Ranqueadas

Este projeto simples em JavaScript implementa uma lógica para calcular o saldo de vitórias e determinar o nível de um jogador com base em sua performance.

--------

## 🚀 Como funciona?
O programa recebe como entrada a quantidade de vitórias e derrotas de um jogador. Com base nesses dados, ele realiza duas operações principais:

**Cálculo do Saldo:** Subtrai as derrotas das vitórias (saldo = vitórias - derrotas).

**Determinação do Nível:** Define o nível do jogador (como "Ferro", "Ouro" ou "Imortal") com base no número total de vitórias, seguindo a tabela abaixo:


| Vitórias | Nível |
| :--- | :--- |
| < 10 | Ferro |
| 11-20 | Bronze |
| 21-50 | Prata |
| 51-80 | Ouro |
| 81-90 | Diamante |
| 91-100 | Lendário |
| >= 101 | Imortal |

## 💻 Tecnologias utilizadas
**JavaScript:** Utilizado para a lógica principal.

⚙️ Uso
Basta executar o arquivo *JavaScript*. A função calcularPontosRankeados pode ser chamada com qualquer par de valores de vitórias e derrotas.

````
JavaScript

// Exemplo de uso:
// O primeiro valor é a quantidade de vitórias, o segundo é a quantidade de derrotas.
const resultadoDoPlayer = calcularPontosRankeados(75, 10);

console.log(
  `O Herói tem de saldo de ${resultadoDoPlayer.saldo} e está no nível de ${resultadoDoPlayer.nivel}!`
);
// Saída: "O Herói tem de saldo de 65 e está no nível de Ouro!"
````

----

## ✨ Contribuições
Sinta-se à vontade para sugerir melhorias ou novas funcionalidades.
