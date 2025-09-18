const prompt = require('prompt-sync')({ sigint: true });
let idade = prompt("Digite sua idade: ");
if (idade >= 16 && idade < 18 || idade > 70) {
    console.log("Você pode votar!(não obrigatório)");
} else if (idade >= 18 && idade <= 70) {
    console.log("Seu voto é obrigatório!");
} else {
    console.log("Você não pode votar!");
}