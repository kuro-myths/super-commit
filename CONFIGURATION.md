# Auto Commit Configuration Guide

## Konfigurasi Dasar

### 1. Copy dan Edit `.env` File
```bash
cp .env.example .env
```

Sesuaikan konfigurasi sesuai kebutuhan Anda.

## Fitur-Fitur

### 1. Auto Commit
Sistem akan secara otomatis membuat commit ketika ada perubahan file di repository yang ditargetkan.

**Konfigurasi:**
```env
# Waktu eksekusi (format cron)
# 0 * * * * = setiap jam
# 0 0 * * * = setiap hari jam 00:00
# */30 * * * * = setiap 30 menit
COMMIT_SCHEDULE=0 * * * *

# Template pesan commit
COMMIT_MESSAGE=Auto commit - changes at {timestamp}
```

### 2. Email Reporting
Sistem dapat mengirim laporan commit otomatis melalui email.

**Konfigurasi Gmail:**
1. Buka [Google Account Security Settings](https://myaccount.google.com/security)
2. Aktifkan "2-Step Verification"
3. Buat "App Password" untuk Mail
4. Gunakan app password di `.env`:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
REPORT_EMAIL=recipient@example.com
SEND_REPORT=true
```

### 3. Repository Configuration
```env
# Path ke repository target
REPO_PATH=c:\laragon\www\super commit\target-repo

# Git user info
GIT_USER=Auto Commit Bot
GIT_EMAIL=autocommit@supercommit.local
```

## API Endpoints

### System Health
```bash
GET http://localhost:3000/api/health
```

### Get Status
```bash
GET http://localhost:3000/api/status
```

Response:
```json
{
  "success": true,
  "scheduler": {
    "isRunning": true,
    "schedule": "0 * * * *",
    "lastRun": "2024-01-08T12:00:00Z",
    "nextRun": "2024-01-08T13:00:00Z",
    "stats": {
      "totalRuns": 5,
      "successfulCommits": 4,
      "failedCommits": 1
    }
  },
  "repository": {
    "branch": "main",
    "filesChanged": 3,
    "changes": [...],
    "recentCommits": [...]
  }
}
```

### Manual Commit
```bash
POST http://localhost:3000/api/commit

Response:
{
  "success": true,
  "message": "Commit successful",
  "commit": {
    "hash": "abc123...",
    "message": "Auto commit - changes at 2024-01-08T12:00:00Z",
    "timestamp": "2024-01-08T12:00:00Z",
    "filesChanged": 3
  }
}
```

### Start/Stop Scheduler
```bash
POST http://localhost:3000/api/scheduler/start
POST http://localhost:3000/api/scheduler/stop
GET http://localhost:3000/api/scheduler/status
```

### Get Reports
```bash
# Get latest 10 reports
GET http://localhost:3000/api/reports

# Get specific number of reports
GET http://localhost:3000/api/reports?limit=20

# Get specific report
GET http://localhost:3000/api/reports/{report-id}

# Get statistics
GET http://localhost:3000/api/reports/stats
```

### Test Email
```bash
POST http://localhost:3000/api/test-email
```

## Cron Schedule Examples

| Schedule | Deskripsi |
|----------|-----------|
| `0 * * * *` | Setiap jam |
| `0 0 * * *` | Setiap hari jam 00:00 |
| `0 0 * * 0` | Setiap minggu (hari Minggu) jam 00:00 |
| `0 0 1 * *` | Setiap bulan (tanggal 1) jam 00:00 |
| `*/15 * * * *` | Setiap 15 menit |
| `*/30 * * * *` | Setiap 30 menit |
| `0 9,17 * * *` | Jam 9 pagi dan 5 sore |
| `0 0 * * 1-5` | Setiap hari kerja jam 00:00 |

## Troubleshooting

### Repository tidak terinisialisasi
Jika error "Repository not found", sistem akan otomatis menginisialisasi repository saat startup.

### Email tidak terkirim
1. Pastikan `.env` sudah dikonfigurasi dengan benar
2. Gunakan endpoint `POST /api/test-email` untuk test konfigurasi
3. Periksa logs di folder `logs/`

### Commit gagal
1. Pastikan repository sudah diinisialisasi
2. Periksa akses file di folder repository
3. Lihat logs untuk detail error

## File Logging

Logs disimpan di folder `logs/`:
- `combined.log` - Semua log
- `error.log` - Hanya error

## Report Storage

Laporan commit disimpan di folder `reports/` dalam format JSON.

Format:
```json
{
  "id": "uuid-format",
  "timestamp": "2024-01-08T12:00:00Z",
  "commit": {
    "hash": "abc123",
    "message": "...",
    "timestamp": "2024-01-08T12:00:00Z",
    "filesChanged": 3
  },
  "repository": {
    "branch": "main",
    "filesChanged": 3,
    "changes": [...],
    "recentCommits": [...]
  }
}
```

## Development

### Running in Development Mode
```bash
npm run dev
```

### Running in Production Mode
```bash
npm start
```

Pastikan set `NODE_ENV=production` di `.env`
