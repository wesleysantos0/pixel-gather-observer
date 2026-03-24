# STORY-017 - Agent 2D Movement Engine

## Status

Done

## Story

Como operador acompanhando colaboracao em tempo real,  
quero que agentes se movimentem no mapa 2D conforme estado atual,  
para perceber fluxo de trabalho e mudancas de contexto.

## Acceptance Criteria

1. Cada estado mapeia para uma zona alvo no canvas.
2. Agentes movem interpolando posicao atual ate alvo.
3. Velocidade de movimento varia por estado.
4. Posicoes sao deterministicas por ator.
5. Existem testes para alvo deterministico e step de movimento.

## Tasks / Subtasks

- [x] Criar modulo de movimento 2D (`agent-motion`)
- [x] Mapear estado -> zona alvo
- [x] Implementar interpolacao por delta time
- [x] Integrar step no renderer canvas
- [x] Cobrir regras com teste unitario

## Definition of Done

- [x] `npm run lint` sem erros
- [x] `npm run typecheck` sem erros
- [x] `npm test` sem falhas

## File List

- [x] `src/renderers/canvas/agent-motion.ts`
- [x] `src/renderers/canvas/pixel-canvas-renderer.ts`
- [x] `tests/agent-motion.test.ts`
- [x] `src/index.ts`
