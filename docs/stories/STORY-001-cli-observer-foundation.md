# STORY-001 - CLI Observer Foundation

## Status

Draft

## Story

Como operador de multiplos agentes,  
quero observar em CLI o estado atual de cada agente/processo em tempo real,  
para acompanhar execucao e bloqueios sem depender de interface grafica.

## Acceptance Criteria

1. Dado um arquivo de log com eventos validos, o sistema le incrementalmente sem interromper a execucao.
2. Eventos de pelo menos uma origem (`codex`) sao convertidos para modelo canonico.
3. Estados `typing`, `reading`, `waiting`, `idle`, `error` sao suportados no `StateStore`.
4. Mudancas de estado sao exibidas em renderer textual CLI.
5. Erros de parse sao tratados sem derrubar o processo.

## Tasks / Subtasks

- [x] Implementar contratos base (`CanonicalEvent`, `PresenceState`, `AgentStateTransition`)
- [x] Implementar `StateStore` em memoria
- [x] Implementar adapter inicial `codex`
- [x] Implementar renderer CLI basico
- [x] Criar testes unitarios para normalizacao e transicoes

## Definition of Done

- [ ] `npm run lint` sem erros
- [ ] `npm run typecheck` sem erros
- [ ] `npm test` sem falhas
- [ ] Checklist e File List atualizados

## File List

- [x] `src/core/contracts.ts`
- [x] `src/core/state-store.ts`
- [x] `src/adapters/codex-adapter.ts`
- [x] `src/renderers/cli/cli-renderer.ts`
- [x] `tests/state-store.test.ts`
- [x] `tests/codex-adapter.test.ts`
- [x] `src/index.ts`
- [x] `package.json`
- [x] `tsconfig.json`
- [x] `eslint.config.js`

## Notes

- Artigo I: funcionalidade principal deve rodar via CLI.
- Artigo III: qualquer implementacao deve referenciar esta story.
