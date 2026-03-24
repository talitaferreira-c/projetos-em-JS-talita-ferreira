/*
💻 Enunciado

Você tem um carrinho de compras.

Crie um programa que:

1️⃣ percorra o carrinho - ok
2️⃣ calcule o valor total da compra - ok
3️⃣ aplique 10% de desconto se o total for maior que 200 - ok
4️⃣ mostre o valor final - ok
5️⃣ mostre quais produtos tiveram preço acima de 100 - ok
*/
let carrinho = [
    {nome: "Tênis", preco: 150},
    {nome: "Camiseta", preco: 80},
    {nome: "Calça", preco: 120},
    {nome: "Boné", preco: 50}
]

let total = 0
let desconto = 0
let valorFinal = 0

console.log (`Produtos acima de R$ 100,00: `)
for (let c = 0; c < carrinho.length; c++){

    if (carrinho[c].preco > 100){
        console.log (carrinho[c].nome)
    }

    total+= carrinho[c].preco
   
}

 if (total > 200){
        desconto = total * 0.10
        valorFinal = total - desconto
    } else {
        valorFinal = total
    }

console.log (`Valor total da compra R$ ${total}`)
console.log (`Desconto aplicado será de R$ ${desconto}`)
console.log (`O valor final R$ ${valorFinal}`)