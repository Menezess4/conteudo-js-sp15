//Funcoes
function soma (a, b){
    return (a + b);
}
//
a = soma(2, 5);
console.log(a);

//string
function sobrenome(nome, sobre){
    return nome + " " + sobre;
}

console.log(sobrenome(gustavo, menezes))


function subtracao (a, b){
    if (subtracao < 0){
        return false 
    }
    return (a - b);
    
}
console.log(subtracao(5,2));
//reronando elemento em html
const elementoh4 = document.querySelector(".ex1");
function exibirmensagem(){
    return ("vc é legal");

}
elementoh4.innerHTML = exibirmensagem();