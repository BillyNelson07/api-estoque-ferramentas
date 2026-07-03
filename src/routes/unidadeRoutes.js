import { Router } from "express";
import * as UnidadeController from "../controllers/unidadeController.js";
import { autenticarToken } from "../middlewares/authMiddleware.js";

const router = Router();

router.post("/", UnidadeController.createUnidade);
router.get("/", autenticarToken, UnidadeController.getUnidades);
router.put("/:id", autenticarToken, UnidadeController.updateUnidade);
router.delete(
  "/unidades/:id",
  autenticarToken,
  UnidadeController.deleteUnidade
);

export default router;
