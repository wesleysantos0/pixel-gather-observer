# STORY-002 - Log Ingestion and Live CLI

## Status

Done

## Story

Como operador de multiplos agentes,  
quero que o observer acompanhe incrementalmente um arquivo de log e atualize a visao CLI em tempo real,  
para detectar atividade e bloqueios sem precisar reiniciar o processo.

## Acceptance Criteria

1. Dado um arquivo de log existente, o observer consome apenas novas linhas apos iniciar.
2. Quando novas linhas sao adicionadas, cada linha e processada sem reprocessar historico antigo.
3. Falhas de parse de uma linha sao registradas e nao encerram o observer.
4. Mudancas de estado sao publicadas em barramento e renderizadas em formato CLI.
5. Existe um entrypoint CLI para observar arquivo `codex` por caminho.

## Tasks / Subtasks

- [x] Criar `FileLogObserver` com cursor incremental
- [x] Criar `StateBus` para publicar transicoes de estado
- [x] Criar entrypoint CLI de observacao (`observe-codex`)
- [x] Testar leitura incremental e tolerancia a erro
- [x] Testar publicacao no barramento

## Definition of Done

- [x] `npm run lint` sem erros
- [x] `npm run typecheck` sem erros
- [x] `npm test` sem falhas
- [x] Checklist e File List atualizados

## File List

- [x] `src/core/file-log-observer.ts`
- [x] `src/core/state-bus.ts`
- [x] `src/cli/observe-codex.ts`
- [x] `tests/file-log-observer.test.ts`
- [x] `tests/state-bus.test.ts`
- [x] `src/index.ts`
- [x] `package.json`

## Notes

- Artigo I: CLI e o canal principal de operacao.
- Artigo III: implementacao vinculada a story.
