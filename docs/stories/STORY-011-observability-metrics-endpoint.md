# STORY-011 - Observability Metrics Endpoint

## Status

Done

## Story

Como operador do observer,  
quero um endpoint de metricas operacionais,  
para monitorar taxa de eventos, erros de parse e latencia media de processamento.

## Acceptance Criteria

1. Existe coletor de metricas no core.
2. O demo server expõe `GET /metrics`.
3. Metricas incluem eventos totais, erros de parse, erros de processamento, latencia media e uptime.
4. Eventos invalidos incrementam contador de parse error sem derrubar o fluxo.
5. Existem testes unitarios e de integracao.

## Tasks / Subtasks

- [x] Criar `ObserverMetrics`
- [x] Integrar metricas ao loop do demo server
- [x] Expor endpoint `/metrics`
- [x] Testar contador de parse errors no endpoint
- [x] Atualizar documentacao

## Definition of Done

- [x] `npm run lint` sem erros
- [x] `npm run typecheck` sem erros
- [x] `npm test` sem falhas
- [x] Checklist e File List atualizados

## File List

- [x] `src/core/observer-metrics.ts`
- [x] `src/web/demo-server.ts`
- [x] `tests/observer-metrics.test.ts`
- [x] `tests/demo-server.test.ts`
- [x] `src/index.ts`
- [x] `README.md`
