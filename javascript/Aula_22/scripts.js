const carros = ["Uno","Tipo","Vectra","Fusca","Silverado"];

const conteudo = document.getElementById("conteudo");

var dados;
var i;

function criarSecao(titulo, dadosF) 
{
    let secao = document.createElement("div");
    secao.innerHTML = "<h2>" + titulo + "</h2>" + dadosF;
    conteudo.appendChild(secao);
}

dados = ""; /* Como lá na linha 5 colocamos como VAR aqui ele assumi novo valor, nesse caso a variavel DADOS fica com valor de ""(vazio)*/
i = 0; /* Como lá na linha 6 colocamos como VAR aqui ele assumi novo valor, nesse a variavel i fica com o valor de 0 */
while(i < 4) 
{
    dados += "<p>"+carros[i]+"</p>";
    i++;
};

criarSecao("Loop While", dados);

dados = ""; /* Como lá na linha 5 colocamos como VAR aqui ele assumi novo valor, nesse caso a variavel DADOS fica com valor de ""(vazio)*/
i = 0; /* Como lá na linha 6 colocamos como VAR aqui ele assumi novo valor, nesse a variavel i fica com o valor de 0 */
while(i < carros.length) {
    dados += "<p>" + carros[i] + "</p>";
    i++;
};

criarSecao("Loop While Melhorado", dados);

/*While Invertido:*/
/*DO - Significa FAZER e WHILE - significa ENQUANTO, ou seja, FAÇA ENQUANTO*/

dados = ""; /* Como lá na linha 5 colocamos como VAR aqui ele assumi novo valor, nesse caso a variavel DADOS fica com valor de ""(vazio)*/
i = 0; /* Como lá na linha 6 colocamos como VAR aqui ele assumi novo valor, nesse a variavel i fica com o valor de 0 */
do {
    dados += "<p>" + carros[i] + "</p>";
    i++;
} while(i < carros.length);

criarSecao("Loop While Invertido", dados);


/*Loop For:*/
dados = "";
for(i = 0; i < carros.length; i++) 
{
    dados += "<p>" + carros[i] + "</p>";
}

criarSecao("Loop For", dados);

/*Loop For Of: 
Essa estrutura de repetição é utilizada para percorrer os elementos de um array, sem a necessidade de utilizar um índice. A cada iteração, a variável declarada (no caso, "carro") recebe o valor do próximo elemento do array "carros".
*/
dados = "";
for(let carro of carros)
{
    dados += "<p>" + carro + "</p>";
}
criarSecao("Loop For Of", dados);