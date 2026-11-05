alert("Soma dos Valores");

let valor1 = parseFloat(prompt("Digite o valor 1:"));
let valor2 = parseFloat(prompt("Digite o valor 2:"));

let result = valor1 * valor2;

if (result < 0){
    alert("O resultado sera negativo especificamente:" + result);
} 
else{
    alert("O resultado sera positivo especificamente:" + result);
}