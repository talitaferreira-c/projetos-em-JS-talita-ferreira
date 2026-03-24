/*
Crie um código que:

1️⃣ receba um número
2️⃣ verifique se ele é múltiplo de 3 e de 5 ao mesmo tempo

pseudocódigo:
O programa precisa receber o número, ele precisa verificar SE (estrutura condicional) 
O número é % 3 == 0 E (&& - operador lógico) o número é % 5 ==0, SE estiver dentro dessas duas condições irá mostrar o número e informar que ele é múltiplo de 3 e 5, senão irá mostrar e informar que NÃO é multiplo. 
*/

let num = 30

console.log (`Número: ${num}`)

if(num % 3 == 0 && num % 5 == 0){
    console.log ('O número é múltiplo de 3 e 5')
}else {
    console.log ('NÃO é um número múltiplo de 3 e 5')
}