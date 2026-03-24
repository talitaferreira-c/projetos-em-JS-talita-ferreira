/*
💻 Enunciado

Crie um programa que:

1️⃣ percorra um array
2️⃣ encontre o segundo maior número
3️⃣ mostre o resultado
*/

let numeros = [10, 5, 20, 8, 15]
let maior = 0
let segundoMaior = 0

for (let c = 0; c < numeros.length; c++){
  if (numeros[c] > maior){
    segundoMaior = maior
    maior = numeros[c]
  } else if (numeros[c] > segundoMaior){
    segundoMaior = numeros[c]
  }
}
console.log (`${segundoMaior}`)

