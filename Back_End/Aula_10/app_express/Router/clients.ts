import {Router} from "express";
import clientsController from "../Controller/clientsController.js";

const router = Router();

router.get("/", clientsController.index);

router.get("/sobrenos", clientsController.sobrenos);

/*router.get("/sobrenos", (req, res) => {
     res.send("Rota sobre a empresa...funcionando!");
});*/

router.get("/contato", (req, res) => {
    res.send("Rota contato (33)9999-9999...Funcionando!");
});

export default router;