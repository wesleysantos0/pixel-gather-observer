# STORY-022 - Agent Collision Avoidance

## Status

Done

## Story

Como operador observando muitos agentes simultaneamente,  
quero evitar sobreposição visual entre avatares,  
para manter a cena legível durante picos de atividade.

## Acceptance Criteria

1. Movimento aplica separação local entre agentes próximos.
2. Distância mínima evita sprites sobrepostos.
3. Separação preserva suavidade do movimento.
4. Compatível com pathing e zonas existentes.
5. Existem testes para separação.

## Definition of Done

- [x] `npm run lint` sem erros
- [x] `npm run typecheck` sem erros
- [x] `npm test` sem falhas

## File List

- [x] `src/renderers/canvas/agent-motion.ts`
- [x] `tests/agent-motion.test.ts`
