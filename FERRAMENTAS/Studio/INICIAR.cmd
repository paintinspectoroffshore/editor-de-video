@echo off
rem X-GO Studio: abre o painel local em http://127.0.0.1:4340 (feche esta janela para desligar)
title X-GO Studio
cd /d "%~dp0..\.."
python "FERRAMENTAS\Studio\01-servidor\servidor.py" %*
if errorlevel 1 pause
