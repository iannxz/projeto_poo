import { IPessoa } from "../interfaces/IPessoa";

// classe base abstrata — Aluno e Professor herdam daqui
export abstract class Pessoa implements IPessoa {
  private _nome: string;
  private _email: string;

  constructor(nome: string, email: string) {
    this._nome = nome;
    this._email = email;
  }

  public getNome(): string {
    return this._nome;
  }

  public setNome(nome: string): void {
    this._nome = nome;
  }

  public getEmail(): string {
    return this._email;
  }

  public setEmail(email: string): void {
    this._email = email;
  }

  // implementa o contrato definido na interface IPessoa
  public mostrarDados(): string {
    return `Nome: ${this._nome} | Email: ${this._email}`;
  }
}
