const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const app = require('./app-extras');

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

test('GET /produtos devolve os 3 produtos', async () => {
  const res = await fetch(base + '/produtos');
  assert.equal(res.status, 200);
  assert.equal((await res.json()).length, 3);
});

test('GET /produtos?categoria=tenis devolve só os tênis', async () => {
  const res = await fetch(base + '/produtos?categoria=tenis');
  assert.equal(res.status, 200);
  const lista = await res.json();
  assert.equal(lista.length, 2);
  assert.ok(lista.every((p) => p.categoria === 'tenis'));
});

test('GET /texto devolve texto com Content-Type text/html', async () => {
  const res = await fetch(base + '/texto');
  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-type'), /text\/html/);
  assert.equal(await res.text(), 'Olá, Mundo!');
});

test('GET /area-restrita sem Authorization retorna 401', async () => {
  const res = await fetch(base + '/area-restrita');
  assert.equal(res.status, 401);
  assert.deepEqual(await res.json(), { erro: 'Token ausente' });
});

test('GET /area-restrita com "Bearer " vazio retorna 401', async () => {
  const res = await fetch(base + '/area-restrita', { headers: { Authorization: 'Bearer ' } });
  assert.equal(res.status, 401);
});

test('GET /area-restrita com Authorization retorna 200', async () => {
  const res = await fetch(base + '/area-restrita', { headers: { Authorization: 'Bearer qualquer-coisa' } });
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { mensagem: 'Acesso liberado' });
});

test('GET /categorias vem do express.Router()', async () => {
  const res = await fetch(base + '/categorias');
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), ['tenis', 'bota']);
});
