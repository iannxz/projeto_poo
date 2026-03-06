import { Pessoa } from "./Pessoa";

export class Aluno extends Pessoa {
  private _matricula: string;
  private _curso: string;
  private _mediaFinal: number;

  constructor(
    nome: string,
    email: string,
    matricula: string,
    curso: string,
    mediaFinal: number
  ) {
    super(nome, email);
    this._matricula = matricula;
    this._curso = curso;
    this._mediaFinal = mediaFinal;
  }

  public getMatricula(): string {
    return this._matricula;
  }

  public setMatricula(matricula: string): void {
    this._matricula = matricula;
  }

  public getCurso(): string {
    return this._curso;
  }

  public setCurso(curso: string): void {
    this._curso = curso;
  }

  public getMediaFinal(): number {
    return this._mediaFinal;
  }

  public setMediaFinal(media: number): void {
    this._mediaFinal = media;
  }

  // sobrescreve o método da classe pai (polimorfismo)
  public mostrarDados(): string {
    return `${super.mostrarDados()} | Matrícula: ${this._matricula} | Curso: ${this._curso} | Média: ${this._mediaFinal}`;
  }

  // nota de corte: 6
  public estaAprovado(): boolean {
    return this._mediaFinal >= 6;
  }

  public toJSON() {
    return {
      nome: this.getNome(),
      email: this.getEmail(),
      matricula: this._matricula,
      curso: this._curso,
      mediaFinal: this._mediaFinal,
      aprovado: this.estaAprovado(),
      dadosCompletos: this.mostrarDados(),
    };
  }
}
