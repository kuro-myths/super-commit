const cron = require("node-cron");
const gitService = require("../services/git-service");
const emailService = require("../services/email-service");
const logger = require("../config/logger");
const config = require("../config");
const ReportGenerator = require("./report-generator");

class CommitScheduler {
  constructor() {
    this.task = null;
    this.isRunning = false;
    this.lastRun = null;
    this.nextRun = null;
    this.stats = {
      totalRuns: 0,
      successfulCommits: 0,
      failedCommits: 0,
    };
  }

  /**
   * Start the scheduler
   */
  start() {
    try {
      if (this.task) {
        logger.info("Scheduler already running");
        return;
      }

      logger.info(
        `Starting commit scheduler with cron: ${config.scheduler.schedule}`
      );

      this.task = cron.schedule(config.scheduler.schedule, async () => {
        await this.executeCommit();
      });

      this.isRunning = true;
      this.calculateNextRun();
      logger.info("Scheduler started successfully");

      return {
        success: true,
        message: "Scheduler started",
        schedule: config.scheduler.schedule,
      };
    } catch (error) {
      logger.error("Error starting scheduler", { error: error.message });
      throw error;
    }
  }

  /**
   * Stop the scheduler
   */
  stop() {
    try {
      if (this.task) {
        this.task.stop();
        this.task = null;
        this.isRunning = false;
        logger.info("Scheduler stopped");
        return { success: true, message: "Scheduler stopped" };
      }
      return { success: false, message: "Scheduler is not running" };
    } catch (error) {
      logger.error("Error stopping scheduler", { error: error.message });
      throw error;
    }
  }

  /**
   * Execute commit
   */
  async executeCommit() {
    try {
      this.lastRun = new Date();
      this.stats.totalRuns++;

      logger.info("Executing scheduled commit...");

      // Get repository status before commit
      const statusBefore = await gitService.getStatus();

      // Run auto commit
      const commitResult = await gitService.autoCommit();

      if (commitResult.success && commitResult.commit) {
        this.stats.successfulCommits++;

        // Get repository status after commit
        const statusAfter = await gitService.getStatus();

        // Send report
        if (config.email.sendReport) {
          await emailService.sendCommitReport(commitResult, statusAfter);
        }

        // Generate and save report file
        const reportGenerator = new ReportGenerator();
        await reportGenerator.generateReport(commitResult, statusAfter);
      } else {
        this.stats.failedCommits++;
      }

      this.calculateNextRun();
    } catch (error) {
      this.stats.failedCommits++;
      logger.error("Error in scheduled commit execution", {
        error: error.message,
      });
    }
  }

  /**
   * Execute commit manually
   */
  async executeManualCommit() {
    try {
      logger.info("Executing manual commit...");
      const commitResult = await gitService.autoCommit();
      const status = await gitService.getStatus();

      if (commitResult.success && commitResult.commit) {
        this.stats.successfulCommits++;
        await emailService.sendCommitReport(commitResult, status);
        const reportGenerator = new ReportGenerator();
        await reportGenerator.generateReport(commitResult, status);
      }

      return commitResult;
    } catch (error) {
      logger.error("Error in manual commit", { error: error.message });
      throw error;
    }
  }

  /**
   * Get scheduler status
   */
  getStatus() {
    return {
      isRunning: this.isRunning,
      schedule: config.scheduler.schedule,
      lastRun: this.lastRun,
      nextRun: this.nextRun,
      stats: this.stats,
    };
  }

  /**
   * Calculate next run time
   */
  calculateNextRun() {
    // Simple calculation - di production gunakan cron-parser untuk akurasi lebih baik
    this.nextRun = new Date(new Date().getTime() + 60 * 60 * 1000); // +1 hour (default schedule)
  }
}

module.exports = new CommitScheduler();
