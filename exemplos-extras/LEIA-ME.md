# Exemplos extras

Rode a partir da pasta do projeto (a que tem o `package.json`).

Só com Node:

```
node exemplos-extras/node/zlib-thread-pool.js
node exemplos-extras/node/promise-all.js
node exemplos-extras/node/cjs/principal.cjs
node exemplos-extras/node/esm/principal.mjs
node exemplos-extras/node/esm-com-package-json/index.js
node exemplos-extras/node/fechar-servidor.js
node exemplos-extras/node/promise-pendente.js
```

Com Express (faça `npm install` antes):

```
node exemplos-extras/express/app-extras.js
node exemplos-extras/express/verificar.js
```

O app sobe na porta 3001. Rotas: `/produtos`, `/produtos?categoria=tenis`, `/texto`,
`/area-restrita`, `/categorias`.
