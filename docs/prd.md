# PRD - Pixel-Gather Observer

## 1. Objetivo

Transformar logs/transcricoes de execucao de terminais em uma camada de observabilidade visual em tempo real, sem interferir na execucao dos agentes.

## 2. Problema

Equipes operando com multiplos agentes/CLIs nao possuem uma visao compartilhada clara de:

- Quem esta executando o que
- Qual estado atual de cada processo
- Onde ha bloqueios (permissao, erro, espera)

## 3. Escopo Inicial (MVP)

### In Scope

- Leitura passiva de eventos a partir de logs (JSONL e texto estruturado)
- Normalizacao de eventos em um modelo comum
- Mapeamento de estado para animacao (typing, reading, waiting, idle, error)
- Renderizacao CLI-first de estado (saida textual observavel)
- Camada visual basica em Canvas 2D

### Out of Scope (MVP)

- Controle remoto de agentes
- Edicao colaborativa de codigo
- Integracoes proprietarias sem adapter

## 4. Personas

- Operador de squads com multiplos agentes
- Tech lead acompanhando progresso em tempo real
- Desenvolvedor remoto que precisa de contexto de atividade

## 5. Requisitos Funcionais

- `FR-001`: Ingerir eventos de arquivo de log local sem modificar origem.
- `FR-002`: Converter eventos em estados canonicos de presenca.
- `FR-003`: Expor stream de estado para renderizadores (CLI/UI).
- `FR-004`: Permitir adapters pluggaveis por origem (codex, claude, cursor, etc.).
- `FR-005`: Exibir mapa de agentes/processos ativos e ultimo estado conhecido.

## 6. Requisitos Nao Funcionais

- `NFR-001`: Latencia de refletir evento em estado < 500ms (alvo local).
- `NFR-002`: Falhas de parse nao podem interromper o observer.
- `NFR-003`: Arquitetura agnostica de agente/origem.
- `NFR-004`: Execucao totalmente possivel via CLI (Constitution Art. I).

## 7. Constraints

- `CON-001`: Sem acoplamento forte a um fornecedor unico de agente.
- `CON-002`: Sem dependencia de UI para funcionamento principal.
- `CON-003`: Story-driven development obrigatorio.

## 8. Roadmap Inicial

1. `M1`: Core observer e modelo de eventos
2. `M2`: Adapter `codex` e renderer CLI
3. `M3`: Renderer visual Canvas 2D
4. `M4`: Adapter pack inicial (`claude`, `cursor`)

## 9. Metricas de Sucesso

- Tempo medio para identificar bloqueio de agente reduzido
- Cobertura de eventos normalizados > 90% nos logs alvo do MVP
- Pelo menos 2 adapters funcionando ponta-a-ponta
