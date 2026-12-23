import { Router } from "express";
import * as utilizadorController from "../controllers/utilizador.controller.js";

const router = Router();

router.post("/registar", utilizadorController.registar);
router.post("/login", utilizadorController.login);

export default router;