import express from "express";

const app = express();

//Se quiser executar no servidor o comando abaixo é só executar o comando.
app.get("/", (req, res) => {
    res.send("Rota Inicial - Sérgio");
});

//Se quiser executar no servidor é só executar o comando e no http://localhost:3000/trabalheconosco
app.get("/trabalheconosco", (req, res) => {
    res.send("Rota Trabalhe Conosco");
});

//se quiser executar no servidor é só executar o comando e no http://localhost:3000/contato
app.get("/contato", (req, res) => {
    res.send("Telefone: (33) 99999-9999");
});

app.listen(3000, () => {
    console.log("Servidor criado Agora Sérgio...")
});