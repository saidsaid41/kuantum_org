@echo off
REM Başlat: Bu script iki yeni cmd penceresi açıp server ve statik sunucuyu çalıştırır
echo Starting backend server (npm start) in a new window...
start "Kuantum Server" cmd /k "npm start"
echo Starting static server (npx serve . -l 5000) in a new window...
start "Kuantum Static" cmd /k "npx serve . -l 5000"
echo.
echo Wait a few seconds, then open: http://localhost:5000/basvuru.html
pause
