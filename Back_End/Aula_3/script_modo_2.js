console.log("Iniciando busca de dados do servidor...");

function buscaDadosServidor() {
    //CODIGO QUE BUSCA DADOS DO SERVIDOR
    return new Promise((resolve, reject) => {
        console.log("Buscando dados do servidor...");

        setTimeout(() => {
            let sucesso = Math.random() > 0.5;

            if(sucesso) {
                resolve("Dados recebidos com sucesso!");
            }
            else{
                reject("Falha ao buscar dados do servidor.");
            }
        }, 2000);
    });
}

const minhaFuncaoAssincrona = async () => {
    try {
        const mensagem = await buscaDadosServidor();
        console.log(mensagem);
    }
    catch (erro) {
        console.error(erro);
    }
}

minhaFuncaoAssincrona();

console.log("Final da execução!");