📚 API de Alunos — Express + Swagger
API REST construída com Node.js e Express, com documentação interativa gerada automaticamente pelo Swagger UI. Desenvolvida como atividade prática da disciplina de Sistemas Web.

🚀 Tecnologias utilizadas
PacoteVersãoFinalidadeNode.js18+Runtime JavaScriptExpress^4Framework HTTPswagger-jsdoc—Gera a spec OpenAPI a partir de comentários JSDocswagger-ui-express—Interface visual para testar as rotas no navegador

📁 Estrutura do projeto
api-alunos/
├── index.js          # Servidor e todas as rotas da API
├── package.json      # Dependências e metadados do projeto
├── package-lock.json
└── .gitignore        # Exclui node_modules do repositório

⚙️ Como executar localmente
1. Clone o repositório
bashgit clone https://github.com/seu-usuario/api-alunos.git
cd api-alunos
2. Instale as dependências
bashnpm install
3. Inicie o servidor
bashnode index.js
Você verá no terminal:
Servidor rodando em http://localhost:3000
Documentação Swagger em http://localhost:3000/api-docs

Dica: instale o nodemon para reiniciar o servidor automaticamente a cada alteração:
bashnpm install --save-dev nodemon
npx nodemon index.js


📋 Endpoints da API
Base URL: http://localhost:3000
MétodoRotaDescriçãoStatus de retornoGET/alunosLista todos os alunos200 OKGET/alunos/:idBusca um aluno pelo ID200 OK / 404 Not FoundPOST/alunosCadastra um novo aluno201 CreatedPUT/alunos/:idAtualiza um aluno existente200 OK / 404 Not FoundDELETE/alunos/:idRemove um aluno204 No Content / 404 Not Found
Exemplos de payload
POST /alunos — corpo da requisição:
json{
  "nome": "Carlos Mendes",
  "curso": "Sistemas Web"
}
PUT /alunos/1 — corpo da requisição:
json{
  "nome": "Carlos Mendes",
  "curso": "Engenharia de Software"
}

🧪 Testando a API
Pelo Swagger UI (recomendado)
Acesse http://localhost:3000/api-docs no navegador. A interface lista todas as rotas e permite executá-las sem precisar de nenhuma ferramenta externa:

Clique na rota desejada.
Clique em "Try it out".
Preencha os parâmetros (se necessário).
Clique em "Execute" e veja a resposta.

Pelo navegador (somente GET)
Acesse diretamente http://localhost:3000/alunos para listar todos os alunos.
Via curl
bash# Listar todos os alunos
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

💾 Dados em memória
Os dados são armazenados em um array na memória do servidor (sem banco de dados). Isso significa que toda vez que o servidor for reiniciado, os dados voltam ao estado inicial:
jslet alunos = [
  { id: 1, nome: "Ana Souza", curso: "Sistemas Web" },
  { id: 2, nome: "Bruno Lima", curso: "Banco de Dados" }
];

Em uma aplicação real, esses dados seriam persistidos em um banco de dados como MySQL, PostgreSQL ou MongoDB.


📖 Documentação OpenAPI
A API segue o padrão OpenAPI 3.0. A especificação é gerada automaticamente a partir dos comentários @swagger no index.js pelo pacote swagger-jsdoc.

📝 Licença
Projeto desenvolvido para fins educacionais — disciplina de Sistemas Web.
