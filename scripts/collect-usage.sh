#!/bin/bash
set -e
curl -sf http://127.0.0.1:3001/api/costs/snapshot 2>/dev/null &&   echo "[$(date -u +%Y-%m-%dT%H:%M:%SZ)] Usage snapshot collected" >> /var/log/livri-usage.log ||   echo "[$(date -u +%Y-%m-%dT%H:%M:%SZ)] Usage snapshot failed" >> /var/log/livri-usage.log
exit 0
