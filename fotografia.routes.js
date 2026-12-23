import { Router } from "express";
import * as fotografiaController from "../controllers/fotografia.controller.js";

const router = Router();

router.get("/bebe/:idBebe", fotografiaController.listarPorBebe);
router.get("/:id", fotografiaController.obterPorId);
router.post("/", fotografiaController.criar);
router.put("/:id", fotografiaController.atualizar);
router.delete("/:id", fotografiaController.remover);

export default router;