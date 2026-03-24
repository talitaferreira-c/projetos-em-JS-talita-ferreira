/*
💻 Enunciado

Crie um programa que:

1️⃣ percorra um array
2️⃣ conte quantos números são maiores que a média
3️⃣ mostre o resultado

*/

let numeros = [10, 20, 30, 40, 50]
let contador = 0
let soma = 0

for (let c = 0; c < numeros.length; c++){
    soma+= numeros[c]
}

let media = soma/numeros.length

for (let c = 0; c < numeros.length; c++){
    
    if (numeros[c] > media){
        contador++
    }
}

console.log (`Média: ${media}`)
console.log (`Os números são: ${contador}`)



