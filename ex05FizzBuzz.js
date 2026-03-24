/*
Crie um programa que:
percorra números de 1 até 50

E mostre:
se o número for múltiplo de 3 → "Fizz"
se for múltiplo de 5 → "Buzz"
se for múltiplo de 3 e 5 → "FizzBuzz"
caso contrário → mostrar o número

Portugol:
- Primeiro preciso fazer um laço de repetição para que mostre os números na tela, posso utilizar o for
- Dentro do laço de repetição preciso criar as estruturas condicionais
- Primeire estrutura eu crio SE for múltiplo de 3 mostrar a palavra 'Fizz'
- SENÃO, SE for múltiplo de 3 E 5 mostrar a palavra 'FizzBuzz'
- SENÃO - Se não não tiver dentro de nenhuma das condições acima, mostrar o número.
*/

for (let c = 1; c <= 50; c++){
    if (c % 3 === 0){
        console.log ('Fizz')
    } else if (c % 5 === 0) {
        console.log ('Buzz')
    } else if (c % 3 === 0 && c % 5 === 0) {
        console.log ('FizzBuzz')
    } else {
        console.log (`${c}`)
    }

}