// 1) Seja descritivo

//O nome de uma variável deve descrever claramente o que ela se destina a armazenar. Por exemplo, imagine que você precise armazenar o nome de um usuário em uma variável. Seria péssimo se você desse à variável o nome de 'a'(ou 'x', 'u' para 'usuário' , ou qualquer caractere aleatório). O nome 'a' não diz muito sobre o que está armazenado na variável. Um nome muito melhor seria "username", ou "uname". Bem, falando francamente, este último, ou seja "uname", também não é muito descritivo e às vezes pode ser ambíguo — "uname" poderia significar também 'nome universal' , 'nome insatisfatório' ou talvez até mesmo 'nome único' .

//================================================================================================================================================================================

// 2) Não seja excessivamente descritivo

//Criar nomes de variáveis ​​descritivos é desejável, mas precisamos garantir que permaneçamos dentro dos limites da descrição. Até mesmo descrição em excesso pode ser problemática. Suponha que queiramos criar uma variável que armazene o primeiro nome de um usuário. Sendo excepcionalmente descritivos, poderíamos chamá-la de `user` "thefirstnameofuser", embora isso fosse mais do que a descrição necessária. Um nome melhor seria "firstname". Temos que nos manter em um equilíbrio na escala de detalhamento — nem muito pouco, nem muito.

//================================================================================================================================================================================

// 3) Abreviar palavras longas

//Às vezes, é muito útil abreviar palavras longas em um nome para palavras curtas e simples, desde que a abreviação faça sentido. Por exemplo, a variável "dbname" poderia funcionar bem em vez de databasename. Aqui, abreviamos 'database' para 'db' .

//OBS: A abreviação 'db' para 'banco de dados' é bastante comum.    

//Mas lembre-se de que abreviações nem sempre funcionam bem. Por exemplo, nomear uma variável que armazena o nome de uma propriedade de um objeto como `property` pnameseria uma completa bagunça. pname`property` poderia significar 'nome da propriedade', 'nome do painel' ou 'nome anterior'. Um nome muito melhor seria propname— com a palavra 'propriedade' abreviada para 'prop' .

//================================================================================================================================================================================

// 4) Use uma convenção de maiúsculas e minúsculas para separar as palavras.

//Quando o nome de uma variável contém mais de uma palavra, é recomendável usar alguma convenção de maiúsculas e minúsculas para poder distingui-las facilmente durante a leitura da variável. Digamos que temos uma variável questionsaskedque armazena o número de perguntas feitas em um programa de quiz. Ver esse nome não nos diz imediatamente quais são as palavras individuais que o compõem, certo? Precisamos olhar para o nome por um tempo antes de percebermos que significa "perguntas feitas" . Pior ainda, em algumas palavras o nome poderia até ser mal interpretado pelo leitor. Por exemplo, o que você consegue ler em idenum? Você lê como 'ide num' ou como 'id enum' ? Bem, a variável significava 'enum de IDs' para 'enumeração de IDs' . Portanto, para resolver essas ambiguidades e tornar os nomes de variáveis ​​longos legíveis, devemos usar convenções de maiúsculas e minúsculas.

//Algumas convenções comuns de capitalização são as seguintes:

//camelCasing: a primeira letra de cada palavra é maiúscula, exceto a da primeira palavra. CamelCase é o estilo de escrita usado em JavaScript. Aqui estão alguns nomes de identificadores do JavaScript:indexOf,getElementById,querySelectorAll.

//PascalCasing : o primeiro caractere de cada palavra é maiúsculo. O C# usa PascalCase para quase todos os identificadores. Alguns exemplos em C# são os seguintes: WriteLine, ReadLine, GetType.

//snake_casing : cada palavra é escrita em minúsculas e separada das demais pelo _caractere de sublinhado (_). O PHP usa snake_casing na maioria de suas funções predefinidas. Alguns exemplos em PHP são: array_push, mysqli_connect, str_split.

//SCREAMING_SNAKE_CASING : cada palavra é escrita em maiúsculas e separada das demais pelo _caractere de sublinhado (_). Essa capitalização é comumente usada para denotar constantes em muitas linguagens de programação, incluindo JavaScript. Alguns exemplos são: MAX_VALUE, MAX_SAFE_INTEGER.

//OBS: Como veremos mais adiante neste curso, os nomes dos identificadores podem descrever não apenas os dados aos quais se referem, mas também o que o próprio identificador representa, ou seja, se é uma classe, uma constante, um método e assim por diante.

//Voltando ao nosso exemplo, a variável questionsaskedpoderia ser renomeada para uma das seguintes opções:

//"questionsAsked" em tripa de camelo.
//"QuestionsAsked" em caixa Pascal.
//"questions_asked" em uma casca de cobra.
//"QUESTIONS_ASKED" em uma casca de cobra gritando.

//Agora não exige muito esforço da nossa parte distinguir entre as diferentes palavras usadas no nome da variável.

//Mas qual deles devemos usar?

//================Qual convenção de maiúsculas e minúsculas devo usar em JavaScript?===============================================================

//As duas convenções mais comuns usadas para nomear variáveis ​​na maioria das linguagens de programação são camelCase e snake_case. A questão de 'qual convenção usar em JavaScript' se resume, na verdade, à questão de 'usar camelCase ou snake_case em JavaScript' . Sinceramente, isso é uma questão de preferência. Se você gosta de tripa de camelo, use-a. Da mesma forma, se prefere tripa de cobra, use-a também. Seja qual for a sua escolha, certifique-se de manter a consistência — ela é fundamental! Neste curso, usaremos a convenção de escrita camelCase para nomear variáveis. O motivo é extremamente simples: essa é a convenção usada em todo o JavaScript para nomes de funções e métodos.