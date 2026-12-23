//Calculando as despesas no mês, o dinheiro restante e 30% do que sobrou para guardar.

const primeiro_salario = 1800
const aluguel = 650
const alimentacao = 350
const transporte = 180

const total_despesas = aluguel + alimentacao + transporte
const resto_salario = primeiro_salario - total_despesas
const guardar_resto = resto_salario * 0.30

console.log("Salário:", primeiro_salario)
console.log("Total de despesas:", total_despesas)
console.log("Dinheiro restante:", resto_salario)
console.log("Valor para guardar:", guardar_resto)