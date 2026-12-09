# Task Master — PRD e revisão diária da Leevre

## Objetivo
Transformar PRDs e notas soltas em backlog executável, com próxima ação clara.

---

## Quando usar
- quando surgir um PRD novo
- quando houver uma revisão de produto/processo
- quando o texto estiver grande demais para virar ação manualmente
- quando for preciso quebrar iniciativa em tarefas pequenas

---

## O que esta ferramenta resolve
- separar problema grande em passos
- mostrar o próximo item pronto para execução
- manter dependências visíveis
- revisar status sem depender de memória de chat

---

## Onde roda aqui
- runtime local: `/root/.openclaw/workspace/repos/external/task-master-runtime`
- binário: `./node_modules/.bin/task-master`
- atalho: `/root/.openclaw/workspace/scripts/task-master-leevre.sh`

---

## Fluxo recomendado

### 1. Ler a entrada
Fontes típicas:
- `memory/projects/prd-mission-control-2026-05-27.md`
- `memory/projects/prd-segundo-cerebro-leevre-2026-04-26.md`
- docs de operação novos
- texto bruto de reunião ou áudio transcrito

### 2. Quebrar em tarefas
Comandos úteis:
```bash
/root/.openclaw/workspace/scripts/task-master-leevre.sh parse-prd --input=<arquivo> --num-tasks=10
/root/.openclaw/workspace/scripts/task-master-leevre.sh analyze-complexity
/root/.openclaw/workspace/scripts/task-master-leevre.sh expand --id=<id> --num=5
```

### 3. Ver o que já está pronto
```bash
/root/.openclaw/workspace/scripts/task-master-leevre.sh list --ready
/root/.openclaw/workspace/scripts/task-master-leevre.sh next
/root/.openclaw/workspace/scripts/task-master-leevre.sh show <id>
```

### 4. Atualizar status
```bash
/root/.openclaw/workspace/scripts/task-master-leevre.sh set-status <id> in-progress
/root/.openclaw/workspace/scripts/task-master-leevre.sh set-status <id> review
/root/.openclaw/workspace/scripts/task-master-leevre.sh set-status <id> done
```

### 5. Revisar backlog
```bash
/root/.openclaw/workspace/scripts/task-master-leevre.sh update-task <id> "contexto novo"
/root/.openclaw/workspace/scripts/task-master-leevre.sh add-task --prompt="nova tarefa"
```

---

## Regra de uso na Leevre
- PRD sem tarefas vira texto morto
- tarefa sem dependência clara precisa ser reescrita
- backlog grande demais precisa ser fatiado antes de execução
- review diário deve sair com no máximo 3 próximos passos

---

## Saída esperada
- lista curta de tarefas reais
- próximos passos ordenados
- dependências visíveis
- status confiável para decisão

