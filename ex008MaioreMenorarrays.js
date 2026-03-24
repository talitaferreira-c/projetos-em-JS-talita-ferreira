let numeros = [5, 8, 12, 3, 20, 7]
let maior = numeros[0]
let menor = numeros [0]

for (let i = 0; i < numeros.length; i++){
    if (numeros[i] > maior){
        maior = numeros[i]
    } else if (numeros[i] < menor) {
            menor = numeros[i]
        }

}

    console.log (`Maior número: ${maior}`)
    console.log (`Menor número: ${menor}`)