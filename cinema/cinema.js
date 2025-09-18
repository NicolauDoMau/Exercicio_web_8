const prompt = require('prompt-sync')();
let precoBase = 20; // Preço base do ingresso
let estudante = false;
prompt("Você é estudante? (s/n): ").toLowerCase() === 's' ? estudante = true : estudante = false;
precoBase.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
let pessoa = {
    Nome : prompt("Digite seu nome: "),
    Idade : prompt("Digite sua idade: ")
}
if (pessoa.Idade < 12) {
    precoBase = 0;
} else if (pessoa.Idade >= 60){
    precoBase = precoBase * 0.7;
} else if (estudante) {
    precoBase = precoBase * 0.5;
} else {
    precoBase = precoBase;
}

console.log(`O preço do ingresso para ${pessoa.Nome} é ${precoBase.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}`);