import express from "express";
import clientRouter from "./Router/clients.js";

const app = express();

app.use(clientRouter);

app.listen(3000, () => {
    console.log("Servidor rodando Sergio...")
})