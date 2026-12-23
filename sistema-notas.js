const nota = 7

//Aqui verifica se a condição é verdadeira ou falsa.
if (nota >= 7) {
    console.log("Aprovado")
//Aqui é executado caso a condição anterior seja falsa.
} else if (nota >= 5) {
    console.log("Recuperação")
//Aqui é executado caso as condições anteriores sejam falsas.
} else {
    console.log("Reprovado")
}