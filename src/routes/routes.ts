import { Router } from "express";
import alunoRoutes from "./alunoRoutes";
import professorRoutes from "./professorRoutes";

const router = Router();

router.use("/alunos", alunoRoutes);
router.use("/professores", professorRoutes);

export default router;
