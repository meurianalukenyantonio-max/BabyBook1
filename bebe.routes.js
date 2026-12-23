import { Router } from "express";
import * as bebeController from "../controllers/bebe.controller.js";

const router = Router();

router.get("/utilizador/:idUtilizador", bebeController.listarPorUtilizador);
router.get("/:id", bebeController.obterPorId);
router.post("/", bebeController.criar);
router.put("/:id", bebeController.atualizar);
router.delete("/:id", bebeController.remover);

export default router;