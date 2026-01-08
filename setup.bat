@echo off
REM Super Commit - Quick Start Script for Windows

echo 🚀 Super Commit - Quick Start
echo ==============================
echo.

REM Check Node.js
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js tidak ditemukan. Silakan install Node.js terlebih dahulu.
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node -v') do set NODE_VERSION=%%i
for /f "tokens=*" %%i in ('npm -v') do set NPM_VERSION=%%i

echo ✅ Node.js ditemukan: %NODE_VERSION%
echo ✅ npm ditemukan: %NPM_VERSION%
echo.

REM Install dependencies
echo 📦 Installing dependencies...
call npm install

if %ERRORLEVEL% NEQ 0 (
    echo ❌ Install dependencies gagal
    pause
    exit /b 1
)

echo ✅ Dependencies berhasil diinstall
echo.

REM Create .env file
if not exist .env (
    echo ⚙️  Creating .env file...
    copy .env.example .env
    echo ✅ File .env berhasil dibuat
    echo.
    echo ⚠️  Silakan edit file .env dengan konfigurasi Anda
    echo    Lokasi: .env
    echo.
)

REM Create target repo
if not exist target-repo (
    echo 📁 Creating target repository...
    mkdir target-repo
    cd target-repo
    git init
    echo # Target Repository > README.md
    git add .
    git config user.name "Auto Commit"
    git config user.email "autocommit@supercommit.local"
    git commit -m "Initial commit"
    cd ..
    echo ✅ Target repository berhasil dibuat
    echo.
)

echo ==============================
echo ✅ Setup selesai!
echo.
echo 📝 Next steps:
echo 1. Edit .env dengan konfigurasi Anda
echo 2. Jalankan: npm start
echo 3. Akses API di: http://localhost:3000
echo 4. Health check: curl http://localhost:3000/api/health
echo.
echo 📚 Dokumentasi: TUTORIAL.md
echo ⚙️  Konfigurasi: CONFIGURATION.md
echo.

pause
