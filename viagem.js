//Objetivo calcular quantos litros eu vou precisar gastar para percorrer esse percurso + valor gasto.

const distancia_viagem = 360
const consumo_km_por_litro = 12
const gasolina = 6

const litros = distancia_viagem / consumo_km_por_litro
const valor_total = distancia_viagem / consumo_km_por_litro * gasolina

console.log("Quantidade necessária:", litros, "Litros")
console.log("Valor gasto:", valor_total)