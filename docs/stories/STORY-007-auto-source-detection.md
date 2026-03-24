# STORY-007 - Auto Source Detection

## Status

Done

## Story

Como operador que recebe logs mistos,  
quero que o observer detecte automaticamente a origem de cada linha,  
para evitar configurar manualmente `--source` quando os formatos variam.

## Acceptance Criteria

1. O parser aceita `source=auto`.
2. Em `auto`, cada linha e classificada como `codex`, `claude` ou `cursor`.
3. Linhas desconhecidas nao derrubam o observer.
4. O demo server aceita `--source auto`.
5. Existem testes de deteccao automatica e integracao no demo server.

## Tasks / Subtasks

- [x] Adicionar tipo `auto` no source parser
- [x] Criar heuristica de deteccao por payload
- [x] Ajustar runner web para aceitar `auto`
- [x] Cobrir com testes unitarios e de integracao
- [x] Atualizar documentacao de uso

## Definition of Done

- [x] `npm run lint` sem erros
- [x] `npm run typecheck` sem erros
- [x] `npm test` sem falhas
- [x] Checklist e File List atualizados

## File List

- [x] `src/adapters/source-parser.ts`
- [x] `src/web/run-demo-server.ts`
- [x] `tests/source-parser.test.ts`
- [x] `tests/demo-server.test.ts`
- [x] `README.md`
