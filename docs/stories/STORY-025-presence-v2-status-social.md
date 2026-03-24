# STORY-025 - Presence V2 (Status Social + Técnico)

## Status

Draft

## Story

Como operador de colaboração remota,  
quero ver status técnico e social dos agentes,  
para identificar disponibilidade de interação sem interromper foco.

## Acceptance Criteria

1. Cada agente possui status técnico (`typing`, `reading`, etc.) e social (`available`, `focus`, `busy`, `dnd`).
2. Painel exibe ambos os status com legenda clara.
3. Mapa mostra indicador visual distinto para cada status social.
4. Status social é atualizado por evento e por regras de zona.
5. Testes garantem mapeamento e render.

## File List

- [ ] `src/core/contracts.ts`
- [ ] `src/core/presence-policy.ts`
- [ ] `src/web/public/index.html`
- [ ] `tests/presence-policy.test.ts`
