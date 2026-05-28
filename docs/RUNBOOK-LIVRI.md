# Livri Mission Control - Runbook

## URL de Producao

https://livri.leevrecorretora.com.br

## Arquitetura

DNS A -> Traefik -> Docker/Nginx proxy -> 127.0.0.1:3001 -> PM2 livri-mission-control -> Next.js

## Restart

    pm2 restart livri-mission-control
    pm2 logs livri-mission-control --lines 80

## Build e Deploy

    cd /root/.openclaw/workspace/tenacitOS
    npm run build
    pm2 restart livri-mission-control

## DNS e Certificado

- DNS: livri.leevrecorretora.com.br -> 187.77.247.207
- HTTPS: Lets Encrypt via Traefik

## Incidentes Comuns

### App offline
    pm2 restart livri-mission-control

### Traefik down
    docker compose -f /opt/traefik/docker-compose.yml up -d

### Proxy domain down
    docker compose -f /opt/livri-mission-control-proxy/docker-compose.yml up -d

### Erro de saldo de API
Verificar alerta no dashboard -> trocar chave em .env -> pm2 restart

## Rotacao de Credenciais

A senha do cPanel foi exposta em screenshot em 2026-05-27. Rotacionar em:
1. Painel Hostinger -> cPanel -> Alterar Senha
2. Atualizar .env se usada em alguma integracao
3. Registrar evento no activity log
