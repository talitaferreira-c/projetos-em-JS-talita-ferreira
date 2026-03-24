/*
💻 Enunciado

Você tem uma lista de produtos.

Crie um programa que:

1️⃣ percorra a lista
2️⃣ calcule o valor total do estoque
3️⃣ mostre quantos produtos custam mais que 100
4️⃣ mostre o produto mais caro
*/

let produtos = [
    {nome: "Teclado", preco: 120},
    {nome: "Mouse", preco: 80},
    {nome: "Monitor", preco: 900},
    {nome: "Cadeira", preco: 450},
    {nome: "Cabo USB", preco: 25}
]
let total = 0
let produtosMais = 0
let produtoCaro = 0
let nomeMaiscaro = ""

for (let c = 0; c < produtos.length; c++){
    total+= produtos[c].preco
    if (produtos[c].preco > 100){
        produtosMais++  
    }
    if (produtos[c].preco > produtoCaro){
        produtoCaro = produtos[c].preco
        nomeMaiscaro = produtos[c].nome
    }
    
}
console.log (`O valor total do meu estoque é R$${total},00`)
console.log (`Produtos acima de 100: ${produtosMais}`)
console.log (`Produto mais caro: ${nomeMaiscaro} - R$ ${produtoCaro}`)

