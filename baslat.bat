@echo off
title Portfoy - Yerel Sunucu
cd /d "%~dp0"
echo Portfoy sitesi http://localhost:5500 adresinde baslatiliyor...
start "" http://localhost:5500
python -m http.server 5500
