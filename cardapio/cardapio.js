const prompt = require("prompt-sync")();
console.log("Escolha uma opção do cardápio:\n 1 - Pizza\n 2 - Hamburguer\n 3 - Salada\n 4 - Refrigerante");
let opcao = prompt();

if (opcao === "1") {
    console.log("Você escolheu Pizza!");
} else if (opcao === "2") {
    console.log("Você escolheu Hamburguer!");
} else if (opcao === "3") {
    console.log("Você escolheu Salada!");
} else if (opcao === "4") {
    console.log("Você escolheu Refrigerante!");
} else {
    console.log("Opção inválida!");
}
