# Pixel-Gather Observer

Extensao CLI-first para observar execucao de agentes/processos em terminais e projetar estados em um ambiente visual estilo pixel-art colaborativo.

## Status

- Orquestracao inicial concluida (`@pm -> @architect -> @sm/@po -> @dev`)
- Artefatos base criados em `docs/`
- Story inicial pronta para desenvolvimento em `docs/stories/`

## Estrutura

- `docs/prd.md`: escopo de produto e roadmap inicial
- `docs/architecture.md`: arquitetura tecnica agnostica por adaptadores
- `docs/stories/`: backlog orientado a stories
- `src/`: codigo-fonte
- `tests/`: testes automatizados

## Comandos

```bash
npm run lint
npm run typecheck
npm test
npm run smoke
npm run generate:sample -- --source auto-mixed --count 30 --out ./sample-events.jsonl
npm run observe -- --file ./sample-events.jsonl --source auto --interval-ms 500
npm run observe:codex -- --file ./sample-events.jsonl --interval-ms 500
npm run observe:web -- --file ./sample-events.jsonl --source auto --history-file ./.pgo-history.jsonl --history-max-bytes 1000000 --auth-token secret --host 127.0.0.1 --cors-origin * --port 4173 --poll-ms 500
```

## Proxima Execucao Recomendada

1. Implementar STORY-001 em `docs/stories/STORY-001-cli-observer-foundation.md`
2. Validar gates de qualidade
3. Abrir STORY-002 para adapter `codex`

## Integracao Canvas 2D

O renderer visual usa o mesmo `StateBus`/`StateStore` do observer CLI.
Agora inclui sprites pixelados, movimentacao 2D por estado com interpolacao suave e desvio de obstaculos.
Tambem inclui zonas nomeadas com overlay visual e legenda dinamica de ocupacao.

```ts
import { PixelCanvasRenderer, StateBus, StateStore } from 'pixel-gather-observer';

const canvas = document.querySelector('canvas');
const ctx = canvas?.getContext('2d');
if (!ctx) throw new Error('canvas context not available');

const bus = new StateBus();
const store = new StateStore();
const renderer = new PixelCanvasRenderer(ctx, { width: 960, height: 540, tileSize: 32 });
renderer.connect(bus, store);
```

## Demo Browser (SSE)

1. Inicie o servidor de demo:

```bash
npm run observe:web -- --file ./sample-events.jsonl --source auto --history-file ./.pgo-history.jsonl --history-max-bytes 1000000 --auth-token secret --host 127.0.0.1 --cors-origin * --port 4173 --poll-ms 500
```

2. Abra `http://localhost:4173`.
2.1. Se `--auth-token` estiver ativo, abra `http://localhost:4173?token=secret`.
3. Adicione linhas JSONL no arquivo monitorado para ver atualizacoes em tempo real.

### Gerador de Eventos

- `npm run generate:sample -- --source auto-mixed --count 30 --out ./sample-events.jsonl`
- Sources: `codex`, `claude`, `cursor`, `gemini`, `auto-mixed`.

### Sources Suportadas

- `codex`: `{"actorId":"dex","kind":"tool_call","timestamp":"2026-03-24T17:00:00.000Z","payload":{}}`
- `claude`: `{"assistant":"morgan","event":"file_read","time":"2026-03-24T17:00:00.000Z","payload":{}}`
- `cursor`: `{"worker":"aria","type":"waiting_approval","ts":"2026-03-24T17:00:00.000Z","payload":{}}`
- `gemini`: `{"model":"gemini-cli","event":"tool_call","time":"2026-03-24T17:00:00.000Z","payload":{}}`

`--source auto` detecta a origem por linha usando heuristicas de campos.

### Endpoint de Historico

- `GET /history` retorna as transicoes recentes mantidas em memoria para replay inicial do dashboard.
- Opcionalmente persiste em disco via `--history-file` com rotacao por `--history-max-bytes`.
- `GET /session/export` exporta snapshot completo da sessao (`state`, `history`, `metrics`).

### Endpoint de Metricas

- `GET /metrics` retorna `eventsTotal`, `parseErrorsTotal`, `processingErrorsTotal`, `avgProcessingMs`, `eventsPerMinute` e `uptimeMs`.
- `GET /metrics/live` entrega snapshots de metricas em SSE para painel em tempo real.

### Auth Opcional

- Quando `--auth-token` e configurado, os endpoints `/state`, `/history`, `/metrics`, `/metrics/live` e `/events` exigem token.
- Formas aceitas: header `x-pgo-token`, `Authorization: Bearer <token>` ou query `?token=<token>`.

### Rede

- `--host` define interface de bind do servidor (padrao `127.0.0.1`).
- `--cors-origin` define `Access-Control-Allow-Origin` para consumo remoto.
