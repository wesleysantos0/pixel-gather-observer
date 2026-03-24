# STORY-019 - Gemini Adapter Support

## Status

Done

## Story

Como operador usando Gemini CLI,  
quero suporte nativo no observer,  
para processar logs da Gemini sem depender apenas de heuristica generica.

## Acceptance Criteria

1. Existe adapter dedicado `gemini`.
2. `source-parser` aceita `gemini` explicitamente.
3. `auto` detecta payloads de Gemini.
4. Runner CLI/web aceitam `--source gemini`.
5. Existem testes unitarios e de integracao.

## Tasks / Subtasks

- [x] Criar `gemini-adapter`
- [x] Integrar no `source-parser`
- [x] Atualizar usage strings de CLI/web
- [x] Testar adapter e detecao auto
- [x] Testar ingestao em demo server

## Definition of Done

- [x] `npm run lint` sem erros
- [x] `npm run typecheck` sem erros
- [x] `npm test` sem falhas

## File List

- [x] `src/adapters/gemini-adapter.ts`
- [x] `src/adapters/source-parser.ts`
- [x] `src/cli/observe.ts`
- [x] `src/web/run-demo-server.ts`
- [x] `tests/gemini-adapter.test.ts`
- [x] `tests/source-parser.test.ts`
- [x] `tests/demo-server.test.ts`
