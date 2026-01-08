# 🎯 Super Commit - Quick Reference

## 📦 Instalasi Cepat

```bash
# 1. Masuk ke direktori
cd "c:\laragon\www\super commit"

# 2. Install dependencies
npm install

# 3. Copy konfigurasi
cp .env.example .env

# 4. Edit .env dengan konfigurasi Anda
notepad .env

# 5. Jalankan
npm start
```

---

## ⚙️ Konfigurasi Minimal

Edit file `.env`:

```env
# Wajib:
REPO_PATH=./target-repo
GIT_USER=Your Name
GIT_EMAIL=your@email.com

# Schedule (optional, default: setiap jam)
COMMIT_SCHEDULE=0 * * * *

# Port (optional, default: 3000)
PORT=3000
```

---

## 🚀 Fitur Utama

| Fitur | Deskripsi |
|-------|-----------|
| **Auto Commit** | Commit otomatis sesuai jadwal |
| **Email Report** | Laporan terkirim via email |
| **REST API** | Kontrol penuh via API |
| **Dashboard** | Web dashboard interaktif |
| **Logging** | Log lengkap untuk debugging |
| **File Reports** | Laporan tersimpan dalam JSON |

---

## 📊 API Endpoints

### Status & Health
```bash
GET  /api/health              # Health check
GET  /api/status              # Status lengkap
```

### Commit
```bash
POST /api/commit              # Manual commit
```

### Scheduler
```bash
POST /api/scheduler/start     # Start scheduler
POST /api/scheduler/stop      # Stop scheduler
GET  /api/scheduler/status    # Scheduler status
```

### Reports
```bash
GET  /api/reports             # Semua reports
GET  /api/reports?limit=20    # Limit reports
GET  /api/reports/{id}        # Report spesifik
GET  /api/reports/stats       # Statistics
```

### Utilities
```bash
GET  /api/logs                # System logs
POST /api/test-email          # Test email
```

---

## 🎮 Contoh Penggunaan

### 1. Start Server
```bash
npm start
```

Output:
```
Server running on port 3000
API available at http://localhost:3000/api
```

### 2. Check Health
```bash
curl http://localhost:3000/api/health
```

### 3. Manual Commit
```bash
curl -X POST http://localhost:3000/api/commit
```

### 4. Get Status
```bash
curl http://localhost:3000/api/status | jq
```

### 5. Get Reports
```bash
curl http://localhost:3000/api/reports | jq
```

---

## 📧 Setup Email (Gmail)

1. Buka https://myaccount.google.com/security
2. Aktifkan "2-Step Verification"
3. Buat "App Password"
4. Edit `.env`:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
REPORT_EMAIL=recipient@gmail.com
SEND_REPORT=true
```

5. Test:
```bash
curl -X POST http://localhost:3000/api/test-email
```

---

## 📅 Cron Schedule

| Schedule | Arti |
|----------|------|
| `0 * * * *` | Setiap jam |
| `0 0 * * *` | Setiap hari 00:00 |
| `0 0 * * 0` | Setiap minggu |
| `0 0 1 * *` | Setiap bulan |
| `*/15 * * * *` | Setiap 15 menit |
| `*/30 * * * *` | Setiap 30 menit |
| `0 9,17 * * *` | 09:00 & 17:00 |
| `0 0 * * 1-5` | Setiap hari kerja |

---

## 📂 Struktur Folder

```
super commit/
├── src/
│   ├── config/          # Konfigurasi
│   ├── services/        # Git & Email services
│   ├── scheduler/       # Scheduler
│   ├── reporter/        # Report generator
│   └── api/             # REST API routes
├── logs/                # Log files
├── reports/             # Report files
├── target-repo/         # Target repository
├── index.js             # Main entry point
├── package.json         # Dependencies
├── .env                 # Konfigurasi lokal
├── .env.example         # Contoh konfigurasi
├── README.md            # Project info
├── TUTORIAL.md          # Panduan lengkap
├── CONFIGURATION.md     # Konfigurasi detail
├── dashboard.html       # Web dashboard
└── API_EXAMPLES.js      # Contoh API
```

---

## 🐛 Troubleshooting

### Error: EADDRINUSE (Port sudah terpakai)
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:3000 | xargs kill -9
```

### Error: Repository not found
- Repository akan auto-init saat startup
- Atau buat manual: `git init target-repo`

### Email tidak terkirim
```bash
# Test konfigurasi
curl -X POST http://localhost:3000/api/test-email

# Check logs
cat logs/error.log
```

### Scheduler tidak berjalan
```bash
# Check status
curl http://localhost:3000/api/scheduler/status

# Start jika stopped
curl -X POST http://localhost:3000/api/scheduler/start
```

---

## 📝 File Penting

| File | Fungsi |
|------|--------|
| `.env` | Konfigurasi lokal (HARUS dibuat!) |
| `index.js` | Entry point aplikasi |
| `src/services/git-service.js` | Git operations |
| `src/services/email-service.js` | Email sending |
| `src/scheduler/index.js` | Auto scheduler |
| `logs/combined.log` | Semua log |
| `reports/` | Report JSON files |

---

## 🔗 Akses

- **Web**: http://localhost:3000/dashboard.html
- **API**: http://localhost:3000/api
- **Health**: http://localhost:3000/api/health

---

## 📚 Dokumentasi Lengkap

- 📖 **README.md** - Overview proyek
- 📚 **TUTORIAL.md** - Panduan lengkap
- ⚙️ **CONFIGURATION.md** - Konfigurasi detail
- 💻 **API_EXAMPLES.js** - Contoh kode

---

## 💡 Tips & Tricks

1. **Development Mode:**
   ```bash
   npm run dev  # Auto restart saat ada perubahan file
   ```

2. **Lihat Logs:**
   ```bash
   tail -f logs/combined.log  # Linux/Mac
   Get-Content logs/combined.log -Tail 10 -Wait  # PowerShell
   ```

3. **Test API dengan Postman:**
   - Import API_EXAMPLES.js ke Postman
   - Atau gunakan dashboard.html

4. **Backup Reports:**
   ```bash
   cp -r reports reports.backup
   ```

---

## 🎉 Selesai!

Super Commit sudah siap digunakan. Baca dokumentasi lengkap untuk fitur lebih lanjut.

**Need help?** Check TUTORIAL.md atau CONFIGURATION.md

---

**Version:** 1.0.0  
**Last Updated:** January 8, 2026
