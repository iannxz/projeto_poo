import { Router } from "express";
import { AlunoController } from "../controllers/AlunoController";

const router = Router();
const controller = new AlunoController();

router.post("/", (req, res) => controller.criar(req, res));
router.get("/", (req, res) => controller.listarTodos(req, res));
router.get("/:matricula", (req, res) => controller.buscarPorMatricula(req, res));
router.put("/:matricula", (req, res) => controller.atualizar(req, res));

export default router;
