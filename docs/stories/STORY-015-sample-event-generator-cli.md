# STORY-015 - Sample Event Generator CLI

## Status

Done

## Story

Como operador testando rapidamente o observer,  
quero gerar logs de exemplo via CLI,  
para validar pipeline completo sem criar eventos manualmente.

## Acceptance Criteria

1. Existe comando para gerar eventos de exemplo em JSONL.
2. Comando suporta `source` (`codex|claude|cursor|auto-mixed`).
3. Permite definir `count` e caminho de saida.
4. Gera eventos com formato compativel por source.
5. Existem testes para geracao de linhas.

## Tasks / Subtasks

- [x] Criar gerador de eventos sample
- [x] Criar comando CLI `generate:sample`
- [x] Adicionar modo `auto-mixed`
- [x] Adicionar testes do gerador
- [x] Atualizar README

## Definition of Done

- [x] `npm run lint` sem erros
- [x] `npm run typecheck` sem erros
- [x] `npm test` sem falhas
- [x] Checklist e File List atualizados

## File List

- [x] `src/cli/generate-sample-events.ts`
- [x] `tests/generate-sample-events.test.ts`
- [x] `package.json`
- [x] `README.md`
