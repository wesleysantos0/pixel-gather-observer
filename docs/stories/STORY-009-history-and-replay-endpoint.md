# STORY-009 - History and Replay Endpoint

## Status

Done

## Story

Como operador que abre o dashboard no meio da execucao,  
quero receber historico recente de transicoes,  
para ter contexto imediato antes dos novos eventos em tempo real.

## Acceptance Criteria

1. O servidor mantem historico recente de transicoes em memoria.
2. Existe endpoint `GET /history` com a lista de transicoes.
3. O historico respeita limite configuravel.
4. O dashboard carrega historico no bootstrap e exibe replay recente.
5. Existem testes para buffer de historico e endpoint.

## Tasks / Subtasks

- [x] Implementar `TransitionHistory` (ring buffer)
- [x] Integrar historico no demo server
- [x] Expor endpoint `/history`
- [x] Carregar replay inicial no dashboard
- [x] Cobrir com testes unitarios e integracao

## Definition of Done

- [x] `npm run lint` sem erros
- [x] `npm run typecheck` sem erros
- [x] `npm test` sem falhas
- [x] Checklist e File List atualizados

## File List

- [x] `src/core/transition-history.ts`
- [x] `src/web/demo-server.ts`
- [x] `src/web/public/index.html`
- [x] `tests/transition-history.test.ts`
- [x] `tests/demo-server.test.ts`
