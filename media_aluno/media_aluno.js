
const prompt = require('prompt-sync')({ sigint: true });
let alunos = [];
for (let i = 0; i < 3; i++) {
    let aluno = {};
    aluno.nome = prompt(`Digite o nome do aluno ${i + 1}: `);
    aluno.nota1 = parseFloat(prompt(`Digite a primeira nota de ${aluno.nome}: `));
    aluno.nota2 = parseFloat(prompt(`Digite a segunda nota de ${aluno.nome}: `));
    aluno.media = ((aluno.nota1 + aluno.nota2) / 2).toFixed(2);
    aluno.status = aluno.media >= 7 ? 'Aprovado' : 'Reprovado';
    alunos.push(aluno);
}

console.log("\nNotas e status dos alunos:");
alunos.forEach(aluno => {
    console.log(`Aluno: ${aluno.nome} \n Nota 1: ${aluno.nota1} \n Nota 2: ${aluno.nota2} \n Média: ${aluno.media} | Status: ${aluno.status}\n\n\n`);
});