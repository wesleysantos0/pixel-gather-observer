# STORY-024 - Smoke Test Command

## Status

Done

## Story

Como mantenedor do projeto,  
quero um comando de smoke test automatizado,  
para validar rapidamente o fluxo fim-a-fim após mudanças.

## Acceptance Criteria

1. Existe comando `npm run smoke`.
2. Comando sobe runtime temporário e testa endpoints críticos.
3. Falha com erro claro se algum check essencial quebrar.
4. Limpa recursos temporários após execução.
5. Existem testes automatizados para o smoke runner.

## Definition of Done

- [x] `npm run lint` sem erros
- [x] `npm run typecheck` sem erros
- [x] `npm test` sem falhas

## File List

- [x] `src/cli/smoke-test.ts`
- [x] `tests/smoke-test.test.ts`
- [x] `package.json`
