const express = require('express');

const app = express();

const produtos = [
  { id: 1, nome: 'Tênis de corrida', categoria: 'tenis' },
  { id: 2, nome: 'Tênis casual', categoria: 'tenis' },
  { id: 3, nome: 'Bota de trilha', categoria: 'bota' },
];

app.get('/produtos', (req, res) => {
  const { categoria } = req.query;
  const lista = categoria
    ? produtos.filter((p) => p.categoria === categoria)
    : produtos;
  res.json(lista);
});

app.get('/texto', (req, res) => {
  res.send('Olá, Mundo!');
});

function exigeToken(req, res, next) {
  const autorizacao = req.headers.authorization;

  const semToken =
    !autorizacao ||
    !autorizacao.startsWith('Bearer ') ||
    autorizacao.length <= 'Bearer '.length;

  if (semToken) {
    return res.status(401).json({ erro: 'Token ausente' });
  }
  next();
}

app.get('/area-restrita', exigeToken, (req, res) => {
  res.json({ mensagem: 'Acesso liberado' });
});

const router = express.Router();

router.get('/', (req, res) => {
  res.json(['tenis', 'bota']);
});

app.use('/categorias', router);

if (require.main === module) {
  const PORT = process.env.PORT || 3001;
  app.listen(PORT, () => {
    console.log(`Exemplos extras em http://localhost:${PORT}`);
  });
}

module.exports = app;
