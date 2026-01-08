const express = require("express");
const logger = require("./src/config/logger");
const config = require("./src/config");
const commitScheduler = require("./src/scheduler");
const gitService = require("./src/services/git-service");
const apiRoutes = require("./src/api/routes");

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging middleware
app.use((req, res, next) => {
  logger.info(`${req.method} ${req.path}`);
  next();
});

// Routes
app.use("/api", apiRoutes);

// Health check
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Super Commit - Auto Commit System",
    version: "1.0.0",
    status: {
      scheduler: commitScheduler.getStatus().isRunning ? "running" : "stopped",
    },
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, error: "Route not found" });
});

// Error handler
app.use((err, req, res, next) => {
  logger.error("Unhandled error", { error: err.message });
  res.status(500).json({ success: false, error: "Internal server error" });
});

// Startup
async function startup() {
  try {
    logger.info("=== Super Commit Starting ===");
    logger.info(`Environment: ${config.server.nodeEnv}`);
    logger.info(`Repository path: ${config.repo.path}`);
    logger.info(`Commit schedule: ${config.scheduler.schedule}`);

    // Initialize repository if needed
    try {
      await gitService.getStatus();
      logger.info("Repository already initialized");
    } catch (error) {
      logger.info("Initializing repository...");
      await gitService.initializeRepo();
    }

    // Start scheduler
    commitScheduler.start();

    // Start server
    const PORT = config.server.port;
    app.listen(PORT, () => {
      logger.info(`=== Server running on port ${PORT} ===`);
      logger.info(`API available at http://localhost:${PORT}/api`);
      logger.info(`Health check at http://localhost:${PORT}/api/health`);
    });
  } catch (error) {
    logger.error("Startup error", { error: error.message });
    process.exit(1);
  }
}

// Graceful shutdown
process.on("SIGINT", () => {
  logger.info("Shutting down gracefully...");
  commitScheduler.stop();
  process.exit(0);
});

// Start the application
startup();

module.exports = app;
