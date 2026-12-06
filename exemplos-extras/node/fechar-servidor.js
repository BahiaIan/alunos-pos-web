const http = require('node:http');

const servidor = http.createServer((req, res) => res.end('ok'));

servidor.listen(0, () => {
  console.log('1. servidor aberto: o processo continua vivo porque há um recurso ativo');

  setTimeout(() => {
    servidor.close(() => {
      console.log('3. servidor fechado: não há mais recursos ativos');
    });
    console.log('2. close() chamado: o servidor para de aceitar novas conexões');
  }, 500);
});

process.on('exit', () => console.log('4. processo encerrou sozinho'));
