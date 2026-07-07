function verificaAprovacao()
{
    let nota = document.getElementById("nota").value;
    console.log("nota inserida: ",nota);

    const mudarCorFonte = document.getElementById("resultado");

    if (nota >= 7)
    {
        document.getElementById("resultado").innerHTML = "Aluno(a) Aprovado(a)!";
        alert("Aluno(a) Aprovado(a)!");
        mudarCorFonte.style.color = "green"; 
    }
    else {
        document.getElementById("resultado").innerHTML = "Aluno(a) Reprovado(a)!";
        alert("Aluno(a) Reprovado(a)!");
        mudarCorFonte.style.color = "red";
    }
}