let idade = 90
// o Let é uma das palavras chave para armazenar variaveis as outras duas são (const, var) usaremos let por enquanto
let nome = "Ikaro"
// Todo texto que chamamos de 'Strings' devem ser armazenadas em aspas duplo "" tudo que está entre aspas é uam string
let idade2 = "90"
//Observe que a idade2 por ser um numero mais estar entre aspas duplas ele se torna uma string
//podemos concatenar para vermos esse resultado (10 + idade2)
//console.log(10 + idade2) = vai exibir (1090)
let boolean 
//Armazena se é verdadeiro ou falso!
let logado = true
//Aqui vemos que o true mostra que está logado pois é verdadeiro!

if(logado == true){
console.log("Ele esta online")

}else{
    console.log("Ele esta offline")
}

//fiz uma brincadeira com if e else kkk deu certo!

//Vamos ver agora ARRAYS e OBJETOS ainda são variaveis
let ingrediente1 = "leite"
let ingrediente2 = "massa"
let ingrediente3 = "corante"
// criar essas variaveis ficam meio desorganizado
//Podemos fazer tudo em uma unica vairavel

let ingredientes = ["leite", "massa", "corante"]
//criando um array ou uma lista com os itens dentro de [] e separados por vírgula e dentro de aspas duplas ""
//obs: TODA STRING em todo seu código tem que estar entre aspas ""

console.log(ingredientes)
//fazendo esse log temos exibido todos os itens da lista
//para exibir apenas um item utilizamos o numero do iten em questão
console.log(ingredientes[0])
// Ele irá exibir no terminal "Leite" pois o leite está na posição 0
//lembrando que na programação começamos a contar a partir do 0 e não do 1

//Começando agora a parte de objetos!

//Objetos tem suas características
let personagem = {
    nome: "Kaio",
    nivel: 18,
    forca: 800,        //OBS: nomes de uma propriedade de um objeto não se usa caracteres especiais no caso (força) não se usa (forca)
    magia: 200,
    vida: 1000,
    mana: 200
}
//objeto se define usando as {}
//e dentro das {colocamos as características ou propriedades dessed objeto!}

//o ARRAY armazena apenas valores, geralmente utilizado pra listas
//ja no OBJETOS tenho um item tipo uuma caixinha e nessa caixinha eu to armazenando propriedades dessa caixinha! e uma lista onde eu sei oq é cada coisa que eu to colocando 


//====== Como exibo os status do personagem ? ======/

console.log(personagem.forca)
//como não utilizamos posição de uma lista, usamos o nome da nossa propriedade colocando a variavel 'personagem' + um ponto '.'
//Exibe "800" no terminal

