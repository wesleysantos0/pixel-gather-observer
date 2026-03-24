# Arquitetura - Pixel-Gather Observer

## 1. Principios

- CLI First: toda logica principal executa sem UI.
- Observacao Passiva: somente leitura de logs/transcricoes.
- Adapter-Driven: cada origem implementa contrato comum.
- Fault Tolerance: erros de parse isolados por evento/origem.

## 2. Visao de Componentes

1. `FileTailer`
- Observa alteracoes em arquivos de log/transcricao.

2. `AdapterRegistry`
- Resolve adapter por tipo de origem.

3. `Adapters/*`
- Parseiam formato nativo para `CanonicalEvent`.

4. `EventNormalizer`
- Converte evento bruto em `AgentStateTransition`.

5. `StateStore`
- Mantem estado atual por agente/processo.

6. `StateBus`
- Publica mudancas para consumidores (CLI renderer / visual renderer).

7. `Renderers`
- `CliRenderer`: tabela/status textual em terminal.
- `CanvasRenderer`: camada visual pixel-art.

## 3. Contratos Principais

```ts
export type PresenceState = 'typing' | 'reading' | 'waiting' | 'idle' | 'error';

export interface CanonicalEvent {
  source: string;
  actorId: string;
  timestamp: string;
  kind: string;
  payload: Record<string, unknown>;
}

export interface AgentStateTransition {
  actorId: string;
  nextState: PresenceState;
  reason: string;
  at: string;
}
```

## 4. Fluxo de Dados

1. `FileTailer` detecta nova linha no log.
2. `AdapterRegistry` seleciona adapter.
3. Adapter gera `CanonicalEvent`.
4. `EventNormalizer` aplica regras de mapeamento.
5. `StateStore` atualiza estado do ator.
6. `StateBus` emite transicao para renderers.

## 5. Erros e Resiliencia

- Parse invalido: logar erro com contexto e continuar stream.
- Adapter ausente: evento encaminhado para fila de "unhandled".
- Burst de eventos: throttle configuravel no renderer visual.

## 6. Estrutura de Pastas

- `src/core/`: contracts, normalizer, store, bus
- `src/adapters/`: implementacoes por origem
- `src/renderers/cli/`: renderizacao textual
- `src/renderers/canvas/`: renderizacao visual
- `tests/`: testes unitarios e de integracao de adapters
