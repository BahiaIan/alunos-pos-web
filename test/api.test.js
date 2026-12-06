process.env.NODE_ENV = 'test';

const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const app = require('../server');

let servidor;
let base;

before(
  () =>
    new Promise((resolve) => {
      servidor = app.listen(0, '127.0.0.1', () => {
        base = `http://127.0.0.1:${servidor.address().port}`;
        resolve();
      });
    })
);

after(
  () =>
    new Promise((resolve) => {
      servidor.closeAllConnections();
      servidor.close(resolve);
    })
);

const postJson = (caminho, corpo) =>
  fetch(base + caminho, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(corpo),
  });

test('GET / responde 200 com JSON', async () => {
  const res = await fetch(base + '/');
  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-type'), /application\/json/);
  assert.deepEqual(await res.json(), { mensagem: 'API de usuários no ar' });
});

test('GET /usuarios lista os usuários iniciais', async () => {
  const res = await fetch(base + '/usuarios');
  assert.equal(res.status, 200);
  const lista = await res.json();
  assert.ok(Array.isArray(lista));
  assert.ok(lista.some((u) => u.nome === 'Maria'));
  assert.ok(lista.some((u) => u.nome === 'João'));
});

test('GET /usuarios/1 retorna a Maria', async () => {
  const res = await fetch(base + '/usuarios/1');
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), {
    id: 1,
    nome: 'Maria',
    email: 'maria@exemplo.com',
  });
});

test('GET /usuarios/999 retorna 404', async () => {
  const res = await fetch(base + '/usuarios/999');
  assert.equal(res.status, 404);
  assert.deepEqual(await res.json(), { erro: 'Usuário não encontrado' });
});

test('GET /usuarios/abc retorna 404', async () => {
  const res = await fetch(base + '/usuarios/abc');
  assert.equal(res.status, 404);
});

test('POST /usuarios cria usuário e ele pode ser consultado', async () => {
  const res = await postJson('/usuarios', {
    nome: 'Ana',
    email: 'ana@exemplo.com',
  });
  assert.equal(res.status, 201);
  const criado = await res.json();
  assert.equal(typeof criado.id, 'number');
  assert.equal(criado.nome, 'Ana');
  assert.equal(criado.email, 'ana@exemplo.com');

  const busca = await fetch(`${base}/usuarios/${criado.id}`);
  assert.equal(busca.status, 200);
  assert.deepEqual(await busca.json(), criado);
});

test('POST /usuarios sem nome retorna 400', async () => {
  const res = await postJson('/usuarios', { email: 'x@exemplo.com' });
  assert.equal(res.status, 400);
  assert.deepEqual(await res.json(), { erro: 'O campo nome é obrigatório' });
});

test('POST /usuarios com email inválido retorna 400', async () => {
  const res = await postJson('/usuarios', { nome: 'Teste', email: 'sem-arroba' });
  assert.equal(res.status, 400);
  assert.deepEqual(await res.json(), { erro: 'O campo email é inválido' });
});

test('POST /usuarios sem corpo retorna 400 (não 500)', async () => {
  const res = await fetch(base + '/usuarios', { method: 'POST' });
  assert.equal(res.status, 400);
});

test('POST /usuarios com JSON malformado retorna 400', async () => {
  const res = await fetch(base + '/usuarios', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{ nome: sem aspas',
  });
  assert.equal(res.status, 400);
  assert.deepEqual(await res.json(), { erro: 'JSON inválido' });
});

test('Rota inexistente retorna 404 em JSON', async () => {
  const res = await fetch(base + '/nao-existe');
  assert.equal(res.status, 404);
  assert.deepEqual(await res.json(), { erro: 'Rota não encontrada' });
});
