const { somar, nome } = require('./modulo.cjs');

console.log(`${nome}: 2 + 3 = ${somar(2, 3)}`);
console.log('typeof require em CommonJS:', typeof require);
