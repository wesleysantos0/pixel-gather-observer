# STORY-010 - Persistent History and Rotation

## Status

Done

## Story

Como operador que reinicia o servidor de observabilidade,  
quero manter historico recente em disco com rotacao,  
para preservar replay entre sessoes sem crescer arquivo indefinidamente.

## Acceptance Criteria

1. Historico pode ser persistido em arquivo JSONL.
2. Historico persistido e carregado no startup.
3. Arquivo rotaciona ao atingir limite de bytes.
4. Endpoint `/history` reflete dados persistidos apos restart.
5. Existem testes para persistencia e restart.

## Tasks / Subtasks

- [x] Criar modulo de persistencia de historico
- [x] Integrar persistencia ao demo server
- [x] Expor configuracao de arquivo e limite no runner web
- [x] Testar persistencia e rotacao
- [x] Testar carregamento apos restart

## Definition of Done

- [x] `npm run lint` sem erros
- [x] `npm run typecheck` sem erros
- [x] `npm test` sem falhas
- [x] Checklist e File List atualizados

## File List

- [x] `src/core/transition-history-persistence.ts`
- [x] `src/web/demo-server.ts`
- [x] `src/web/run-demo-server.ts`
- [x] `tests/transition-history-persistence.test.ts`
- [x] `tests/demo-server.test.ts`
- [x] `README.md`
