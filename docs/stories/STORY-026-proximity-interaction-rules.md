# STORY-026 - Proximity Interaction Rules

## Status

Draft

## Story

Como usuário do escritório virtual,  
quero regras de proximidade entre agentes,  
para diferenciar interação espontânea de contexto privado.

## Acceptance Criteria

1. Distância entre agentes gera estado de proximidade (`near`, `grouped`, `isolated`).
2. Zonas privadas bloqueiam interação externa por proximidade.
3. Painel mostra quais agentes estão em contexto de conversa.
4. Telemetria contabiliza interações por proximidade.
5. Testes de cálculo espacial e regras de bloqueio passam.

## File List

- [ ] `src/renderers/canvas/proximity.ts`
- [ ] `src/core/zone-policy.ts`
- [ ] `src/web/public/index.html`
- [ ] `tests/proximity.test.ts`
