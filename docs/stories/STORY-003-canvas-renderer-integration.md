# STORY-003 - Canvas Renderer Integration

## Status

Done

## Story

Como operador que quer visualizacao pixel-art,  
quero um renderer Canvas 2D conectado ao mesmo barramento de estado do observer,  
para ter representacao visual dos agentes sem alterar a logica de ingestao.

## Acceptance Criteria

1. O renderer Canvas recebe snapshots de estado e desenha avatares com cores por estado.
2. O renderer pode ser conectado diretamente ao `StateBus`.
3. A cada transicao publicada, o renderer reflete o novo estado.
4. O renderer nao substitui nem quebra o fluxo CLI existente.
5. Existem testes cobrindo renderizacao basica e integracao com bus.

## Tasks / Subtasks

- [x] Criar renderer Canvas 2D em `src/renderers/canvas`
- [x] Integrar com `StateBus` e `StateStore`
- [x] Definir mapeamento visual de estados para cores
- [x] Adicionar testes de desenho e ciclo de atualizacao
- [x] Exportar modulo no index publico

## Definition of Done

- [x] `npm run lint` sem erros
- [x] `npm run typecheck` sem erros
- [x] `npm test` sem falhas
- [x] Checklist e File List atualizados

## File List

- [x] `src/renderers/canvas/pixel-canvas-renderer.ts`
- [x] `tests/pixel-canvas-renderer.test.ts`
- [x] `src/index.ts`
- [x] `README.md`

## Notes

- Artigo I: CLI continua canal principal.
- Renderer visual e camada secundaria de observabilidade.
