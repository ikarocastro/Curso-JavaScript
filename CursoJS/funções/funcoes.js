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

//OBS: se a gente imprimir so esse bloco de código não vai acontecer nada pois a função não está sendo usada! Eu só criei ela!  

// Agora Vamos usar ela

let x = somar(15, 5)   //Depois de rodar a função ele vai armazenar em X

console.log(x)  //Vou exibir o que esta em X
 
//Para eu criar uma função eu faço do modo que está acima
//pra eu usar uma função eu ponho o nome dela Abro os () e mando os INPUTS  que eu quiser mandar

