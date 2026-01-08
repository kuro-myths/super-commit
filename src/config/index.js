require("dotenv").config();

module.exports = {
  repo: {
    path: process.env.REPO_PATH || "./target-repo",
    gitUser: process.env.GIT_USER || "Auto Commit",
    gitEmail: process.env.GIT_EMAIL || "autocommit@supercommit.local",
  },
  scheduler: {
    schedule: process.env.COMMIT_SCHEDULE || "0 * * * *", // default: setiap jam
  },
  email: {
    smtp: {
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: parseInt(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    },
    from: process.env.SMTP_USER,
    to: process.env.REPORT_EMAIL,
    sendReport: process.env.SEND_REPORT === "true" || true,
  },
  server: {
    port: parseInt(process.env.PORT) || 3000,
    nodeEnv: process.env.NODE_ENV || "development",
  },
  commit: {
    messageTemplate:
      process.env.COMMIT_MESSAGE || "Auto commit - changes at {timestamp}",
  },
  logging: {
    level: process.env.LOG_LEVEL || "info",
  },
};
