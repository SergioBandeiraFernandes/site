function verificaAprovacao()
{
    let nota = document.getElementById("nota").value; /* serve para Pegar o Elemento do Id informado, nesse caso o id=nota e o .value é para inserir o Elemento na variavel nota*/
    console.log("nota inserida: ",nota); /* Serve apenas para aparecer no console o resultado que está em ()*/

    const mudarCorFonte = document.getElementById("resultado"); /*Serve para Pegar o Elemento do Id informado, nesse caso o id=resultado e o .value é para inserir o Elemento na variavel mudarCorFonte*/

    if (nota >= 7)
    {
        document.getElementById("resultado").innerHTML = "Aluno(a) Aprovado(a)!"; /*Serve para Pegar o Elemento do Id informado, nesse caso o id=resultado e o .innerHTML é para mostrar o Elemento na página HTML*/
        alert("Aluno(a) Aprovado(a)!"); /* Serve apenas para abrir uma caixa na página informando o que está dentro do alert*/
        mudarCorFonte.style.color = "green"; /* Serve para mudar a cor da fonte do elemento apresentado no HTML*/
    }
    else {
        document.getElementById("resultado").innerHTML = "Aluno(a) Reprovado(a)!";
        alert("Aluno(a) Reprovado(a)!");
        mudarCorFonte.style.color = "red";
    }
}