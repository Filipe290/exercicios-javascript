//Objeto produtos
const produtos = [
    {
        produto: "Mouse",
        produto2:"Teclado",
        preco:25.90,
        preco2:55.90,
        quantidade:15,
        disponivel:true
    }
]

//Objeto pessoa
const nome = {
    nome:"Junior",
    sobrenome:"Pereira",
    idade:25,
    cidade:"SP"
}

//String formatada usando crase
const nome_completo = `${nome.nome} ${nome.sobrenome}`

//Cálculo dos produtos + desconto
const total_produto1 = produtos[0].preco * produtos[0].quantidade
const total_produto2 = produtos[0].preco2 * produtos[0].quantidade
const valor_total = total_produto1 + total_produto2
const desconto = valor_total * 0.10
const valor_final = valor_total - desconto

//Aqui eu criei um objeto para exibir o pedido
const pedido = {
    nome:nome_completo,
    cidade:nome.cidade
}

//Aqui exibe os resultados da compra do usuário + valor final com desconto
console.log("===== RESUMO DO PEDIDO =====")
console.log("Cliente:", pedido.nome)
console.log("Cidade:", pedido.cidade )

console.log("Produtos:")

console.log(produtos[0].produto, "--", "R$", produtos[0].preco)
console.log(produtos[0].produto2, "--", "R$", produtos[0].preco2)
console.log("\n")

console.log("Total:", valor_total)
console.log("Desconto:", desconto)
console.log("Valor final:", valor_final)