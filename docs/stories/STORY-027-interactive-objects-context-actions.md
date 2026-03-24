# STORY-027 - Interactive Objects and Context Actions

## Status

Draft

## Story

Como operador navegando no mapa,  
quero clicar em objetos interativos para abrir ações contextuais,  
para acessar informação e comandos rapidamente sem sair da cena.

## Acceptance Criteria

1. Objetos do mapa têm área clicável e identificador.
2. Clique abre painel de ação contextual.
3. Ações podem disparar links, detalhes de agente ou filtros de visão.
4. Interações são registradas em histórico leve de UX.
5. Testes cobrem hit-testing e callbacks de ação.

## File List

- [ ] `src/web/public/index.html`
- [ ] `src/renderers/canvas/interactive-objects.ts`
- [ ] `tests/interactive-objects.test.ts`
