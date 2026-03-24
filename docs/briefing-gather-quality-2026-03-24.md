# Briefing - Gather Quality Target

## Meta

Elevar o Pixel-Gather Observer para um patamar de experiência comparável ao Gather para trabalho remoto: presença viva, colaboração espontânea, leitura social do ambiente e produtividade contínua.

## Entradas de Referência

- Link principal: `https://www.gather.town/pt/`
- Vídeo de referência: `https://www.youtube.com/watch?v=62Rfe1w9NBc`
- Referências locais:
  - `gather.png`
  - `Captura de tela 2026-03-24 171329.png`
  - `Captura de tela 2026-03-24 171409.png`
  - `Captura de tela 2026-03-24 171448.png`
  - `Captura de tela 2026-03-24 171520.png`
- Suporte Gather consultado:
  - Studio overview (edição de escritório)
  - Interactive objects
  - Status (Available/Busy/DND)
  - Meeting/Office views
  - Audio settings (open/private desk)
  - Mini mode

## Leitura de Produto (Qualidade Esperada)

1. Presença contextual:
- Mostrar não apenas "online", mas "o que está fazendo", "onde está", "quão acessível está".

2. Espaço com semântica real:
- Áreas de trabalho, biblioteca, social, fila, incidentes com identidade visual clara e comportamento específico.

3. Conversas espontâneas:
- Proximidade precisa gerar convites naturais de interação (sem abrir reunião formal).

4. Privacidade operacional:
- Diferenciar claramente áreas/conversas abertas versus privadas.

5. Ritmo vivo:
- Movimento, estados e microanimações devem indicar fluxo de trabalho.

## Pipeline de Agentes Recomendado

1. `@analyst`:
- Decompor padrões UX/produto do Gather em requisitos objetivos.

2. `@pm`:
- Consolidar PRD com metas, NFRs e métricas de sucesso.

3. `@architect`:
- Garantir arquitetura escalável para presença, proximidade, áudio lógico e mapa.

4. `@sm`:
- Quebrar em stories pequenas, testáveis e rastreáveis.

5. `@dev`:
- Implementar incrementalmente mantendo `CLI First`.

## Restrições Constitucionais

- CLI continua fonte de verdade.
- UI é observabilidade/experiência secundária.
- Sem inventar requisito fora de briefing + PRD + stories.

## Saída Esperada desta Rodada

- PRD de qualidade-alvo estilo Gather
- Novo bloco de stories (`STORY-025+`) para evolução do produto
