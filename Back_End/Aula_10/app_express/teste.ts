import express from "express";
import clientsRouter from "./Router/clients.js";
import db from "./db.js"

const app = express();

app.use(clientsRouter);
app.set('view engine','pug');
app.set('views','./Views');

db.sync().then(() =>{
    console.log("Conectado com o banco: "+process.env.DB_NAME+" com sucesso!");
}).then(() =>{
    app.listen(process.env.PORT, () => {
    console.log("Servidor rodando Sergio...")
    })
})

