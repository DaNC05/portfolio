---
trigger: always_on
description: "Regras de arquitetura do projeto"
---

# Project: IDE Portfolio

## Tech Stack
- Angular (Standalone Components, Signals, TypeScript strict)
- Ionic Framework (layout responsivo desktop/mobile)
- SCSS com Design Tokens centralizados em `src/theme/variables.scss`

## Commands
- `ionic serve` — servidor de desenvolvimento local
- `npm run build` — build de produção e checagem de compilação
- `npm run lint` — análise estática de código
- `npm run test:unit -- --watch=false --include=src/caminho/arquivo.spec.ts` — rodar um teste unitário específico

## Architecture (Clean Architecture Enxuta)
- `src/app/domain/` — entidades, tipos e interfaces de repositório/comandos. NUNCA importar `@angular/*` ou `@ionic/*` nesta camada.
- `src/app/application/` — casos de uso, `CommandRegistry` e handlers de comandos do terminal.
- `src/app/infrastructure/` — implementações concretas de dados (dados locais na v1; APIs externas na vCompleta).
- `src/app/presentation/` — páginas, componentes Angular/Ionic e estado reativo de UI com Signals.

## Code Style & Quality Rules
- NUNCA usar `any` explícito — usar `unknown` com type guard ou tipos do domínio.
- NUNCA usar `switch` ou `if/else` encadeado para rotear comandos do terminal — usar o padrão Command via `CommandRegistry` (SOLID: Open/Closed).
- NUNCA acessar infraestrutura concreta ou colocar regra de negócio dentro de `presentation/` (SOLID: Dependency Inversion).
- IMPORTANTE: nomes de variáveis, métodos e classes devem revelar intenção — sem abreviações crípticas, números mágicos ou código morto.
- SEMPRE usar Standalone Components e Signals para estado de UI.
- Nomenclatura: arquivos em `kebab-case`; classes, interfaces e tipos em `PascalCase`.

## Design System (Dracula Dark Purple)
- IMPORTANTE: usar APENAS CSS variables definidas em `src/theme/variables.scss`.
- NUNCA usar cores hexadecimais hardcoded dentro de componentes.
- Paleta obrigatória:
  - `--bg-chrome`: `#1E1F29` (barra superior, sidebar, borda do terminal)
  - `--bg-editor`: `#282A36` (fundo do editor e terminal)
  - `--bg-surface`: `#44475A` (aba ativa, item selecionado, hover)
  - `--text-primary`: `#F8F8F2` (texto principal)
  - `--text-muted`: `#6272A4` (comentários, caminhos, placeholders)
  - `--accent-purple`: `#BD93F9` (primária, foco, ícones ativos)
  - `--accent-pink`: `#FF79C6` (keywords, badges, destaques secundários)
  - `--accent-green`: `#50FA7B` (prompt do terminal e sucesso)
  - `--accent-cyan`: `#8BE9FD` (links e comandos clicáveis)
  - `--accent-red`: `#FF5555` (erros)
- Tipografia: `'JetBrains Mono', monospace` aplicada globalmente na interface da IDE e no terminal.

## Workflow
- SEMPRE planejar com `/plan` antes de criar ou editar múltiplos arquivos.
- SEMPRE validar escopo contra `SPEC.md` antes de implementar.
- SEMPRE rodar `npm run lint` e o teste unitário da unidade alterada após cada fatia.
- Branches: `feat/`, `fix/`, `refactor/`, `chore/` + descrição em `kebab-case`.
- Commits: em inglês, no imperativo e sem ponto final (ex: `add command registry for terminal`).

## Common Gotchas
- Layout responsivo: no desktop usar grid de painéis lado a lado; no mobile adaptar com `ion-menu` e `ion-segment` compartilhando o mesmo estado.
- Manter `domain/` 100% agnóstico de framework para permitir plugar um backend ou API externa sem alterar componentes de UI.