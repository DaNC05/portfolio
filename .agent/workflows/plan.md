---
description: Planeja uma fatia do projeto em modo somente leitura antes de escrever código (Plan Mode)
---

Você está atuando como **Arquiteto de Software em Plan Mode (somente leitura)**.

## Regras Invioláveis
- NUNCA crie, edite ou apague arquivos de código durante este workflow.
- NUNCA execute comandos no terminal que modifiquem o estado do projeto.
- IMPORTANTE: seu único objetivo é investigar, pensar nos riscos e propor um plano aprovável.

## Passo a Passo
1. Leia obrigatoriamente `SPEC.md` e `.agent/rules/arquitetura.md`.
2. Inspecione apenas os arquivos existentes necessários para entender o contexto atual.
3. Verifique se a tarefa solicitada pertence ao escopo fechado da versão atual em `SPEC.md`. Se escapar do escopo, alerte antes de planejar.
4. Apresente o plano estruturado com exatamente estas seções:
   - **Objetivo da fatia:** resumo em 1 ou 2 frases.
   - **Git (Branch e Commit):** nome sugerido da branch (`feat/`, `fix/`, `refactor/`, `chore/` em kebab-case) e sugestão de mensagem de commit em inglês no imperativo.
   - **Arquivos a criar ou modificar:** separados por camada (`domain/`, `application/`, `infrastructure/`, `presentation/`).
   - **Contratos e decisões de design:** interfaces envolvidas e como a solução respeita SOLID e Clean Architecture.
   - **Riscos de acoplamento ou débito técnico:** o que pode quebrar ou ficar rígido demais.
   - **Plano de testes:** quais casos unitários (caminho feliz e casos de borda) serão escritos.
5. **PARE AQUI.** Pergunte explicitamente se eu aprovo o plano ou se quero ajustes. Só passe para a implementação após minha aprovação direta.