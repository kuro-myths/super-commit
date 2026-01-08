# 🚀 SUPER COMMIT - INSTALASI & SETUP

Selamat datang! Berikut adalah panduan lengkap untuk menginstall dan menjalankan Super Commit.

## ✅ Prerequisites

Pastikan Anda sudah memiliki:
- ✓ Node.js v14+ (Download: https://nodejs.org/)
- ✓ npm (Included dengan Node.js)
- ✓ Git (Download: https://git-scm.com/)

## 📥 Instalasi (Windows)

### Opsi 1: Automatic Setup (Recommended)
```bash
cd "c:\laragon\www\super commit"
setup.bat
```

Script akan otomatis:
- ✓ Install dependencies
- ✓ Buat file `.env`
- ✓ Buat folder target repository

### Opsi 2: Manual Setup

**Step 1: Install Dependencies**
```bash
cd "c:\laragon\www\super commit"
npm install
```

**Step 2: Create `.env` File**
```bash
copy .env.example .env
```

**Step 3: Edit `.env` dengan notepad**
```bash
notepad .env
```

Minimal configuration:
```env
REPO_PATH=./target-repo
GIT_USER=Your Name
GIT_EMAIL=your@email.com
PORT=3000
```

**Step 4: Create Target Repository**
```bash
mkdir target-repo
cd target-repo
git init
cd ..
```

## 🚀 Jalankan Aplikasi

```bash
npm start
```

Output yang diharapkan:
```
Server running on port 3000
API available at http://localhost:3000/api
Health check at http://localhost:3000/api/health
```

## ✔️ Verification

Buka browser dan akses:
- **Dashboard**: http://localhost:3000/dashboard.html
- **Health Check**: http://localhost:3000/api/health

Atau gunakan curl:
```bash
curl http://localhost:3000/api/health
```

Expected response:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-01-08T12:00:00Z"
}
```

## 📧 Email Setup (Optional tapi Recommended)

### Menggunakan Gmail:

1. **Buka Gmail Security Settings:**
   - Buka: https://myaccount.google.com/security
   - Scroll ke bawah, cari "App passwords"

2. **Aktifkan 2-Step Verification (jika belum):**
   - Go to Security settings
   - Enable "2-Step Verification"

3. **Buat App Password:**
   - Setelah 2-Step aktif, refresh page
   - Pilih "App password"
   - Select "Mail" dan "Windows Computer"
   - Copy generated password (16 karakter)

4. **Update `.env`:**
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_SECURE=false
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=xxxxxxxxxxxxxxxx (app password)
   REPORT_EMAIL=recipient@gmail.com
   SEND_REPORT=true
   ```

5. **Test Email Configuration:**
   ```bash
   curl -X POST http://localhost:3000/api/test-email
   ```

## 📋 Checklist Setup

- [ ] Node.js & npm terinstall
- [ ] Dependencies terinstall (`npm install` successful)
- [ ] `.env` file dibuat dan dikonfigurasi
- [ ] `target-repo` folder dibuat
- [ ] Server bisa dijalankan (`npm start`)
- [ ] API accessible (http://localhost:3000/api/health)
- [ ] (Optional) Email configured & tested

## 🎯 Next Steps

Setelah setup selesai:

1. **Baca dokumentasi:**
   - Baca QUICKSTART.md untuk referensi cepat
   - Baca TUTORIAL.md untuk panduan lengkap
   - Baca CONFIGURATION.md untuk setting advanced

2. **Coba fitur:**
   - Manual commit: `curl -X POST http://localhost:3000/api/commit`
   - Check status: `curl http://localhost:3000/api/status`
   - View reports: `curl http://localhost:3000/api/reports`

3. **Configure schedule:**
   - Default: setiap jam (`0 * * * *`)
   - Edit `.env` dan set `COMMIT_SCHEDULE` sesuai kebutuhan
   - Format: cron expression (https://crontab.guru/)

## 🔄 Development Mode

Untuk development dengan auto-reload:

```bash
npm run dev
```

Ini menggunakan `nodemon` yang auto-restart saat ada file change.

## 📖 File-file Penting

| File | Fungsi |
|------|--------|
| `QUICKSTART.md` | Referensi cepat (BACA INI DULU!) |
| `TUTORIAL.md` | Panduan lengkap & detail |
| `CONFIGURATION.md` | Opsi konfigurasi & tips |
| `API_EXAMPLES.js` | Contoh penggunaan API |
| `dashboard.html` | Web dashboard interaktif |
| `.env.example` | Template konfigurasi |

## 🆘 Troubleshooting

### "Port 3000 already in use"
```bash
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

Atau ubah PORT di `.env`:
```env
PORT=3001
```

### "npm: command not found"
- Node.js belum diinstall
- Restart terminal setelah install
- Check: `node -v` dan `npm -v`

### "Repository not found"
- Repository akan auto-init saat startup
- Jika error persist, buat manual:
  ```bash
  mkdir target-repo
  cd target-repo
  git init
  cd ..
  ```

### "Email tidak terkirim"
1. Test email config: `curl -X POST http://localhost:3000/api/test-email`
2. Pastikan app password (bukan password akun biasa)
3. Pastikan SEND_REPORT=true di `.env`
4. Check logs: `cat logs/error.log`

## 📞 Getting Help

1. **Check Logs:**
   ```bash
   type logs/combined.log
   ```

2. **Check API Status:**
   ```bash
   curl http://localhost:3000/api/status
   ```

3. **Read Documentation:**
   - QUICKSTART.md - Quick reference
   - TUTORIAL.md - Detailed guide
   - CONFIGURATION.md - Configuration options

4. **Review Examples:**
   - API_EXAMPLES.js - Code examples
   - dashboard.html - Web interface

## 🎉 Selesai!

Setup sudah selesai! Super Commit siap digunakan.

**Langkah selanjutnya:**
1. Baca QUICKSTART.md
2. Explore dashboard: http://localhost:3000/dashboard.html
3. Test API dengan contoh di QUICKSTART.md

---

**Version:** 1.0.0  
**Created:** January 8, 2026  
**Status:** ✅ Ready to use!
