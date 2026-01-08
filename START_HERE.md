# 🎯 SUPER COMMIT - START HERE (3 STEPS!)

**3 langkah mudah untuk memulai:**

## ✅ Step 1: Install (2 menit)

Jika Anda menggunakan Windows:

```bash
cd "c:\laragon\www\super commit"
setup.bat
```

**Atau jika manual:**
```bash
npm install
```

## ✅ Step 2: Configure (2 menit)

Edit file `.env` (pakai notepad):

**Minimal configuration:**
```env
REPO_PATH=./target-repo
GIT_USER=Your Name
GIT_EMAIL=your@email.com
PORT=3000
```

## ✅ Step 3: Run (1 menit)

```bash
npm start
```

Output:
```
Server running on port 3000
API available at http://localhost:3000/api
```

---

## ✨ Itu saja! Sekarang Anda bisa:

### 🌐 Akses Web Dashboard
- Buka: http://localhost:3000/dashboard.html
- Lihat status real-time
- Trigger manual commit
- View reports

### 📡 Gunakan API
```bash
# Check health
curl http://localhost:3000/api/health

# Manual commit
curl -X POST http://localhost:3000/api/commit

# View reports
curl http://localhost:3000/api/reports
```

### 📚 Baca Dokumentasi
- **Quick ref:** [QUICKSTART.md](QUICKSTART.md)
- **Full guide:** [TUTORIAL.md](TUTORIAL.md)
- **All docs:** [INDEX.md](INDEX.md)

---

## 🆘 Ada Error?

**Port sudah terpakai?**
```bash
# Edit .env, ubah PORT ke 3001
notepad .env
```

**Dependencies error?**
```bash
npm install
```

**Repo error?**
```bash
mkdir target-repo
cd target-repo
git init
cd ..
```

---

## 📧 Tambahan: Setup Email (5 menit)

Ingin laporan otomatis via email?

1. Get Gmail app password:
   - Go to: https://myaccount.google.com/security
   - Enable "2-Step Verification"
   - Create "App password"

2. Edit `.env`:
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
REPORT_EMAIL=recipient@gmail.com
SEND_REPORT=true
```

3. Test:
```bash
curl -X POST http://localhost:3000/api/test-email
```

---

## 🎉 Selesai!

Anda sudah siap dengan Super Commit!

### Next Steps:
1. **Explore:** Coba dashboard & API
2. **Configure:** Baca QUICKSTART.md
3. **Learn:** Baca TUTORIAL.md untuk fitur lengkap
4. **Integrate:** Gunakan API di project Anda

---

## 📞 Quick Command Reference

```bash
# Start server
npm start

# Development mode (auto-reload)
npm run dev

# Check status
curl http://localhost:3000/api/status

# Manual commit
curl -X POST http://localhost:3000/api/commit

# View logs
type logs/combined.log

# View reports
curl http://localhost:3000/api/reports
```

---

**Version:** 1.0.0  
**Ready?** → Open [INDEX.md](INDEX.md) untuk dokumentasi lengkap
