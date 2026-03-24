# STORY-014 - Network Hardening (Host + CORS)

## Status

Done

## Story

Como operador executando a demo em diferentes ambientes de rede,  
quero controlar host de bind e politica CORS,  
para expor o dashboard com seguranca e previsibilidade.

## Acceptance Criteria

1. Demo server aceita host configuravel.
2. Demo server aplica header CORS configuravel.
3. Suporta preflight `OPTIONS`.
4. CORS e aplicado em endpoints JSON, SSE e arquivos estaticos.
5. Existem testes cobrindo header CORS.

## Tasks / Subtasks

- [x] Adicionar `host` e `corsOrigin` no demo server
- [x] Aplicar CORS em respostas JSON/SSE/static
- [x] Implementar resposta `OPTIONS`
- [x] Expor args `--host` e `--cors-origin` no runner
- [x] Adicionar teste de CORS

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
