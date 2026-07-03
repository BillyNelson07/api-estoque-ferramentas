import { Router } from "express";
import * as FerramentaController from "../controllers/ferramentaController.js";
import { autenticarToken } from "../middlewares/authMiddleware.js";

const router = Router();

router.post(
  "/ferramentas",
  autenticarToken,
  FerramentaController.createFerramenta
);
router.get(
  "/ferramentas",
  autenticarToken,
  FerramentaController.getFerramentas
);
router.put(
  "/ferramentas/:id",
  autenticarToken,
  FerramentaController.updateFerramenta
);
router.delete(
  "/ferramentas/:id",
  autenticarToken,
  FerramentaController.deleteFerramenta
);

export default router;
