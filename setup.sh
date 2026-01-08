#!/bin/bash
# Super Commit - Quick Start Script

echo "🚀 Super Commit - Quick Start"
echo "=============================="
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js tidak ditemukan. Silakan install Node.js terlebih dahulu."
    exit 1
fi

echo "✅ Node.js ditemukan: $(node -v)"
echo "✅ npm ditemukan: $(npm -v)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Install dependencies gagal"
    exit 1
fi

echo "✅ Dependencies berhasil diinstall"
echo ""

# Create .env file
if [ ! -f .env ]; then
    echo "⚙️  Creating .env file..."
    cp .env.example .env
    echo "✅ File .env berhasil dibuat"
    echo ""
    echo "⚠️  Silakan edit file .env dengan konfigurasi Anda"
    echo "   Lokasi: .env"
    echo ""
fi

# Create target repo
if [ ! -d "target-repo" ]; then
    echo "📁 Creating target repository..."
    mkdir -p target-repo
    cd target-repo
    git init
    echo "# Target Repository" > README.md
    git add .
    git config user.name "Auto Commit"
    git config user.email "autocommit@supercommit.local"
    git commit -m "Initial commit"
    cd ..
    echo "✅ Target repository berhasil dibuat"
    echo ""
fi

echo "=============================="
echo "✅ Setup selesai!"
echo ""
echo "📝 Next steps:"
echo "1. Edit .env dengan konfigurasi Anda"
echo "2. Jalankan: npm start"
echo "3. Akses API di: http://localhost:3000"
echo "4. Health check: curl http://localhost:3000/api/health"
echo ""
echo "📚 Dokumentasi: TUTORIAL.md"
echo "⚙️  Konfigurasi: CONFIGURATION.md"
echo ""
