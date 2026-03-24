# PRD - Gather-Grade Collaborative Experience

## 1. Objetivo de Produto

Transformar o Pixel-Gather Observer em um ambiente de colaboração remota "always-on" com qualidade de presença e usabilidade inspirada no Gather, preservando a arquitetura CLI-first já existente.

## 2. Problema

Mesmo com observabilidade técnica em tempo real, equipes distribuídas ainda sofrem com:

- baixa percepção social de atividade;
- dificuldade para conversas espontâneas;
- ausência de noção espacial de contexto de trabalho;
- pouca distinção entre momentos focados e colaborativos.

## 3. Escopo (Próximo Ciclo)

### In Scope

1. Presence model avançado:
- status enriquecido (`available`, `focus`, `busy`, `dnd`) com semântica de interação.

2. Zonas inteligentes:
- comportamento por zona (work, social, private, queue, incident).

3. Interações leves:
- toque em objeto/zona para abrir contexto (painel, detalhe, ação).

4. Regras de privacidade:
- diferenciação operacional entre contexto aberto e privado.

5. UX de mapa:
- maior legibilidade (camadas, legenda, foco, mini-mapa opcional).

### Out of Scope (neste ciclo)

- chamada real de áudio/vídeo embutida;
- edição colaborativa de código no browser;
- autenticação enterprise (SSO/OAuth).

## 4. Requisitos Funcionais

- `FR-GQ-001`: Exibir presença de agentes com status social e status técnico.
- `FR-GQ-002`: Aplicar regras de interação por zona (aberta, privada, social).
- `FR-GQ-003`: Renderizar feedback de proximidade entre agentes.
- `FR-GQ-004`: Expor ações contextuais por objeto interativo.
- `FR-GQ-005`: Exportar sessão completa para auditoria/replay.

## 5. Requisitos Não Funcionais

- `NFR-GQ-001`: Atualização visual < 500ms após evento.
- `NFR-GQ-002`: 60 FPS alvo em mapa com até 50 agentes.
- `NFR-GQ-003`: Resiliência a logs malformados sem queda do runtime.
- `NFR-GQ-004`: Compatibilidade com múltiplas fontes (`codex`, `claude`, `cursor`, `gemini`).

## 6. Métricas de Sucesso

- Queda do tempo de identificação de bloqueio em >= 30%.
- Aumento de interações espontâneas entre agentes em >= 25%.
- Sessões sem erro fatal >= 99%.
- `smoke` e suíte automática verdes em 100% dos merges.

## 7. Arquitetura de Alto Nível (Impacto)

1. Core:
- eventos canônicos, status enriquecido, regras de zona.

2. Renderer:
- camadas de mapa, ocupação, sobreposição de contexto.

3. Gateway web:
- streams SSE para estado e métricas;
- export e histórico persistente.

4. Produto:
- narrativas visuais de trabalho/colaboração.

## 8. Roadmap Sugerido (Stories)

1. Presence v2 e status social.
2. Proximidade e regras de interação por zona.
3. Objetos interativos no mapa.
4. Mini-mapa e focus mode.
5. Telemetria de colaboração (métricas sociais).
