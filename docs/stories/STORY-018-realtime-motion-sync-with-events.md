# STORY-018 - Realtime Motion Sync with Events

## Status

Done

## Story

Como operador usando dashboard ao vivo,  
quero que eventos em tempo real atualizem imediatamente o movimento dos agentes 2D,  
para ver transicoes de estado refletidas no espaco visual sem atraso perceptivel.

## Acceptance Criteria

1. Dashboard web roda loop de animação contínuo (`requestAnimationFrame`).
2. Eventos SSE atualizam estado/target dos agentes da cena.
3. Render do canvas ocorre continuamente com movimento suave.
4. Painéis de estado/histórico/métricas continuam funcionando.
5. Fluxo completo mantém compatibilidade com token/cors/history/metrics.

## Tasks / Subtasks

- [x] Integrar engine de cena no frontend web
- [x] Adicionar loop contínuo de animação
- [x] Sincronizar targets com eventos `transition`
- [x] Preservar painéis paralelos no dashboard
- [x] Validar regressão com suíte existente

## Definition of Done

- [x] `npm run lint` sem erros
- [x] `npm run typecheck` sem erros
- [x] `npm test` sem falhas

## File List

- [x] `src/web/public/index.html`
- [x] `src/renderers/canvas/agent-motion.ts`
- [x] `src/renderers/canvas/pixel-canvas-renderer.ts`
- [x] `tests/demo-server.test.ts`
