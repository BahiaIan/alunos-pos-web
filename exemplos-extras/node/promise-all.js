const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function consultarBanco(nome, ms, saldo) {
  await esperar(ms);
  return { banco: nome, saldo };
}

const bancoA = () => consultarBanco('Banco A', 300, 100);
const bancoB = () => consultarBanco('Banco B', 300, 250);
const bancoC = () => consultarBanco('Banco C', 300, 75);

async function bancoComFalha() {
  await esperar(200);
  throw new Error('Banco D fora do ar');
}

async function criarUsuario() {
  await esperar(200);
  return { id: 7 };
}
async function criarPedido(usuarioId) {
  await esperar(200);
  return { pedido: 1, usuarioId };
}

async function main() {
  const nomes = (lista) => lista.map((x) => x.banco).join(', ');

  let inicio = Date.now();
  const a = await bancoA();
  const b = await bancoB();
  const c = await bancoC();
  console.log('1) sequencial  :', nomes([a, b, c]), `-> ${Date.now() - inicio}ms`);

  inicio = Date.now();
  const todos = await Promise.all([bancoA(), bancoB(), bancoC()]);
  console.log('2) Promise.all :', nomes(todos), `-> ${Date.now() - inicio}ms`);

  try {
    await Promise.all([bancoA(), bancoComFalha()]);
  } catch (erro) {
    console.log('3) Promise.all com falha: rejeitou ->', erro.message);
  }

  const situacao = await Promise.allSettled([bancoA(), bancoComFalha()]);
  situacao.forEach((r, i) => {
    const detalhe = r.status === 'fulfilled' ? r.value.banco : r.reason.message;
    console.log(`4) allSettled [${i}]:`, r.status, '->', detalhe);
  });

  inicio = Date.now();
  const usuario = await criarUsuario();
  const pedido = await criarPedido(usuario.id);
  console.log('5) dependência :', `pedido ${pedido.pedido} do usuário ${pedido.usuarioId}`, `-> ${Date.now() - inicio}ms`);
}

main();
