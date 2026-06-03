# 📚 API de Alunos — Express + Swagger

API REST construída com **Node.js** e **Express**, com documentação interativa gerada automaticamente pelo **Swagger UI**. Desenvolvida como atividade prática da disciplina de **Sistemas Web**.

---

## 🚀 Tecnologias utilizadas

| Pacote | Versão | Finalidade |
|---|---|---|
| [Node.js](https://nodejs.org/) | 18+ | Runtime JavaScript |
| [Express](https://expressjs.com/) | ^4 | Framework HTTP |
| [swagger-jsdoc](https://github.com/Surnet/swagger-jsdoc) | — | Gera a spec OpenAPI a partir de comentários JSDoc |
| [swagger-ui-express](https://github.com/scottie1984/swagger-ui-express) | — | Interface visual para testar as rotas no navegador |

---

## 📁 Estrutura do projeto

```
api-alunos/
├── index.js          # Servidor e todas as rotas da API
├── package.json      # Dependências e metadados do projeto
├── package-lock.json
└── .gitignore        # Exclui node_modules do repositório
```

---

## ⚙️ Como executar localmente

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/api-alunos.git
cd api-alunos
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Inicie o servidor

```bash
node index.js
```

Você verá no terminal:

```
Servidor rodando em http://localhost:3000
Documentação Swagger em http://localhost:3000/api-docs
```

> **Dica:** instale o `nodemon` para reiniciar o servidor automaticamente a cada alteração:
> ```bash
> npm install --save-dev nodemon
> npx nodemon index.js
> ```

---

## 📋 Endpoints da API

Base URL: `http://localhost:3000`

| Método | Rota | Descrição | Status de retorno |
|---|---|---|---|
| `GET` | `/alunos` | Lista todos os alunos | `200 OK` |
| `GET` | `/alunos/:id` | Busca um aluno pelo ID | `200 OK` / `404 Not Found` |
| `POST` | `/alunos` | Cadastra um novo aluno | `201 Created` |
| `PUT` | `/alunos/:id` | Atualiza um aluno existente | `200 OK` / `404 Not Found` |
| `DELETE` | `/alunos/:id` | Remove um aluno | `204 No Content` / `404 Not Found` |

### Exemplos de payload

**POST /alunos** — corpo da requisição:
```json
{
  "nome": "Carlos Mendes",
  "curso": "Sistemas Web"
}
```

**PUT /alunos/1** — corpo da requisição:
```json
{
  "nome": "Carlos Mendes",
  "curso": "Engenharia de Software"
}
```

---

## 🧪 Testando a API

### Pelo Swagger UI (recomendado)

Acesse **http://localhost:3000/api-docs** no navegador. A interface lista todas as rotas e permite executá-las sem precisar de nenhuma ferramenta externa:

1. Clique na rota desejada.
2. Clique em **"Try it out"**.
3. Preencha os parâmetros (se necessário).
4. Clique em **"Execute"** e veja a resposta.

### Pelo navegador (somente GET)

Acesse diretamente `http://localhost:3000/alunos` para listar todos os alunos.

### Via curl

```bash
# Listar todos os alunos
curl http://localhost:3000/alunos

# Buscar aluno por ID
curl http://localhost:3000/alunos/1

# Cadastrar novo aluno
curl -X POST http://localhost:3000/alunos \
  -H "Content-Type: application/json" \
  -d '{"nome": "Carlos Mendes", "curso": "Sistemas Web"}'

# Atualizar aluno
curl -X PUT http://localhost:3000/alunos/1 \
  -H "Content-Type: application/json" \
  -d '{"curso": "Engenharia de Software"}'

# Remover aluno
curl -X DELETE http://localhost:3000/alunos/1
```

---

## 💾 Dados em memória

Os dados são armazenados em um **array na memória** do servidor (sem banco de dados). Isso significa que toda vez que o servidor for reiniciado, os dados voltam ao estado inicial:

```js
let alunos = [
  { id: 1, nome: "Ana Souza", curso: "Sistemas Web" },
  { id: 2, nome: "Bruno Lima", curso: "Banco de Dados" }
];
```

> Em uma aplicação real, esses dados seriam persistidos em um banco de dados como MySQL, PostgreSQL ou MongoDB.

---

## 📖 Documentação OpenAPI

A API segue o padrão **OpenAPI 3.0**. A especificação é gerada automaticamente a partir dos comentários `@swagger` no `index.js` pelo pacote `swagger-jsdoc`.

---

## 📝 Licença

Projeto desenvolvido para fins educacionais — disciplina de **Sistemas Web**.
