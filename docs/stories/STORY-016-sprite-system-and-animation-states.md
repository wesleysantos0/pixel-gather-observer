# STORY-016 - Sprite System and Animation States

## Status

Done

## Story

Como operador visualizando agentes no ambiente 2D,  
quero sprites pixelados por estado com animação basica,  
para distinguir comportamento de cada agente de forma clara.

## Acceptance Criteria

1. Renderer canvas desenha sprite pixelado por agente.
2. Cor base do sprite varia por estado (`typing`, `reading`, `waiting`, `idle`, `error`).
3. Sprite possui ciclo de animação (fase) para sensação de vida.
4. Labels de ator/estado continuam visiveis.
5. Existem testes cobrindo render com sprite.

## Tasks / Subtasks

- [x] Implementar base de sprite no renderer canvas
- [x] Manter mapeamento visual de cores por estado
- [x] Adicionar fase de animação por agente
- [x] Preservar labels de contexto
- [x] Validar com testes existentes e novos

## Definition of Done

- [x] `npm run lint` sem erros
- [x] `npm run typecheck` sem erros
- [x] `npm test` sem falhas

## File List

- [x] `src/renderers/canvas/pixel-canvas-renderer.ts`
- [x] `src/renderers/canvas/agent-motion.ts`
- [x] `tests/pixel-canvas-renderer.test.ts`
- [x] `tests/agent-motion.test.ts`
