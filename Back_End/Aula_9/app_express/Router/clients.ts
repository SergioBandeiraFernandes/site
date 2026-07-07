import {Router} from "express";

const router = Router();

router.get("/clients", (req, res) => {
    res.send("Rota funcioando!");
});

router.get("/sobrenos", (req, res) => {
    res.send("Rota sobre a empresa...funcionando!");
});

router.get("/contato", (req, res) => {
    res.send("Rota contato (33)9999-9999...Funcionando!");
})

export default router;