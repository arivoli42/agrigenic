@echo off
cd /d "%~dp0"
echo Starting Next.js Dev Server...
echo Wait a moment, then open http://localhost:3000 in your browser.
set PATH=%~dp0..\node\node-v20.18.1-win-x64;%PATH%
set NEXT_TELEMETRY_DISABLED=1
echo Opening Google Chrome...
start chrome http://localhost:3000
echo Running standard 'npm run dev' using standard Node.js...
npm run dev


