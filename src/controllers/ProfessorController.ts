import { Request, Response } from "express";
import { ProfessorService } from "../services/ProfessorService";

export class ProfessorController {
  private service: ProfessorService;

  constructor() {
    this.service = new ProfessorService();
  }

  public criar(req: Request, res: Response): void {
    const { nome, email, disciplina, cargaHoraria } = req.body;

    if (!nome || !email || !disciplina || cargaHoraria === undefined) {
      res.status(400).json({
        sucesso: false,
        mensagem: "Campos obrigatórios: nome, email, disciplina, cargaHoraria",
      });
      return;
    }

    try {
      const professor = this.service.criar(nome, email, disciplina, Number(cargaHoraria));
      res.status(201).json({
        sucesso: true,
        mensagem: "Professor cadastrado",
        dados: professor.toJSON(),
      });
    } catch (error: any) {
      res.status(400).json({ sucesso: false, mensagem: error.message });
    }
  }

  public atualizar(req: Request, res: Response): void {
    const { email } = req.params;
    const { nome, disciplina, cargaHoraria } = req.body;

    try {
      const prof = this.service.atualizar(email, {
        nome,
        disciplina,
        cargaHoraria: cargaHoraria !== undefined ? Number(cargaHoraria) : undefined,
      });

      res.status(200).json({
        sucesso: true,
        mensagem: "Professor atualizado com sucesso",
        dados: prof.toJSON(),
      });
    } catch (error: any) {
      res.status(404).json({ sucesso: false, mensagem: error.message });
    }
  }

  public buscarPorEmail(req: Request, res: Response): void {
    const { email } = req.params;

    try {
      const prof = this.service.buscarPorEmail(email);
      res.status(200).json({ sucesso: true, dados: prof.toJSON() });
    } catch (error: any) {
      res.status(404).json({ sucesso: false, mensagem: error.message });
    }
  }

  public listarTodos(_req: Request, res: Response): void {
    const lista = this.service.listarTodos();

    res.status(200).json({
      sucesso: true,
      total: lista.length,
      dados: lista.map((p) => p.toJSON()),
    });
  }
}
