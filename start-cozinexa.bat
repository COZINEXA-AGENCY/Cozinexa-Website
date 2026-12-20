@echo off
title CoziNexa Website Server
cd /d "%~dp0"
echo Starting CoziNexa Website on http://localhost:3000 ...
echo Keep this window open while viewing the website.
echo.
start "" cmd /c "timeout /t 3 /nobreak >nul & start http://localhost:3000"
call npm run start
if errorlevel 1 (
  echo.
  echo Port 3000 may be busy. Trying port 3005...
  start "" cmd /c "timeout /t 3 /nobreak >nul & start http://localhost:3005"
  call npx next start -p 3005
)
pause
