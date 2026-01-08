const nodemailer = require("nodemailer");
const logger = require("../config/logger");
const config = require("../config");

class EmailService {
  constructor() {
    this.transporter = null;
    this.initializeTransporter();
  }

  initializeTransporter() {
    try {
      this.transporter = nodemailer.createTransport(config.email.smtp);
      logger.info("Email transporter initialized");
    } catch (error) {
      logger.error("Error initializing email transporter", {
        error: error.message,
      });
    }
  }

  /**
   * Send commit report
   */
  async sendCommitReport(commitInfo, repoStatus) {
    try {
      if (!config.email.sendReport || !config.email.to) {
        logger.info("Email report sending is disabled");
        return { success: false, message: "Email sending disabled" };
      }

      const htmlContent = this.generateHtmlReport(commitInfo, repoStatus);

      const mailOptions = {
        from: config.email.from,
        to: config.email.to,
        subject: `[Auto Commit] Report - ${new Date().toLocaleString()}`,
        html: htmlContent,
        text: this.generateTextReport(commitInfo, repoStatus),
      };

      const info = await this.transporter.sendMail(mailOptions);
      logger.info("Commit report sent successfully", {
        messageId: info.messageId,
      });

      return {
        success: true,
        message: "Email sent successfully",
        messageId: info.messageId,
      };
    } catch (error) {
      logger.error("Error sending commit report", { error: error.message });
      return { success: false, error: error.message };
    }
  }

  /**
   * Generate HTML report
   */
  generateHtmlReport(commitInfo, repoStatus) {
    const timestamp = new Date().toLocaleString("id-ID");

    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background-color: #2c3e50; color: white; padding: 20px; border-radius: 5px 5px 0 0; }
            .content { border: 1px solid #ddd; padding: 20px; }
            .section { margin: 20px 0; }
            .section-title { font-size: 16px; font-weight: bold; color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 10px; }
            .info-row { margin: 10px 0; padding: 10px; background-color: #ecf0f1; border-left: 3px solid #3498db; }
            .success { color: #27ae60; }
            .footer { background-color: #ecf0f1; padding: 15px; text-align: center; font-size: 12px; color: #7f8c8d; border-radius: 0 0 5px 5px; }
            table { width: 100%; border-collapse: collapse; }
            th, td { text-align: left; padding: 8px; border-bottom: 1px solid #ddd; }
            th { background-color: #34495e; color: white; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h2>🔄 Auto Commit Report</h2>
              <p>Laporan otomatis sistem commit</p>
            </div>

            <div class="content">
              ${
                commitInfo && commitInfo.success
                  ? `
                <div class="section">
                  <div class="section-title">✅ Commit Status</div>
                  <div class="info-row">
                    <strong>Status:</strong> <span class="success">SUCCESSFUL</span>
                  </div>
                  <div class="info-row">
                    <strong>Commit Hash:</strong> <code>${
                      commitInfo.commit?.hash || "N/A"
                    }</code>
                  </div>
                  <div class="info-row">
                    <strong>Message:</strong> ${
                      commitInfo.commit?.message || "N/A"
                    }
                  </div>
                  <div class="info-row">
                    <strong>Files Changed:</strong> ${
                      commitInfo.commit?.filesChanged || 0
                    } file(s)
                  </div>
                  <div class="info-row">
                    <strong>Timestamp:</strong> ${
                      commitInfo.commit?.timestamp || "N/A"
                    }
                  </div>
                </div>
                `
                  : `
                <div class="section">
                  <div class="section-title">⚠️ Commit Status</div>
                  <div class="info-row">
                    <strong>Status:</strong> ${
                      commitInfo?.message || "No changes to commit"
                    }
                  </div>
                </div>
                `
              }

              ${
                repoStatus
                  ? `
                <div class="section">
                  <div class="section-title">📊 Repository Status</div>
                  <div class="info-row">
                    <strong>Branch:</strong> ${repoStatus.branch || "N/A"}
                  </div>
                  <div class="info-row">
                    <strong>Files with Changes:</strong> ${
                      repoStatus.filesChanged || 0
                    }
                  </div>
                  ${
                    repoStatus.recentCommits &&
                    repoStatus.recentCommits.length > 0
                      ? `
                    <div style="margin-top: 15px;">
                      <strong>Recent Commits:</strong>
                      <table>
                        <tr>
                          <th>Hash</th>
                          <th>Message</th>
                          <th>Author</th>
                          <th>Date</th>
                        </tr>
                        ${repoStatus.recentCommits
                          .slice(0, 5)
                          .map(
                            (c) => `
                          <tr>
                            <td><code>${c.hash.substring(0, 7)}</code></td>
                            <td>${c.message}</td>
                            <td>${c.author_name}</td>
                            <td>${new Date(c.date).toLocaleString("id-ID")}</td>
                          </tr>
                        `
                          )
                          .join("")}
                      </table>
                    </div>
                    `
                      : ""
                  }
                </div>
                `
                  : ""
              }

              <div class="section">
                <div class="section-title">⏰ Report Info</div>
                <div class="info-row">
                  <strong>Generated at:</strong> ${timestamp}
                </div>
              </div>
            </div>

            <div class="footer">
              <p>Super Commit - Automated Git Commit System</p>
              <p>Laporan ini dikirim secara otomatis oleh sistem.</p>
            </div>
          </div>
        </body>
      </html>
    `;
  }

  /**
   * Generate text report
   */
  generateTextReport(commitInfo, repoStatus) {
    let report = `
=== AUTO COMMIT REPORT ===
Generated: ${new Date().toLocaleString("id-ID")}

--- Commit Status ---
`;

    if (commitInfo && commitInfo.success) {
      report += `
Status: SUCCESSFUL
Commit Hash: ${commitInfo.commit?.hash || "N/A"}
Message: ${commitInfo.commit?.message || "N/A"}
Files Changed: ${commitInfo.commit?.filesChanged || 0}
Timestamp: ${commitInfo.commit?.timestamp || "N/A"}
`;
    } else {
      report += `
Status: ${commitInfo?.message || "No changes to commit"}
`;
    }

    if (repoStatus) {
      report += `
--- Repository Status ---
Branch: ${repoStatus.branch || "N/A"}
Files with Changes: ${repoStatus.filesChanged || 0}
`;
    }

    return report;
  }

  /**
   * Test email configuration
   */
  async testEmail() {
    try {
      await this.transporter.verify();
      logger.info("Email configuration is valid");
      return { success: true, message: "Email configuration is valid" };
    } catch (error) {
      logger.error("Email configuration error", { error: error.message });
      return { success: false, error: error.message };
    }
  }
}

module.exports = new EmailService();
