import { Aluno } from "../models/Aluno";
import { AlunoRepository } from "../repositories/AlunoRepository";

export class AlunoService {
  private repository: AlunoRepository;

  constructor() {
    this.repository = AlunoRepository.getInstance();
  }

  private validarEmail(email: string): void {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(email)) {
      throw new Error("Email inválido");
    }
  }

  private validarMedia(media: number): void {
    if (isNaN(media) || media < 0 || media > 10) {
      throw new Error("Média final deve ser entre 0 e 10");
    }
  }

  public criar(
    nome: string,
    email: string,
    matricula: string,
    curso: string,
    mediaFinal: number
  ): Aluno {
    nome = nome.trim();
    email = email.trim().toLowerCase();
    matricula = matricula.trim();
    curso = curso.trim();

    if (nome.length < 2) throw new Error("Nome deve ter pelo menos 2 caracteres");
    this.validarEmail(email);
    if (!matricula) throw new Error("Matrícula não pode ser vazia");
    if (!curso) throw new Error("Curso não pode ser vazio");
    this.validarMedia(mediaFinal);

    // checa duplicidade antes de criar
    if (this.repository.buscarPorMatricula(matricula)) {
      throw new Error(`Matrícula '${matricula}' já cadastrada`);
    }

    const aluno = new Aluno(nome, email, matricula, curso, mediaFinal);
    return this.repository.inserir(aluno);
  }

  public atualizar(
    matricula: string,
    dados: Partial<{ nome: string; email: string; curso: string; mediaFinal: number }>
  ): Aluno {
    if (dados.nome !== undefined) {
      dados.nome = dados.nome.trim();
      if (dados.nome.length < 2) throw new Error("Nome deve ter pelo menos 2 caracteres");
    }

    if (dados.email !== undefined) {
      dados.email = dados.email.trim().toLowerCase();
      this.validarEmail(dados.email);
    }

    if (dados.curso !== undefined) {
      dados.curso = dados.curso.trim();
      if (!dados.curso) throw new Error("Curso não pode ser vazio");
    }

    if (dados.mediaFinal !== undefined) {
      this.validarMedia(dados.mediaFinal);
    }

    const aluno = this.repository.alterar(matricula, dados);
    if (!aluno) {
      throw new Error(`Aluno com matrícula '${matricula}' não encontrado`);
    }
    return aluno;
  }

  public buscarPorMatricula(matricula: string): Aluno {
    const aluno = this.repository.buscarPorMatricula(matricula);
    if (!aluno) throw new Error(`Aluno com matrícula '${matricula}' não encontrado`);
    return aluno;
  }

  public listarTodos(): Aluno[] {
    return this.repository.listarTodos();
  }
}
