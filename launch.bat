@echo off
rem ============================================================
rem  understanding-integrative-intelligence - companion site: local preview
rem  Syncs assets from the book folder, zips the skill,
rem  then serves at http://localhost:8743
rem ============================================================
setlocal
cd /d "%~dp0"
set "BOOK=..\..\books\understanding integrative intelligence"
set "DELIV=..\..\books\understanding integrative intelligence\deliverables"
set "SKILL=..\..\skills\nandram-bindlish-understanding-integrative-intelligence"

echo [1/3] Syncing assets from the book folder...
if not exist "assets\downloads" mkdir "assets\downloads"
if not exist "assets\figures"   mkdir "assets\figures"
copy /y "%BOOK%\II-Cover-Front-Only.png" "assets\cover.png" >nul 2>&1
copy /y "%BOOK%\Book-01-Flyer.pdf" "assets\downloads\" >nul 2>&1
for /r "%DELIV%\ppt\book" %%f in (*.pptx) do copy /y "%%f" "assets\downloads\" >nul 2>&1
copy /y "%DELIV%\workbook\*.pdf"   "assets\downloads\" >nul 2>&1
copy /y "%DELIV%\book-short\*.pdf" "assets\downloads\" >nul 2>&1
copy /y "%DELIV%\posters\*.svg"    "assets\downloads\" >nul 2>&1
copy /y "%DELIV%\posters\*.pdf"    "assets\downloads\" >nul 2>&1
copy /y "%DELIV%\consulting\*.md"  "assets\downloads\" >nul 2>&1
robocopy "%DELIV%\media\svg" "assets\figures" *.svg /njh /njs /ndl /nc /ns >nul 2>&1

echo [2/3] Building skill zip...
powershell -NoProfile -Command "Compress-Archive -Path '%SKILL%\*' -DestinationPath 'assets\downloads\understanding-integrative-intelligence-skill.zip' -Force" >nul 2>&1

echo [3/3] Starting local server...
set "PYCMD="
py -3 -V >nul 2>&1
if not errorlevel 1 set "PYCMD=py -3"
if defined PYCMD goto serve
python -V >nul 2>&1
if not errorlevel 1 set "PYCMD=python"
if defined PYCMD goto serve
goto nopython

:serve
echo Serving at http://localhost:8743 - keep this window open, Ctrl+C to stop.
start "" "http://localhost:8743"
%PYCMD% -m http.server 8743
goto end

:nopython
echo Python not found - opening the site directly from disk instead.
echo Everything works this way - only the AskAI chat may need the deployed site.
start "" "%~dp0index.html"
pause

:end
endlocal
