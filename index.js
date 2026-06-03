const express = require("express");
const app = express();
const PORT = 3000;

const swaggerUi = require("swagger-ui-express");
const swaggerJsdoc = require("swagger-jsdoc");

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API de Alunos",
      version: "1.0.0",
      description: "API REST de exemplo para a disciplina de Sistemas Web"
    },
    servers: [{ url: "http://localhost:3000" }]
  },
  // Onde o Swagger vai procurar os comentários de documentação
  apis: ["./index.js"]
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);

// Disponibiliza a documentação em http://localhost:3000/api-docs
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));

/**
 * @swagger
 * /alunos:
 *   get:
 *     summary: Lista todos os alunos
 *     responses:
 *       200:
 *         description: Lista de alunos retornada com sucesso
 */
app.get("/alunos", (req, res) => {
  res.json(alunos);
});

/**
 * @swagger
 * /alunos:
 *   post:
 *     summary: Cadastra um novo aluno
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nome:
 *                 type: string
 *               curso:
 *                 type: string
 *     responses:
 *       201:
 *         description: Aluno criado com sucesso
 */
app.post("/alunos", (req, res) => {
  // ... código do POST
});

// Permite que a API entenda dados em formato JSON
app.use(express.json());

// "Banco de dados" em memória (apenas para o exemplo)
let alunos = [
  { id: 1, nome: "Ana Souza", curso: "Sistemas Web" },
  { id: 2, nome: "Bruno Lima", curso: "Banco de Dados" }
];

// Lista todos os alunos
app.get("/alunos", (req, res) => {
  res.json(alunos);
});

// Busca um aluno pelo id
app.get("/alunos/:id", (req, res) => {
  const aluno = alunos.find(a => a.id === Number(req.params.id));
  if (!aluno) {
    return res.status(404).json({ mensagem: "Aluno não encontrado" });
  }
  res.json(aluno);
});

app.post("/alunos", (req, res) => {
  const { nome, curso } = req.body;
  const novoAluno = {
    id: alunos.length ? alunos[alunos.length - 1].id + 1 : 1,
    nome,
    curso
  };
  alunos.push(novoAluno);
  res.status(201).json(novoAluno);
});

app.put("/alunos/:id", (req, res) => {
  const aluno = alunos.find(a => a.id === Number(req.params.id));
  if (!aluno) {
    return res.status(404).json({ mensagem: "Aluno não encontrado" });
  }
  const { nome, curso } = req.body;
  aluno.nome = nome ?? aluno.nome;
  aluno.curso = curso ?? aluno.curso;
  res.json(aluno);
});

app.delete("/alunos/:id", (req, res) => {
  const indice = alunos.findIndex(a => a.id === Number(req.params.id));
  if (indice === -1) {
    return res.status(404).json({ mensagem: "Aluno não encontrado" });
  }
  alunos.splice(indice, 1);
  res.status(204).send();
});

// Inicia o servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});