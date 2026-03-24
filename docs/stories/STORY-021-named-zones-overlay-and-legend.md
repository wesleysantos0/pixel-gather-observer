# STORY-021 - Named Zones Overlay and Dynamic Legend

## Status

Done

## Story

Como operador de observabilidade visual,  
quero ver zonas nomeadas no mapa e uma legenda dinâmica de ocupação,  
para entender rapidamente onde os agentes estão atuando por tipo de atividade.

## Acceptance Criteria

1. Mapa possui zonas nomeadas renderizadas no canvas.
2. Estados de agentes mapeiam para zonas semânticas.
3. Painel mostra ocupação por zona em tempo real.
4. Overlay não quebra animações e pathing existentes.
5. Existem testes para mapeamento de zona.

## Tasks / Subtasks

- [x] Definir zonas nomeadas no engine de movimento
- [x] Expor mapeamento estado -> zona
- [x] Desenhar overlay de zonas no frontend
- [x] Adicionar legenda dinâmica no painel
- [x] Validar com testes e gates

## Definition of Done

- [x] `npm run lint` sem erros
- [x] `npm run typecheck` sem erros
- [x] `npm test` sem falhas

## File List

- [x] `src/renderers/canvas/agent-motion.ts`
- [x] `src/web/public/index.html`
- [x] `tests/agent-motion.test.ts`
- [x] `README.md`
