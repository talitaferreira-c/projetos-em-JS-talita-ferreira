let numeros = [2, 5, 8, 10, 3, 7]
let contador = 0
let soma = 0


for (let i = 0; i < numeros.length; i++){

    if (numeros[i] % 2 == 0){
        soma+= numeros[i]
    }
}
console.log (`A soma dos números pares é: ${soma}`)