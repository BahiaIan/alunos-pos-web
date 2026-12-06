process.on('exit', (codigo) => console.log(`processo encerrou com código ${codigo}`));

new Promise(() => { });

console.log('fim do código síncrono');
