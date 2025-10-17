//======= FUNÇÕES =========/

//Vamos utilizar todo o tempo as funções 
// O que é função ?: E um bloco de código que eu crio ele fica ali quietinho sem fazer nada, nem mesmo rodar
//Ela so vai fazer alguma coisa quando eu usar ela 

//tem tres etapas para se criar uma função

//========= INPUT =============/

//INPUT = os dados que eu vou dar pra função
//Ela processa os dados
//E da o que a gente chama de (Output) ou seja ela entrega um resultado

//função / nome da função / o que eu posso receber de dados / dentro das {} o processamento
function somar(a, b){
    let resultado = a + b //Variavel com valor armazenado de a + b
    return resultado    //retorna o que tem dentro da variavel resultado 
}

let somar2 = (a, b) => {
    let resultado = a + b                //ARROW FUNCTION
    return resultado
}
//OBS: se a gente imprimir so esse bloco de código não vai acontecer nada pois a função não está sendo usada! Eu só criei ela!  

// Agora Vamos usar ela

let x = somar(15, 5)   //Depois de rodar a função ele vai armazenar em X
let y = somar2(2, 8)

console.log(x)  //Vou exibir o que esta em X
console.log(y)
//Para eu criar uma função eu faço do modo que está acima
//pra eu usar uma função eu ponho o nome dela Abro os () e mando os INPUTS  que eu quiser mandar

//Eu criei uma função só, mais ja consegui usar ela duas vezes!

//=======  ARROW FUNCTION  =========//

//E a mesma coisa que uma função a unica diferença e que uma função seta ela e feita de uma forma diferente mais inclusive o uso dela é igual 

//Aqui temos uma função que parece uma variavel mais a direita temos a arrow e as {}


//Isso é uma ARROW FUNCTION   lINHA 21

