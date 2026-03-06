import { Professor } from "../models/Professor";

export class ProfessorRepository {
  private static instance: ProfessorRepository;
  private professores: Professor[] = [];

  private constructor() {}

  public static getInstance(): ProfessorRepository {
    if (!ProfessorRepository.instance) {
      ProfessorRepository.instance = new ProfessorRepository();
    }
    return ProfessorRepository.instance;
  }

  public inserir(professor: Professor): Professor {
    this.professores.push(professor);
    return professor;
  }

  public alterar(
    email: string,
    dados: Partial<{ nome: string; disciplina: string; cargaHoraria: number }>
  ): Professor | null {
    const prof = this.buscarPorEmail(email);
    if (!prof) return null;

    if (dados.nome) prof.setNome(dados.nome);
    if (dados.disciplina) prof.setDisciplina(dados.disciplina);
    if (dados.cargaHoraria !== undefined) prof.setCargaHoraria(dados.cargaHoraria);

    return prof;
  }

  public buscarPorEmail(email: string): Professor | null {
    return this.professores.find((p) => p.getEmail() === email) ?? null;
  }

  public listarTodos(): Professor[] {
    return this.professores;
  }
}
