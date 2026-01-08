# 🚀 Super Commit - Panduan Lengkap

Sistem auto-commit yang powerful untuk mengelola Git repository secara otomatis dengan laporan real-time.

## 📋 Daftar Isi
1. [Instalasi](#instalasi)
2. [Konfigurasi](#konfigurasi)
3. [Penggunaan](#penggunaan)
4. [Fitur](#fitur)
5. [Troubleshooting](#troubleshooting)

---

## 📦 Instalasi

### Requirements
- Node.js 14+
- npm atau yarn
- Git

### Steps

1. **Clone atau masuk ke direktori proyek:**
```bash
cd "c:\laragon\www\super commit"
```

2. **Install dependencies:**
```bash
npm install
```

3. **Buat file `.env`:**
```bash
cp .env.example .env
```

4. **Edit `.env` dengan konfigurasi Anda:**
```env
# Repository Configuration
REPO_PATH=./target-repo
GIT_USER=Your Name
GIT_EMAIL=your-email@example.com

# Schedule (cron format)
COMMIT_SCHEDULE=0 * * * *

# Email (optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
REPORT_EMAIL=recipient@example.com
SEND_REPORT=true

# Server
PORT=3000
NODE_ENV=development
```

5. **Jalankan aplikasi:**
```bash
npm start
```

---

## ⚙️ Konfigurasi

### 1. Repository Configuration

Tentukan repository mana yang ingin dimonitor dan dicommit otomatis:

```env
REPO_PATH=c:\path\to\your\repo
GIT_USER=Bot Name
GIT_EMAIL=bot@example.com
```

### 2. Schedule Configuration (Cron)

Format: `minute hour day month weekday`

**Contoh umum:**
```
0 * * * *     → Setiap jam
0 0 * * *     → Setiap hari jam 00:00
*/30 * * * *  → Setiap 30 menit
0 9-17 * * *  → Jam 9 pagi sampai 5 sore
0 0 * * 1-5   → Setiap hari kerja jam 00:00
```

### 3. Email Configuration

Untuk menggunakan Gmail:

1. Buka: https://myaccount.google.com/security
2. Aktifkan "2-Step Verification"
3. Buat "App Password" untuk Mail
4. Gunakan password tersebut di `.env`:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password-16-chars
REPORT_EMAIL=recipient@example.com
SEND_REPORT=true
```

---

## 💡 Penggunaan

### Mode 1: Auto Commit (Scheduled)

Aplikasi akan otomatis melakukan commit sesuai schedule yang ditentukan.

```bash
npm start
```

Sistem akan:
1. ✅ Mendeteksi perubahan file
2. ✅ Membuat commit otomatis
3. ✅ Mengirim laporan via email (opsional)
4. ✅ Menyimpan report file

### Mode 2: Manual Commit

Jalankan commit secara manual melalui API:

```bash
curl -X POST http://localhost:3000/api/commit
```

Response:
```json
{
  "success": true,
  "message": "Commit successful",
  "commit": {
    "hash": "abc123...",
    "message": "Auto commit - changes at 2024-01-08T12:00:00Z",
    "filesChanged": 3
  }
}
```

### Mode 3: Monitor via Dashboard API

Check status sistem kapan saja:

```bash
# Status lengkap
curl http://localhost:3000/api/status

# Scheduler status
curl http://localhost:3000/api/scheduler/status

# Lihat laporan
curl http://localhost:3000/api/reports

# Statistik
curl http://localhost:3000/api/reports/stats
```

---

## ✨ Fitur

### 1. Auto Commit 🔄
- Mendeteksi perubahan file otomatis
- Commit sesuai schedule
- Custom commit message
- Support multi-file changes

### 2. Email Reporting 📧
- Laporan terperinci via email
- HTML formatted report
- Informasi commit details
- Repository status

### 3. File-Based Reporting 📁
- Laporan tersimpan dalam JSON format
- Easy to parse dan analyze
- Historical tracking
- Query dan filtering support

### 4. REST API 🌐
- Full control via API
- Start/stop scheduler
- Manual commit trigger
- Status monitoring
- Report retrieval

### 5. Comprehensive Logging 📝
- Detailed system logs
- Error tracking
- Activity history
- Debug information

### 6. Git Integration 🔗
- Multi-branch support
- Status monitoring
- Commit history tracking
- Change detection

---

## 📊 API Endpoints Reference

### Health Check
```
GET /api/health
```

### System Status
```
GET /api/status
```

### Manual Commit
```
POST /api/commit
```

### Scheduler Control
```
POST /api/scheduler/start
POST /api/scheduler/stop
GET /api/scheduler/status
```

### Reports
```
GET /api/reports              # Get all reports
GET /api/reports?limit=20     # Get N reports
GET /api/reports/{id}         # Get specific report
GET /api/reports/stats        # Get statistics
```

### System
```
GET /api/logs                 # Get system logs
POST /api/test-email          # Test email config
```

---

## 🔧 Troubleshooting

### ❌ Error: "Repository not found"
**Solusi:**
- Pastikan `REPO_PATH` di `.env` benar
- Repository akan otomatis diinisialisasi saat startup
- Jika masih error, buat folder manually dan jalankan `git init`

### ❌ Error: "Email configuration error"
**Solusi:**
1. Jalankan test: `curl -X POST http://localhost:3000/api/test-email`
2. Pastikan app password Gmail sudah dibuat (bukan password akun biasa)
3. Periksa SMTP settings di `.env`
4. Pastikan SEND_REPORT=true jika ingin kirim email

### ❌ Error: "No changes to commit"
**Solusi:**
- Ini bukan error! Sistem mendeteksi tidak ada perubahan
- Tambahkan file baru atau edit file existing di repository

### ❌ Scheduler tidak jalan
**Solusi:**
1. Jalankan: `curl http://localhost:3000/api/scheduler/status`
2. Jika `isRunning: false`, jalankan: `curl -X POST http://localhost:3000/api/scheduler/start`
3. Periksa logs di `logs/combined.log`

### ❌ Port sudah terpakai
**Solusi:**
1. Ubah PORT di `.env` ke nomor lain (misal 3001)
2. Atau kill process yang menggunakan port:
```bash
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

---

## 📈 Monitoring

### Logs Location
```
/logs
  ├── combined.log    # Semua log
  └── error.log       # Hanya error
```

### Reports Location
```
/reports
  └── report-2024-01-08-*.json
```

### Check Status
```bash
# Real-time status
curl http://localhost:3000/api/status | jq

# Scheduler status
curl http://localhost:3000/api/scheduler/status | jq

# Latest reports
curl http://localhost:3000/api/reports?limit=5 | jq
```

---

## 🚀 Best Practices

1. **Set sensible schedule:**
   - Untuk development: setiap 30 menit
   - Untuk production: setiap jam atau daily

2. **Monitor logs regularly:**
   - Check `logs/error.log` untuk masalah
   - Check `logs/combined.log` untuk detail

3. **Backup reports:**
   - Backup folder `reports/` secara berkala
   - Gunakan API untuk export data

4. **Test email config:**
   - Selalu test email sebelum production
   - Gunakan endpoint `/api/test-email`

5. **Security:**
   - Jangan commit `.env` ke repository
   - Gunakan strong passwords
   - Restrict API access jika di public network

---

## 📞 Support

Jika ada pertanyaan atau issue:
1. Check logs di `logs/` folder
2. Test email dengan `/api/test-email`
3. Check status dengan `/api/status`
4. Review konfigurasi `.env`

---

## 📝 Version

**Super Commit v1.0.0**
- Auto commit system
- Email reporting
- REST API
- Full logging
