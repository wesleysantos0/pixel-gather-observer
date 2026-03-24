# STORY-006 - Multi-Adapter Sources (Codex, Claude, Cursor)

## Status

Done

## Story

Como operador de squads com diferentes agentes,  
quero escolher a origem do log (`codex`, `claude` ou `cursor`) sem alterar o servidor,  
para usar o mesmo pipeline de observabilidade para qualquer stack suportada.

## Acceptance Criteria

1. Existem adapters dedicados para `claude` e `cursor`.
2. O parser por source roteia linha para adapter correto.
3. O demo server aceita `source` configuravel.
4. O runner web aceita `--source codex|claude|cursor`.
5. Existem testes para novos adapters e para demo server com source alternativo.

## Tasks / Subtasks

- [x] Criar adapters `claude` e `cursor`
- [x] Criar roteador `source-parser`
- [x] Refatorar demo server para parser por source
- [x] Adicionar `--source` no run-demo-server
- [x] Cobrir fluxo com testes automatizados

## Definition of Done

- [x] `npm run lint` sem erros
- [x] `npm run typecheck` sem erros
- [x] `npm test` sem falhas
- [x] Checklist e File List atualizados

## File List

- [x] `src/adapters/claude-adapter.ts`
- [x] `src/adapters/cursor-adapter.ts`
- [x] `src/adapters/source-parser.ts`
- [x] `src/adapters/shared.ts`
- [x] `src/web/demo-server.ts`
- [x] `src/web/run-demo-server.ts`
- [x] `tests/claude-adapter.test.ts`
- [x] `tests/cursor-adapter.test.ts`
- [x] `tests/source-parser.test.ts`
- [x] `tests/demo-server.test.ts`

