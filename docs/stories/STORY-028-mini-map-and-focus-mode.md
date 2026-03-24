# STORY-028 - Mini-Map and Focus Mode

## Status

Draft

## Story

Como operador com muitos agentes no mapa,  
quero mini-mapa e modo foco por agente/zona,  
para navegar e depurar sessões complexas mais rápido.

## Acceptance Criteria

1. Mini-mapa mostra distribuição geral de agentes por zona.
2. Modo foco destaca um agente e reduz ruído visual.
3. Filtro por zona e estado disponível no painel.
4. Atalho para limpar foco e voltar à visão completa.
5. Testes cobrem filtros e consistência de render.

## File List

- [ ] `src/web/public/index.html`
- [ ] `src/renderers/canvas/minimap.ts`
- [ ] `tests/minimap.test.ts`
