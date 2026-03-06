# 🏫 POO Escola — API REST com Node.js + TypeScript

> Sistema de gerenciamento de **Alunos** e **Professores** desenvolvido com princípios de Programação Orientada a Objetos, padrões de projeto e arquitetura em camadas.

---

## 📐 Diagrama UML

```
          ┌─────────────────────┐
          │    «Interface»      │
          │      IPessoa        │
          ├─────────────────────┤
          │ + mostrarDados()    │
          └────────┬────────────┘
                   │ implements
          ┌────────▼────────────┐
          │  Pessoa (abstract)  │
          ├─────────────────────┤
          │ - nome: string      │
          │ - email: string     │
          ├─────────────────────┤
          │ + mostrarDados()    │
          └──────┬──────┬───────┘
                 │      │ extends
        ┌────────▼──┐  ┌▼──────────────┐
        │   Aluno   │  │   Professor   │
        ├───────────┤  ├───────────────┤
        │ matricula │  │ disciplina    │
        │ curso     │  │ cargaHoraria  │
        │ mediaFinal│  ├───────────────┤
        ├───────────┤  │mostrarDados() │
        │mostrarDados│  │ inserir()     │
        │estaAprovado│  │ alterar()     │
        │ inserir() │  └───────────────┘
        │ alterar() │
        └───────────┘
```

---

## 🗂️ Estrutura do Projeto

```
src/
├── config/
│   ├── enum/
│   │   └── EnvKey.ts          # Enumeração das variáveis de ambiente
│   └── EnvVar.ts              # Leitura segura do .env
│
├── interfaces/
│   └── IPessoa.ts             # Contrato da interface
│
├── models/
│   ├── Pessoa.ts              # Classe abstrata base
│   ├── Aluno.ts               # Herda de Pessoa
│   └── Professor.ts           # Herda de Pessoa
│
├── repositories/
│   ├── AlunoRepository.ts     # Singleton + Repository (Aluno)
│   └── ProfessorRepository.ts # Singleton + Repository (Professor)
│
├── services/
│   ├── AlunoService.ts        # Regras de negócio (Aluno)
│   └── ProfessorService.ts    # Regras de negócio (Professor)
│
├── controllers/
│   ├── AlunoController.ts     # Requisições HTTP (Aluno)
│   └── ProfessorController.ts # Requisições HTTP (Professor)
│
├── routes/
│   ├── alunoRoutes.ts
│   ├── professorRoutes.ts
│   └── routes.ts              # Agrupador de rotas
│
└── server.ts                  # Ponto de entrada
```

---

## 🚀 Como Rodar

### Pré-requisitos

