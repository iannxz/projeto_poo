import { Professor } from "../models/Professor";
import { ProfessorRepository } from "../repositories/ProfessorRepository";

export class ProfessorService {
  private repository: ProfessorRepository;

  constructor() {
    this.repository = ProfessorRepository.getInstance();
  }

  private validarEmail(email: string): void {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new Error("Email inválido");
    }
  }

  private validarCargaHoraria(carga: number): void {
    if (isNaN(carga) || carga <= 0 || carga > 80) {
      throw new Error("Carga horária inválida (deve ser entre 1 e 80)");
    }
  }

  public criar(
    nome: string,
    email: string,
    disciplina: string,
    cargaHoraria: number
  ): Professor {
    nome = nome.trim();
    email = email.trim().toLowerCase();
    disciplina = disciplina.trim();

    if (nome.length < 2) throw new Error("Nome deve ter pelo menos 2 caracteres");
    this.validarEmail(email);
    if (!disciplina) throw new Error("Disciplina não pode ser vazia");
    this.validarCargaHoraria(cargaHoraria);

    const existe = this.repository.buscarPorEmail(email);
    if (existe) {
      throw new Error(`Já existe um professor com o email '${email}'`);
    }

    const professor = new Professor(nome, email, disciplina, cargaHoraria);
    return this.repository.inserir(professor);
  }

  public atualizar(
    email: string,
    dados: Partial<{ nome: string; disciplina: string; cargaHoraria: number }>
  ): Professor {
    if (dados.nome !== undefined) {
      dados.nome = dados.nome.trim();
      if (dados.nome.length < 2) throw new Error("Nome deve ter pelo menos 2 caracteres");
    }

    if (dados.disciplina !== undefined) {
      dados.disciplina = dados.disciplina.trim();
      if (!dados.disciplina) throw new Error("Disciplina não pode ser vazia");
    }

    if (dados.cargaHoraria !== undefined) {
      this.validarCargaHoraria(dados.cargaHoraria);
    }

    const prof = this.repository.alterar(email, dados);
    if (!prof) {
      throw new Error(`Professor com email '${email}' não encontrado`);
    }
    return prof;
  }

  public buscarPorEmail(email: string): Professor {
    const prof = this.repository.buscarPorEmail(email);
    if (!prof) throw new Error(`Professor com email '${email}' não encontrado`);
    return prof;
  }

  public listarTodos(): Professor[] {
    return this.repository.listarTodos();
  }
}
