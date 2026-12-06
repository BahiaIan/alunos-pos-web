// =============================================================================
// routes/usuarios.js — rotas de /usuarios (VERSÃO INICIAL)
//
// Neste arquivo os caminhos são relativos ao prefixo /usuarios:
//   router.get('/')     →  GET /usuarios
//   router.get('/:id')  →  GET /usuarios/:id
// =============================================================================

const { Router } = require('express');

const router = Router();

// Dados de exemplo (ficam só na memória: somem ao reiniciar o servidor).
const usuarios = [
  { id: 1, nome: 'Maria', email: 'maria@exemplo.com' },
  { id: 2, nome: 'João', email: 'joao@exemplo.com' },
];
let proximoId = 3;

// TODO A: GET /  →  responde (JSON) a lista completa de usuários.

router.get('/', (req, res) => {
  res.json(usuarios);
});

// TODO B: GET /:id  →  busca o usuário pelo id.
// - req.params.id chega como TEXTO: converta com Number(...).
// - Se não existir, responda status 404 com { erro: 'Usuário não encontrado' }.
// - Se existir, responda o usuário em JSON.

router.get('/:id', (req, res) => {
  const id = Number(req.params.id);

  const usuario = usuarios.find(usuario => usuario.id === id);

  if (!usuario) {
    return res.status(404).json({
      erro: 'Usuário não encontrado'
    });
  }

  res.json(usuario);
});

// TODO C: POST /  →  cria um usuário a partir do corpo JSON.
// - Leia nome e email de req.body (cuidado: req.body pode ser undefined;
//   dica: req.body ?? {} ).
// - nome precisa ser texto não vazio; senão: status 400 com
//     { erro: 'O campo nome é obrigatório' }
// - email precisa ser texto e conter '@'; senão: status 400 com
//     { erro: 'O campo email é inválido' }
// - Se válido: crie { id: proximoId++, nome, email }, adicione ao array
//   e responda status 201 com o usuário criado.

router.post('/', (req, res) => {
  const { nome, email } = req.body ?? {};

  // Validação do nome.
  if (typeof nome !== 'string' || nome.trim() === '') {
    return res.status(400).json({
      erro: 'O campo nome é obrigatório'
    });
  }

  // Validação do email.
  if (typeof email !== 'string' || !email.includes('@')) {
    return res.status(400).json({
      erro: 'O campo email é inválido'
    });
  }

  // Criação do usuário.
  const novoUsuario = {
    id: proximoId++,
    nome,
    email
  };

  usuarios.push(novoUsuario);

  res.status(201).json(novoUsuario);
});


module.exports = router;
