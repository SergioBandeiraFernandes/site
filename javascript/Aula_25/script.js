function enviarPedido() 
{
    const nome = document.getElementById('nome').value;
    const pedido = parseInt(document.getElementById('pedido').value,10);
    const mensagem = document.getElementById('mensagem');
    /*Guarda o texto do pedido em uma variável*/
    const textoPedido = solicitarPedido(nome, pedido);

    /*Exibe o texto na tela (seu código original)*/
    mensagem.innerHTML = textoPedido;

    /*Executa a fala se o texto não estiver vazio*/
    if (textoPedido !== "") {
        falarTexto(textoPedido);
    }
}

function solicitarPedido(nome, pedido) 
{
    switch(pedido) {
        case 1:
            return "Olá, " + nome + "! Seu pedido de Pizza de Calabresa foi recebido!";
        case 2:
            return "Olá, " + nome + "! Seu pedido de Pizza de Quatro Queijos foi recebido!";
        case 3:
            return "Olá, " + nome + "! Seu pedido de Pizza de Frango com Catupiry foi recebido!";
        case 4:
            return "Olá, " + nome + "! Seu pedido de Pizza de Chocolate foi recebido!";
        default:
            return "Pedido Inválido. Por favor, selecione uma opção válida.";
    }
}

/*Nova função auxiliar isolada para gerenciar a voz*/
function falarTexto(texto)
{
    const falar = new SpeechSynthesisUtterance(texto);
    falar.lang = "pt-BR";
    falar.rate = 1.0; // Velocidade normal
    window.speechSynthesis.speak(falar);
}

function limparCampos() 
{
    const nome = document.getElementById('nome').value = "";
    const pedido = document.getElementById('pedido').value = "";
    const mensagem = document.getElementById('mensagem');
    mensagem.innerHTML = "";
}