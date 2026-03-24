# STORY-012 - Live Metrics SSE and UI Panel

## Status

Done

## Story

Como operador monitorando a saude do observer,  
quero receber metricas em tempo real via SSE e ver isso no dashboard,  
para acompanhar throughput e erros sem polling manual.

## Acceptance Criteria

1. Existe endpoint SSE `GET /metrics/live`.
2. Stream envia snapshot inicial e atualizacoes periodicas.
3. Frontend exibe painel de metricas atualizando em tempo real.
4. Fluxo de metricas continua funcional junto com `/events`.
5. Existem testes cobrindo endpoint de stream de metricas.

## Tasks / Subtasks

- [x] Adicionar stream SSE de metricas no demo server
- [x] Publicar atualizacoes de metricas no loop de observacao
- [x] Integrar painel de metricas no `index.html`
- [x] Testar `/metrics/live` no demo server
- [x] Atualizar documentacao

## Definition of Done

- [x] `npm run lint` sem erros
- [x] `npm run typecheck` sem erros
- [x] `npm test` sem falhas
- [x] Checklist e File List atualizados

## File List

- [x] `src/web/demo-server.ts`
- [x] `src/web/public/index.html`
- [x] `tests/demo-server.test.ts`
- [x] `README.md`
