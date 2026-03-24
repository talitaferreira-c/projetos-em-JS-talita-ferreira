/*Crie um código que:
1️⃣ receba duas notas
2️⃣ calcule a média
3️⃣ mostre:
Aprovado se média ≥ 7
Recuperação se média ≥ 5 e < 7
Reprovado se média < 5 */

/* Meu pseudocódigo:
Nota 1, Nota 2
Preciso somar as duas notas para passar minha média. 

Após eu ter recebido a média preciso mostras as condições (estrutura de repetição):
Se a média for maior ou igual a 7, mostrar: aprovado
Se a média for maior e igual a 5 && (operador lógico) menor que 7, mostrar: recuperação
Se a média for menor que 5, mostrar: reprovado. Portanto nesse código preciso utilizar estrutura condicional e operador lógico
*/


let nota1 = 2, nota2 = 1.5
let soma = nota1 + nota2
let média = soma/2

console.log (`1ª nota: ${nota1}`)
console.log (`2ª nota: ${nota2}`)

if (média >= 7){
    console.log ('Aluno APROVADO!')
}else if (média >= 5 && média < 7){
    console.log ('Aluno em RECUPERAÇÃO!')
}else if (média < 5){
    console.log ('Aluno REPROVADO!')
}
 