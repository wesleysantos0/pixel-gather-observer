# STORY-013 - Optional Token Auth for Web Endpoints

## Status

Done

## Story

Como operador executando o observer fora da maquina local,  
quero proteger endpoints de observabilidade com token opcional,  
para evitar acesso nao autorizado aos streams e snapshots.

## Acceptance Criteria

1. Auth por token e opcional e configuravel no demo server.
2. Sem token configurado, comportamento atual permanece.
3. Com token configurado, endpoints sensiveis exigem autenticacao.
4. Auth funciona via header e query param (compatibilidade EventSource).
5. Existem testes de autorizacao e bloqueio.

## Tasks / Subtasks

- [x] Adicionar `authToken` no demo server
- [x] Implementar validador de token em endpoints sensiveis
- [x] Aceitar token por `Authorization`, `x-pgo-token` e `?token=`
- [x] Expor arg `--auth-token` no runner
- [x] Adicionar testes de bloqueio/liberacao

## Definition of Done

- [x] `npm run lint` sem erros
- [x] `npm run typecheck` sem erros
- [x] `npm test` sem falhas
- [x] Checklist e File List atualizados

## File List

- [x] `src/web/demo-server.ts`
- [x] `src/web/run-demo-server.ts`
- [x] `tests/demo-server.test.ts`
- [x] `README.md`