- [Node.js](https://nodejs.org/) v18+
- [npm](https://www.npmjs.com/)

### Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/poo-escola.git
cd poo-escola

# Instale as dependências
npm install
```

### Configuração

Crie o arquivo `.env` na raiz do projeto:

```env
SERVER_PORT=3000

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=sua_senha
DB_DATABASE=escola
```

### Executar em modo desenvolvimento

```bash
npm run dev
```

O servidor estará disponível em `http://localhost:3000`

---

## 📡 Endpoints

### 👨‍🎓 Alunos — `/alunos`

| Método | Rota                   | Descrição                  |
|--------|------------------------|----------------------------|
| POST   | `/alunos`              | Criar novo aluno           |
| GET    | `/alunos`              | Listar todos os alunos     |
| GET    | `/alunos/:matricula`   | Buscar aluno por matrícula |
| PUT    | `/alunos/:matricula`   | Atualizar dados do aluno   |

#### POST `/alunos` — Criar aluno

**Body:**
```json
{
  "nome": "Lucas Pereira",
  "email": "lucas@email.com",
  "matricula": "2024001",
  "curso": "Desenvolvimento de Sistemas",
  "mediaFinal": 8.5
}
```

**Resposta (201):**
```json
{
  "sucesso": true,
  "mensagem": "Aluno criado com sucesso",
  "dados": {
    "nome": "Lucas Pereira",
    "email": "lucas@email.com",
    "matricula": "2024001",
    "curso": "Desenvolvimento de Sistemas",
    "mediaFinal": 8.5,
    "aprovado": true,
    "dadosCompletos": "Nome: Lucas Pereira | Email: lucas@email.com | Matrícula: 2024001 | Curso: Desenvolvimento de Sistemas | Média: 8.5"
  }
}
```

#### PUT `/alunos/:matricula` — Atualizar aluno

**Body (todos os campos são opcionais):**
```json
{
  "nome": "Lucas Pereira Silva",
  "mediaFinal": 7.0
}
```

---

### 👩‍🏫 Professores — `/professores`

| Método | Rota                    | Descrição                    |
|--------|-------------------------|------------------------------|
| POST   | `/professores`          | Criar novo professor         |
| GET    | `/professores`          | Listar todos os professores  |
| GET    | `/professores/:email`   | Buscar professor por email   |
| PUT    | `/professores/:email`   | Atualizar dados do professor |

#### POST `/professores` — Criar professor

**Body:**
```json
{
  "nome": "Ana Souza",
  "email": "ana@escola.com",
  "disciplina": "Programação Orientada a Objetos",
  "cargaHoraria": 40
}
```

**Resposta (201):**
```json
{
  "sucesso": true,
  "mensagem": "Professor cadastrado",
  "dados": {
    "nome": "Ana Souza",
    "email": "ana@escola.com",
    "disciplina": "Programação Orientada a Objetos",
    "cargaHoraria": 40,
    "dadosCompletos": "Nome: Ana Souza | Email: ana@escola.com | Disciplina: Programação Orientada a Objetos | Carga Horária: 40h"
  }
}
```

---

## 🧠 Conceitos de POO Aplicados

| Conceito | Onde foi aplicado |
|---|---|
| **Abstração** | Classe `Pessoa` abstrata com comportamento base |
| **Encapsulamento** | Atributos `private` com getters/setters públicos |
| **Herança** | `Aluno` e `Professor` estendem `Pessoa` |
| **Polimorfismo** | `mostrarDados()` sobrescrito em cada subclasse |
| **Interface** | `IPessoa` define o contrato `mostrarDados()` |

---

## 🏗️ Design Patterns

| Pattern | Onde foi aplicado |
|---|---|
| **Singleton** | `AlunoRepository` e `ProfessorRepository` — uma única instância em memória |
| **Repository** | Camada de acesso a dados isolada dos serviços |
| **MVC / Layered** | Separação em Controllers → Services → Repositories → Models |

---

## ✅ Validações Implementadas

**Aluno:**
- Nome com mínimo 2 caracteres
- Email com formato válido
- Matrícula não pode ser vazia
- Matrícula única (sem duplicatas)
- Média final entre `0` e `10`

**Professor:**
- Nome com mínimo 2 caracteres
- Email com formato válido e único
- Disciplina não pode ser vazia
- Carga horária entre `1` e `80` horas

---

## 🛠️ Tecnologias

- **Node.js** — runtime JavaScript
- **TypeScript** — tipagem estática
- **Express** — framework HTTP
- **ts-node-dev** — hot reload em desenvolvimento
- **dotenv** — variáveis de ambiente

---

## 📦 Scripts disponíveis

```bash
npm run dev    # Inicia em modo dev com hot reload
npm run build  # Compila o TypeScript para JavaScript
npm start      # Executa a versão compilada
```

---

## 📁 Arquivo `.gitignore`

```
node_modules/
dist/
.env
```

> ⚠️ O arquivo `.env` **nunca** deve ser versionado — ele contém senhas e configurações sensíveis.

---

<div align="center">
  <sub>Desenvolvido como atividade prática de Programação Orientada a Objetos</sub>
</div>