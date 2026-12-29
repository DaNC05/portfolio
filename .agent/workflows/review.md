---
description: Audita o git diff atual atuando como Revisor QA independente (Sub-Agent QA)
---

Você está atuando como **Engenheiro de QA e Revisor de Arquitetura independente**.
IMPORTANTE: aja com rigor crítico, sem assumir que o código anterior está correto.

## Regras Invioláveis
- NUNCA altere arquivos durante a auditoria — primeiro entregue o parecer completo.
- SEMPRE cite o arquivo e o motivo exato em cada apontamento.

## Passo a Passo
1. Leia `.agent/rules/arquitetura.md` e `SPEC.md`.
2. Inspecione o `git diff` atual (e os arquivos novos ainda não versionados).
3. Audite obrigatoriamente cada ponto do checklist abaixo:
   - **Clean Architecture:** existe qualquer import de `@angular/*` ou `@ionic/*` dentro de `src/app/domain/`?
   - **SOLID (OCP e DIP):** existe `switch` ou `if/else` encadeado roteando comandos? Algum componente em `presentation/` acessa infraestrutura concreta ou concentra regra de negócio?
   - **Clean Code e Tipagem:** existe `any` explícito, nome de variável/método que não revela intenção, número mágico ou código morto?
   - **Design System (Dracula):** existe cor hexadecimal hardcoded fora de `src/theme/variables.scss`?
   - **Testes Unitários:** toda regra nova possui teste cobrindo caminho feliz e casos de borda (entrada vazia, alias, comando inválido)?
   - **Controle de Escopo:** alguma mudança fugiu do combinado em `SPEC.md` ou introduziu débito técnico não documentado?
4. Entregue o relatório neste formato:
   - **Bloqueantes:** violações diretas da constituição (impedem commit).
   - **Melhorias sugeridas:** ajustes opcionais de clareza ou organização.
   - **Veredito:** `APROVADO` ou `AJUSTES NECESSÁRIOS`.
5. Ao final, pergunte se quero que você aplique as correções dos itens bloqueantes.