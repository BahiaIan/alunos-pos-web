# Minha primeira API com Express

Você vai construir, do zero, uma API de usuários com Node.js e Express.
O projeto já vem com **testes prontos**: sua tarefa é completar os `TODO`
até todos passarem.

## Requisitos

- Node.js **20 ou superior**. Para conferir, rode: `node -v`
- Um editor (VS Code)
- Bruno (ou outro cliente HTTP) para testar à mão

## Passo a passo

1. Abra um terminal **dentro desta pasta** (onde está o `package.json`).
2. Instale as dependências:
   ```
   npm install
   ```
3. Rode os testes pela primeira vez:
   ```
   npm test
   ```
   No começo, a maioria dos testes **falha**. Isso é esperado: ainda não
   escrevemos o código.
4. Abra `server.js` e faça os `TODO 1` a `TODO 6`, **na ordem**.
5. Abra `routes/usuarios.js` e faça os `TODO A`, `TODO B` e `TODO C`.
6. Rode `npm test` depois de cada TODO e acompanhe quais testes passam.
7. Quando todos passarem, suba o servidor de verdade:
   ```
   npm start
   ```
   Deve aparecer: `Servidor rodando em http://localhost:3000`
8. Para reiniciar sozinho a cada alteração salva, use `npm run dev`.

## Qual TODO faz qual teste passar

| TODO | O que você escreve | Teste que depende dele |
|---|---|---|
| 1 | leitura de JSON | todos os POST |
| 3 | rota `GET /` | `GET /` |
| 4 + A | router montado + lista | `GET /usuarios` |
| B | busca por id | `GET /usuarios/1`, `/999`, `/abc` |
| C | criação com validação | os POST de criar e de validação |
| 5 | rota inexistente | `Rota inexistente retorna 404 em JSON` |
| 6 | tratador de erros | `JSON malformado retorna 400` |

## Testando no Bruno

Crie requisições para `http://localhost:3000` e confira o status e o corpo:

| Requisição | Corpo (JSON) | Status esperado |
|---|---|---|
| GET `/` | — | 200 |
| GET `/usuarios` | — | 200 |
| GET `/usuarios/1` | — | 200 |
| GET `/usuarios/999` | — | 404 |
| POST `/usuarios` | `{"nome":"Ana","email":"ana@exemplo.com"}` | 201 |
| POST `/usuarios` | `{"email":"x@exemplo.com"}` | 400 |

No POST, use **Body → JSON**. O Bruno envia o `Content-Type` correto.

## Problemas comuns

- **`EADDRINUSE`**: a porta 3000 já está em uso. Feche o outro servidor
  (Ctrl+C no terminal dele) e tente de novo.
- **POST responde 400 "nome é obrigatório" mesmo enviando o nome**:
  falta o `TODO 1` (leitura de JSON) ou o corpo não está como JSON.
- **A requisição fica carregando sem resposta**: algum middleware seu
  esqueceu de chamar `next()`.
- **`Cannot find module 'express'`**: faltou rodar `npm install`.

## Desafio extra (opcional)

Adicione `GET /usuarios?nome=ma` que filtre a lista pelo nome (sem diferenciar
maiúsculas de minúsculas) e crie um teste novo para ele.

## Exemplos extras

A pasta `exemplos-extras/` tem trechos mostrados nos slides (por exemplo `Promise.all`,
`req.query`, um middleware que responde 401 e a diferença entre CommonJS e ESM). Eles são
independentes do seu projeto e **não** entram no `npm test`. As instruções de como rodar
estão em `exemplos-extras/LEIA-ME.md`.
