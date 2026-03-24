# STORY-008 - Unified CLI Observer and Robust Tailing

## Status

Done

## Story

Como operador no terminal,  
quero um comando CLI unico com suporte a `--source auto` e leitura de log robusta,  
para acompanhar qualquer origem sem falhas por arquivo ausente ou linha parcial.

## Acceptance Criteria

1. Existe comando CLI generico `observe` com `--source auto|codex|claude|cursor`.
2. `FileLogObserver` pode criar arquivo ausente quando configurado.
3. Linhas parciais entre polls nao sao processadas ate completar quebra de linha.
4. Comando legado `observe:codex` continua funcional.
5. Existem testes cobrindo criacao de arquivo e buffer parcial.

## Tasks / Subtasks

- [x] Criar CLI generico `src/cli/observe.ts`
- [x] Melhorar `FileLogObserver` com `createIfMissing` e buffer parcial
- [x] Manter `observe:codex` como compatibilidade
- [x] Adicionar testes das novas regras de tailing
- [x] Atualizar scripts e README

## Definition of Done

- [x] `npm run lint` sem erros
- [x] `npm run typecheck` sem erros
- [x] `npm test` sem falhas
- [x] Checklist e File List atualizados

## File List

- [x] `src/core/file-log-observer.ts`
- [x] `src/cli/observe.ts`
- [x] `src/cli/observe-codex.ts`
- [x] `tests/file-log-observer.test.ts`
- [x] `package.json`
- [x] `README.md`
