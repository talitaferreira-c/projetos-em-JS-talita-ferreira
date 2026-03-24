let numeros = [4, 9, 2, 7, 6, 3]
let contador = 0

for (let i = 0; i < numeros.length; i++){
    
    if (numeros[i] > 5) {
        contador++
        console.log (numeros[i])
    }
}

console.log (`Temos ${contador} números maiores que 5`)

