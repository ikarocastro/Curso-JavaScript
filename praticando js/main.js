//Variaveis globais!
var nome = "João";
var nome2 = "kaio";
var idade = 20;

console.log("Seu nome é: "+ nome, "e sua é idade: " + idade + " anos");

function saudacao(nome, idade, nome2) {
    return "Olá, " + nome + "! " +
    "Você tem " + idade + " anos " +
    "prazer em te conhecer, Eu sou o " + nome2 + " e tambem tenho " + idade + " anos!";
}

console.log(saudacao(nome, idade, nome2,));

