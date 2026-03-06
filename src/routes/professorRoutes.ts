import { Router } from "express";
import { ProfessorController } from "../controllers/ProfessorController";

const router = Router();
const controller = new ProfessorController();

router.post("/", (req, res) => controller.criar(req, res));
router.get("/", (req, res) => controller.listarTodos(req, res));
router.get("/:email", (req, res) => controller.buscarPorEmail(req, res));
router.put("/:email", (req, res) => controller.atualizar(req, res));

export default router;
