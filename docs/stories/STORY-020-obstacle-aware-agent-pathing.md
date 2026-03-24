# STORY-020 - Obstacle-Aware Agent Pathing

## Status

Done

## Story

Como operador visualizando agentes em um escritorio virtual 2D,  
quero que agentes desviem de obstaculos durante a movimentacao,  
para representar um ambiente mais realista e legivel.

## Acceptance Criteria

1. Motor de movimento suporta obstaculos retangulares.
2. Quando caminho direto cruza obstaculo, rota com waypoints de desvio e gerada.
3. Agentes seguem waypoints progressivamente ate destino final.
4. Mantem compatibilidade com mapeamento de estado e velocidades.
5. Existem testes para desvio de rota e movimento.

## Tasks / Subtasks

- [x] Adicionar estrutura de obstaculos e tipos de ponto
- [x] Implementar planejamento de rota com detours
- [x] Integrar waypoints no step de movimento
- [x] Manter API de sync do scene engine
- [x] Cobrir com testes unitarios

## Definition of Done

- [x] `npm run lint` sem erros
- [x] `npm run typecheck` sem erros
- [x] `npm test` sem falhas

## File List

- [x] `src/renderers/canvas/agent-motion.ts`
- [x] `tests/agent-motion.test.ts`
- [x] `src/index.ts`
