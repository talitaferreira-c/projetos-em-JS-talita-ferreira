/*
💻 Enunciado

Crie um programa que:

1️⃣ percorra um array
2️⃣ encontre o menor número
3️⃣ encontre o segundo menor número
4️⃣ mostre os dois
Invalidar se tiver número repetido

*/

let numeros = [8, 3, 5, 1, 9, 2]
let menor = Infinity
let segundoMenor = Infinity

for (let c = 0; c < numeros.length; c++){

    if (numeros[c] < menor){
        segundoMenor = menor
        menor = numeros[c]
        
    } else if (numeros[c] < segundoMenor && numeros[c] !== menor){
        segundoMenor = numeros[c]
    }

}
console.log (`O menor número é o ${menor}`)
console.log (`O segundo menor número é o ${segundoMenor}`)