import { Aluno } from "../models/Aluno";

export class AlunoRepository {
  private static instance: AlunoRepository;
  private alunos: Aluno[] = [];

  private constructor() {}

  public static getInstance(): AlunoRepository {
    if (!AlunoRepository.instance) {
      AlunoRepository.instance = new AlunoRepository();
    }
    return AlunoRepository.instance;
  }

  public inserir(aluno: Aluno): Aluno {
    this.alunos.push(aluno);
    return aluno;
  }

  public alterar(
    matricula: string,
    dados: Partial<{ nome: string; email: string; curso: string; mediaFinal: number }>
  ): Aluno | null {
    const aluno = this.buscarPorMatricula(matricula);
    if (!aluno) return null;

    if (dados.nome) aluno.setNome(dados.nome);
    if (dados.email) aluno.setEmail(dados.email);
    if (dados.curso) aluno.setCurso(dados.curso);
    if (dados.mediaFinal !== undefined) aluno.setMediaFinal(dados.mediaFinal);

    return aluno;
  }

  public buscarPorMatricula(matricula: string): Aluno | null {
    return this.alunos.find((a) => a.getMatricula() === matricula) ?? null;
  }

  public listarTodos(): Aluno[] {
    return this.alunos;
  }
}
