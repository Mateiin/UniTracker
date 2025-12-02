@echo off
:: Ir a la carpeta del proyecto
cd /d "%~dp0"

:: Abrir el navegador en el puerto 3000
start http://localhost:3000

:: Iniciar el servidor usando npx (no requiere instalación global)
echo Iniciando servidor UniTracker...
call npx serve .

:: Si algo falla, esto mantiene la ventana abierta para que leas el error
pause