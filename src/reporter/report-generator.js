const fs = require("fs");
const path = require("path");
const { v4: uuidv4 } = require("uuid");
const logger = require("../config/logger");

class ReportGenerator {
  constructor() {
    this.reportsDir = path.join(__dirname, "../../reports");
    this.ensureReportsDir();
  }

  ensureReportsDir() {
    if (!fs.existsSync(this.reportsDir)) {
      fs.mkdirSync(this.reportsDir, { recursive: true });
    }
  }

  /**
   * Generate and save report file
   */
  async generateReport(commitInfo, repoStatus) {
    try {
      const reportId = uuidv4();
      const timestamp = new Date().toISOString();
      const filename = `report-${
        new Date().toISOString().split("T")[0]
      }-${Date.now()}.json`;
      const filepath = path.join(this.reportsDir, filename);

      const report = {
        id: reportId,
        timestamp: timestamp,
        commit: commitInfo.commit || null,
        repository: {
          branch: repoStatus.branch,
          filesChanged: repoStatus.filesChanged,
          changes: repoStatus.changes || [],
          recentCommits: repoStatus.recentCommits?.slice(0, 5) || [],
        },
      };

      fs.writeFileSync(filepath, JSON.stringify(report, null, 2));
      logger.info("Report generated successfully", { filename, reportId });

      return { success: true, filename, reportId };
    } catch (error) {
      logger.error("Error generating report", { error: error.message });
      throw error;
    }
  }

  /**
   * Get all reports
   */
  async getReports(limit = 10) {
    try {
      const files = fs
        .readdirSync(this.reportsDir)
        .filter((f) => f.startsWith("report-") && f.endsWith(".json"))
        .sort()
        .reverse()
        .slice(0, limit);

      const reports = files.map((file) => {
        const filepath = path.join(this.reportsDir, file);
        const content = fs.readFileSync(filepath, "utf-8");
        return JSON.parse(content);
      });

      return reports;
    } catch (error) {
      logger.error("Error reading reports", { error: error.message });
      throw error;
    }
  }

  /**
   * Get report by ID
   */
  async getReportById(reportId) {
    try {
      const files = fs.readdirSync(this.reportsDir);

      for (const file of files) {
        if (file.startsWith("report-") && file.endsWith(".json")) {
          const filepath = path.join(this.reportsDir, file);
          const content = fs.readFileSync(filepath, "utf-8");
          const report = JSON.parse(content);

          if (report.id === reportId) {
            return report;
          }
        }
      }

      return null;
    } catch (error) {
      logger.error("Error reading report", { error: error.message });
      throw error;
    }
  }

  /**
   * Get report statistics
   */
  async getStatistics() {
    try {
      const reports = await this.getReports(100);

      const stats = {
        totalReports: reports.length,
        totalCommits: reports.filter((r) => r.commit !== null).length,
        totalFilesChanged: reports.reduce(
          (sum, r) => sum + (r.repository?.filesChanged || 0),
          0
        ),
        dateRange: {
          from:
            reports.length > 0 ? reports[reports.length - 1].timestamp : null,
          to: reports.length > 0 ? reports[0].timestamp : null,
        },
      };

      return stats;
    } catch (error) {
      logger.error("Error calculating statistics", { error: error.message });
      throw error;
    }
  }
}

module.exports = ReportGenerator;
