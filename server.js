// =============================================================================
// server.js — ponto de entrada da API (VERSÃO INICIAL)
//
// Complete os TODOs NA ORDEM, de cima para baixo.
// A cada TODO, rode:  npm test   e veja mais testes passarem.
// =============================================================================

const express = require('express');
const usuariosRouter = require('./routes/usuarios');

const app = express();

// TODO 1: faça o app entender JSON no corpo das requisições.
// Dica: app.use( ... ) com o middleware embutido do Express para JSON.

app.use(express.json());

// TODO 2: crie um middleware que escreva no terminal "MÉTODO URL" de cada
// requisição (exemplo: GET /usuarios) e depois libere a requisição.
// Dica: função com (req, res, next) e chamada a next().
// Para não poluir os testes, só escreva o log se
//   process.env.NODE_ENV !== 'test'

app.use((req, res, next) => {
  if (process.env.NODE_ENV !== 'test') {
    console.log(`${req.method} ${req.url}`);
  }

  next();
});

// TODO 3: crie a rota GET / que responde (em JSON) o objeto:
//   { mensagem: 'API de usuários no ar' }
// Dica: app.get('/', (req, res) => { ... })

app.get('/', (req, res) => {
  res.json({
    mensagem: 'API de usuários no ar'
  });
});

// TODO 4: monte o router de usuários no prefixo /usuarios.
// Dica: app.use('/usuarios', usuariosRouter)
// (as rotas em si você escreve no arquivo routes/usuarios.js)

app.use('/usuarios', usuariosRouter);

// TODO 5: crie a resposta para rotas inexistentes: status 404 com o JSON
//   { erro: 'Rota não encontrada' }
// Dica: um app.use SEM caminho, DEPOIS de todas as rotas.

app.use((req, res) => {
  res.status(404).json({
    erro: 'Rota não encontrada'
  });
});


// TODO 6: crie o tratador de erros (4 parâmetros: err, req, res, next).
// - Se err.type === 'entity.parse.failed' responda 400 com
//     { erro: 'JSON inválido' }
// - Caso contrário, registre o erro com console.error e responda 500 com
//     { erro: 'Erro interno do servidor' }
// Dica: precisa ficar POR ÚLTIMO.

app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      erro: 'JSON inválido'
    });
  }

  console.error(err);

  return res.status(500).json({
    erro: 'Erro interno do servidor'
  });
});

// Já pronto: só abre a porta quando você roda "npm start" (não nos testes).
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
  });
}

module.exports = app;
