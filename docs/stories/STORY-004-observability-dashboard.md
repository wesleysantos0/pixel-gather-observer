# STORY-004 - Observability Dashboard (Canvas + Side Panel)

## Status

Done

## Story

Como operador acompanhando multiplos agentes,  
quero uma tela de observabilidade com canvas e painel lateral de estados,  
para monitorar atividade em tempo real com visao visual e textual no mesmo fluxo.

## Acceptance Criteria

1. O dashboard usa o mesmo `StateBus` e `StateStore`.
2. O canvas e atualizado a cada transicao recebida.
3. O painel lateral lista ator, estado, motivo e horario da ultima atualizacao.
4. O fluxo de ingestao de linha `codex` atualiza ambos os renderers em tempo real.
5. Existem testes cobrindo atualizacao coordenada de canvas + painel.

## Tasks / Subtasks

- [x] Criar renderer textual web para painel lateral
- [x] Criar bootstrap do dashboard com bus/store compartilhados
- [x] Integrar parse de linha `codex` no dashboard
- [x] Adicionar testes de integracao do dashboard
- [x] Exportar modulos no index

## Definition of Done

- [x] `npm run lint` sem erros
- [x] `npm run typecheck` sem erros
- [x] `npm test` sem falhas
- [x] Checklist e File List atualizados

## File List

- [x] `src/renderers/web/state-panel-renderer.ts`
- [x] `src/web/observer-dashboard.ts`
- [x] `tests/state-panel-renderer.test.ts`
- [x] `tests/observer-dashboard.test.ts`
- [x] `src/index.ts`

## Notes

- CLI segue como canal principal (Art. I).
- Dashboard atua como observabilidade secundaria conectada ao mesmo core.
