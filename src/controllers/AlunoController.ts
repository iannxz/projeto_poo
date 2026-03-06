import { Request, Response } from "express";
import { AlunoService } from "../services/AlunoService";

export class AlunoController {
  private service: AlunoService;

  constructor() {
    this.service = new AlunoService();
  }

  public criar(req: Request, res: Response): void {
    const { nome, email, matricula, curso, mediaFinal } = req.body;

    if (!nome || !email || !matricula || !curso || mediaFinal === undefined) {
      res.status(400).json({
        sucesso: false,
        mensagem: "Preencha todos os campos: nome, email, matricula, curso, mediaFinal",
      });
      return;
    }

    try {
      const aluno = this.service.criar(nome, email, matricula, curso, Number(mediaFinal));
      res.status(201).json({
        sucesso: true,
        mensagem: "Aluno criado com sucesso",
        dados: aluno.toJSON(),
      });
    } catch (error: any) {
      res.status(400).json({ sucesso: false, mensagem: error.message });
    }
  }

  public atualizar(req: Request, res: Response): void {
    const { matricula } = req.params;
    const { nome, email, curso, mediaFinal } = req.body;

    try {
      const atualizado = this.service.atualizar(matricula, {
        nome,
        email,
        curso,
        mediaFinal: mediaFinal !== undefined ? Number(mediaFinal) : undefined,
      });

      res.status(200).json({
        sucesso: true,
        mensagem: "Dados atualizados",
        dados: atualizado.toJSON(),
      });
    } catch (error: any) {
      res.status(404).json({ sucesso: false, mensagem: error.message });
    }
  }

  public buscarPorMatricula(req: Request, res: Response): void {
    const { matricula } = req.params;

    try {
      const aluno = this.service.buscarPorMatricula(matricula);
      res.status(200).json({ sucesso: true, dados: aluno.toJSON() });
    } catch (error: any) {
      res.status(404).json({ sucesso: false, mensagem: error.message });
    }
  }

  public listarTodos(_req: Request, res: Response): void {
    const lista = this.service.listarTodos();

    res.status(200).json({
      sucesso: true,
      total: lista.length,
      dados: lista.map((a) => a.toJSON()),
    });
  }
}
