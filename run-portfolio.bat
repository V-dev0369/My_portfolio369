@echo off
cd /d "%~dp0"
echo Starting Varad Patil Portfolio dev server...
echo Press Ctrl+C to stop.
npm.cmd run dev -- --open
pause
