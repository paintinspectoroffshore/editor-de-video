@echo off
rem Desliga o X-GO Studio.
powershell -NoProfile -WindowStyle Hidden -Command "try { Invoke-RestMethod -Method Post -Uri http://127.0.0.1:4340/api/desligar -Headers @{\"X-Studio\"=\"1\";\"Origin\"=\"http://127.0.0.1:4340\"} -ContentType application/json -Body \"{}\" | Out-Null } catch {}"
