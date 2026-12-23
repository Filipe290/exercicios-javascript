//Objetivo exibir apenas o primeiro nome do produto mas ignorar o resto da string usando .substring()

const nome = "Igor"
const sobrenome = "Guimaraes"
const idade = 25
const cidade = "SP"

const apresentacao = `Meu nome é ${nome} ${sobrenome} e tenho ${idade} anos.`

const nome_completo = "Igor Guimaraes"
const produto = "notebook gamer"

console.log(produto.substring(0, 8))
