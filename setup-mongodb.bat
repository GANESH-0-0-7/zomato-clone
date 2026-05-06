@echo off
REM MongoDB Setup Script for Windows
REM This script downloads and extracts MongoDB Community Edition

setlocal enabledelayedexpansion

set MONGODB_URL=https://fastdl.mongodb.org/windows/mongodb-windows-x86_64-6.0.15.zip
set MONGODB_DIR=D:\mongodb-6.0.15
set MONGODB_DATA=D:\mongodb-data
set MONGODB_LOG=D:\mongodb-data\mongod.log

echo Creating directories...
if not exist "%MONGODB_DATA%" mkdir "%MONGODB_DATA%"

echo Downloading MongoDB...
cd /d D:\
powershell -Command "(New-Object Net.WebClient).DownloadFile('%MONGODB_URL%', 'mongodb.zip')" >nul 2>&1

if exist "mongodb.zip" (
    echo Extracting MongoDB...
    powershell -Command "Expand-Archive -Path 'mongodb.zip' -DestinationPath 'D:\' -Force" >nul 2>&1
    echo MongoDB extracted successfully
) else (
    echo Failed to download MongoDB. Please download manually from: %MONGODB_URL%
)

echo.
echo MongoDB setup complete!
echo To start MongoDB, run:
echo %MONGODB_DIR%\bin\mongod.exe --dbpath "%MONGODB_DATA%"
echo.
pause
