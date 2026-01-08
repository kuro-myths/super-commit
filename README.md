# Super Commit - Sistem Auto Commit Otomatis

Aplikasi untuk menjalankan commit otomatis, mengirim laporan, dan mengelola repository Git secara otomatis.

## Fitur

- ✅ Commit otomatis terjadwal
- ✅ Mengirim laporan commit via email
- ✅ Monitoring status repository
- ✅ Logging lengkap
- ✅ REST API untuk kontrol manual
- ✅ Notifikasi real-time

## Instalasi

```bash
npm install
```

## Konfigurasi

Buat file `.env` di root folder:

```
# Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
REPORT_EMAIL=recipient@example.com

# Repository
REPO_PATH=c:\laragon\www\super commit\target-repo
GIT_USER=Your Name
GIT_EMAIL=your-email@example.com

# Cron Schedule (default: setiap jam)
COMMIT_SCHEDULE=0 * * * *

# App
PORT=3000
NODE_ENV=development
```

## Penggunaan

```bash
npm start
```

## API Endpoints

- `GET /api/status` - Status commit terakhir
- `POST /api/commit` - Jalankan commit manual
- `GET /api/reports` - Lihat laporan commit
- `GET /api/logs` - Lihat log sistem

## Struktur Proyek

```
super commit/
├── src/
│   ├── config/
│   ├── services/
│   ├── scheduler/
│   ├── reporter/
│   └── api/
├── logs/
├── reports/
└── index.js
```
