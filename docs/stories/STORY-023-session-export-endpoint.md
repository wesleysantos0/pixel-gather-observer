# STORY-023 - Session Export Endpoint

## Status

Done

## Story

Como operador e auditor técnico,  
quero exportar o estado completo da sessão em um único endpoint,  
para análise offline e troubleshooting.

## Acceptance Criteria

1. Endpoint `GET /session/export` disponível.
2. Inclui `state`, `history`, `metrics`, `source`, `startedAt`, `exportedAt`.
3. Respeita política de auth quando token está ativo.
4. Compatível com persistência/histórico já existente.
5. Teste de integração validando payload.

## Definition of Done

- [x] `npm run lint` sem erros
- [x] `npm run typecheck` sem erros
- [x] `npm test` sem falhas

## File List

- [x] `src/web/demo-server.ts`
- [x] `tests/demo-server.test.ts`
