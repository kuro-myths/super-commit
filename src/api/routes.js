const express = require("express");
const commitScheduler = require("../scheduler");
const gitService = require("../services/git-service");
const emailService = require("../services/email-service");
const ReportGenerator = require("../reporter/report-generator");
const logger = require("../config/logger");

const router = express.Router();
const reportGenerator = new ReportGenerator();

/**
 * GET /api/status - Get overall system status
 */
router.get("/status", async (req, res) => {
  try {
    const schedulerStatus = commitScheduler.getStatus();
    const repoStatus = await gitService.getStatus();

    res.json({
      success: true,
      scheduler: schedulerStatus,
      repository: repoStatus,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error("Error getting status", { error: error.message });
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * POST /api/commit - Execute manual commit
 */
router.post("/commit", async (req, res) => {
  try {
    logger.info("Manual commit requested");
    const result = await commitScheduler.executeManualCommit();

    res.json({
      success: result.success,
      message: result.message,
      commit: result.commit || null,
    });
  } catch (error) {
    logger.error("Error executing manual commit", { error: error.message });
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * POST /api/scheduler/start - Start scheduler
 */
router.post("/scheduler/start", (req, res) => {
  try {
    const result = commitScheduler.start();
    res.json(result);
  } catch (error) {
    logger.error("Error starting scheduler", { error: error.message });
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * POST /api/scheduler/stop - Stop scheduler
 */
router.post("/scheduler/stop", (req, res) => {
  try {
    const result = commitScheduler.stop();
    res.json(result);
  } catch (error) {
    logger.error("Error stopping scheduler", { error: error.message });
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/scheduler/status - Get scheduler status
 */
router.get("/scheduler/status", (req, res) => {
  try {
    const status = commitScheduler.getStatus();
    res.json({ success: true, data: status });
  } catch (error) {
    logger.error("Error getting scheduler status", { error: error.message });
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/reports - Get all reports
 */
router.get("/reports", async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const reports = await reportGenerator.getReports(limit);

    res.json({
      success: true,
      count: reports.length,
      reports: reports,
    });
  } catch (error) {
    logger.error("Error getting reports", { error: error.message });
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/reports/:id - Get specific report
 */
router.get("/reports/:id", async (req, res) => {
  try {
    const report = await reportGenerator.getReportById(req.params.id);

    if (!report) {
      return res
        .status(404)
        .json({ success: false, error: "Report not found" });
    }

    res.json({ success: true, report });
  } catch (error) {
    logger.error("Error getting report", { error: error.message });
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/reports/stats - Get report statistics
 */
router.get("/reports/stats", async (req, res) => {
  try {
    const stats = await reportGenerator.getStatistics();
    res.json({ success: true, statistics: stats });
  } catch (error) {
    logger.error("Error getting statistics", { error: error.message });
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/logs - Get system logs (last N entries)
 */
router.get("/logs", (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 50;

    // Return mock logs atau read from log file
    res.json({
      success: true,
      logs: [
        {
          level: "info",
          message: "System running normally",
          timestamp: new Date().toISOString(),
        },
      ],
      limit,
    });
  } catch (error) {
    logger.error("Error getting logs", { error: error.message });
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * POST /api/test-email - Test email configuration
 */
router.post("/test-email", async (req, res) => {
  try {
    const result = await emailService.testEmail();
    res.json(result);
  } catch (error) {
    logger.error("Error testing email", { error: error.message });
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/health - Health check
 */
router.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "Server is running",
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;
