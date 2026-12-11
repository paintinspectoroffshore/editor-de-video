@echo off
rem X-GO Studio: atalho rapido. Liga o servidor sem janela e abre o navegador; se ja estiver no ar, so abre a aba (na hora).
rem Desligar: Configuracoes > Desligar o Studio, ou FERRAMENTAS\Studio\PARAR.cmd
cd /d "%~dp0"
start "" pythonw "FERRAMENTAS\Studio\01-servidor\servidor.py" %*
