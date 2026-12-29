# Project: IDE Portfolio (v1)

## Tech Stack
- Angular (Standalone Components, Signals, strict TypeScript)
- Ionic Framework (layout responsivo desktop/mobile)
- CSS/SCSS com Design Tokens centralizados (sem valores hardcoded)

## Commands
- `ionic serve` — servidor de desenvolvimento local
- `npm run build` — build de produção e checagem de compilação
- `npm run lint` — análise estática de código
- `npm run test:unit -- --include=src/caminho/arquivo.spec.ts` — rodar um teste por vez

## Architecture (Clean Arch Enxuta)
- `src/app/domain/` — entidades, tipos e interfaces de repositório/comandos (ZERO imports de Angular ou Ionic)
- `src/app/application/` — casos de uso, CommandRegistry e handlers de comandos
- `src/app/infrastructure/` — implementações concretas de dados (JSON local na v1; APIs externas na vCompleta)
- `src/app/presentation/` — páginas, componentes Ionic/Angular e estado de UI com Signals

## Code Style & Quality Rules
- NUNCA usar `any` explícito — usar `unknown` com type guard ou tipos do domínio
- NUNCA criar `switch` ou `if/else` encadeado para rotear comandos do terminal — usar o padrão Command via `CommandRegistry`
- NUNCA acoplar chamadas de dados ou regras de negócio dentro de componentes visuais
- IMPORTANTE: nomes de variáveis, métodos e classes devem revelar intenção (sem abreviações crípticas ou números mágicos)
- SEMPRE usar Standalone Components e Signals para estado reativo de UI
- Arquivos em `kebab-case`; classes e interfaces em `PascalCase`

## Workflow
- SEMPRE planejar antes de editar múltiplos arquivos (Plan Mode)
- SEMPRE rodar lint e o teste unitário da unidade alterada após cada fatia
- Branches: `feat/`, `fix/`, `refactor/`, `chore/` + descrição em kebab-case
- Commits em inglês no imperativo (ex: `add command registry for terminal`)

## Common Gotchas
- Componentes Ionic não substituem layout desktop de painéis: adaptar via breakpoints (`ion-menu` e `ion-segment` no mobile; grid de painéis no desktop)
- Manter `domain/` 100% agnóstico de framework para permitir plugar backend Laravel no futuro sem quebrar a UI

## Design System (Dracula Dark Purple)
- IMPORTANTE: usar APENAS CSS variables definidas em `src/theme/variables.scss`
- NUNCA usar cores hexadecimais hardcoded dentro de componentes
- Paleta obrigatória: chrome `#1E1F29`, editor `#282A36`, surface `#44475A`, text `#F8F8F2`, muted `#6272A4`, purple `#BD93F9`, pink `#FF79C6`, green `#50FA7B`, cyan `#8BE9FD`, red `#FF5555`
- Tipografia: `JetBrains Mono` (importada globalmente) para terminal, editor e elementos da IDE