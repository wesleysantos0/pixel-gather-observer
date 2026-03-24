# STORY-005 - Live Browser Demo (SSE)

## Status

Done

## Story

Como operador de observabilidade,  
quero abrir uma pagina local no navegador que receba estados em tempo real do observer,  
para acompanhar o fluxo visual sem perder o pipeline CLI-first.

## Acceptance Criteria

1. Existe servidor local para stream de transicoes via SSE.
2. Existe pagina `index.html` com canvas e painel lateral conectados ao stream.
3. Novas linhas no log `codex` atualizam canvas e painel no navegador.
4. Endpoint de snapshot de estado esta disponivel para carga inicial.
5. Existem testes para hub SSE e fluxo basico do demo server.

## Tasks / Subtasks

- [x] Implementar hub SSE para broadcast de transicoes
- [x] Implementar demo server HTTP (SSE + snapshot + static)
- [x] Criar pagina de demo com canvas e painel
- [x] Adicionar script npm para subir demo
- [x] Validar com testes automatizados

## Definition of Done

- [x] `npm run lint` sem erros
- [x] `npm run typecheck` sem erros
- [x] `npm test` sem falhas
- [x] Checklist e File List atualizados

## File List

- [x] `src/web/sse-hub.ts`
- [x] `src/web/demo-server.ts`
- [x] `src/web/run-demo-server.ts`
- [x] `src/web/public/index.html`
- [x] `tests/sse-hub.test.ts`
- [x] `tests/demo-server.test.ts`
- [x] `package.json`
- [x] `README.md`

## Notes

- Mantem principio CLI First: stream e observabilidade secundaria.
