import { Router } from "express";
import * as marcoController from "../controllers/marco.controller.js";

const router = Router();

router.get("/bebe/:idBebe", marcoController.listarPorBebe);
router.get("/:id", marcoController.obterPorId);
router.post("/", marcoController.criar);
router.put("/:id", marcoController.atualizar);
router.delete("/:id", marcoController.remover);

export default router;