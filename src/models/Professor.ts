import { Pessoa } from "./Pessoa";

export class Professor extends Pessoa {
  private _disciplina: string;
  private _cargaHoraria: number;

  constructor(
    nome: string,
    email: string,
    disciplina: string,
    cargaHoraria: number
  ) {
    super(nome, email);
    this._disciplina = disciplina;
    this._cargaHoraria = cargaHoraria;
  }

  public getDisciplina(): string {
    return this._disciplina;
  }

  public setDisciplina(disciplina: string): void {
    this._disciplina = disciplina;
  }

  public getCargaHoraria(): number {
    return this._cargaHoraria;
  }

  public setCargaHoraria(carga: number): void {
    this._cargaHoraria = carga;
  }

  public mostrarDados(): string {
    return `${super.mostrarDados()} | Disciplina: ${this._disciplina} | Carga Horária: ${this._cargaHoraria}h`;
  }

  public toJSON() {
    const base = {
      nome: this.getNome(),
      email: this.getEmail(),
      disciplina: this._disciplina,
      cargaHoraria: this._cargaHoraria,
    };
    return { ...base, dadosCompletos: this.mostrarDados() };
  }
}
