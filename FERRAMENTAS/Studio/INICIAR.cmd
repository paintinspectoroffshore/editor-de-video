@echo off
rem X-GO Studio: abre o painel em http://127.0.0.1:4340 sem janela de console.
rem Para desligar: Configuracoes > Desligar o Studio (ou PARAR.cmd).
cd /d "%~dp0..\.."
start "" pythonw "FERRAMENTAS\Studio\01-servidor\servidor.py" %*
