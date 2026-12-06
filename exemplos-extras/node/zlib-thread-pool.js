const zlib = require('node:zlib');

const texto = Buffer.from('node.js '.repeat(10000));

zlib.deflate(texto, (erro, comprimido) => {
  if (erro) throw erro;
  console.log(`original   : ${texto.length} bytes`);
  console.log(`comprimido : ${comprimido.length} bytes`);

  zlib.inflate(comprimido, (erro2, original) => {
    if (erro2) throw erro2;
    console.log('descompactado igual ao original:', original.equals(texto));
  });
});

console.log('esta linha sai ANTES: a compressão roda na thread pool');
