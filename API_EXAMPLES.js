/**
 * Super Commit - API Usage Examples
 *
 * File ini berisi contoh-contoh penggunaan API Super Commit
 */

// ======================================
// 1. HEALTH CHECK
// ======================================

// Check apakah server running
fetch("http://localhost:3000/api/health")
  .then((res) => res.json())
  .then((data) => console.log("Server Status:", data))
  .catch((err) => console.error("Error:", err));

// ======================================
// 2. GET SYSTEM STATUS
// ======================================

// Dapatkan status lengkap sistem
fetch("http://localhost:3000/api/status")
  .then((res) => res.json())
  .then((data) => {
    console.log("Scheduler Status:", data.scheduler);
    console.log("Repository Status:", data.repository);
  });

// ======================================
// 3. MANUAL COMMIT
// ======================================

// Jalankan commit secara manual
fetch("http://localhost:3000/api/commit", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
})
  .then((res) => res.json())
  .then((data) => {
    if (data.success) {
      console.log("Commit berhasil!");
      console.log("Hash:", data.commit.hash);
      console.log("Message:", data.commit.message);
      console.log("Files:", data.commit.filesChanged);
    }
  });

// ======================================
// 4. SCHEDULER CONTROL
// ======================================

// Start scheduler
fetch("http://localhost:3000/api/scheduler/start", { method: "POST" })
  .then((res) => res.json())
  .then((data) => console.log("Scheduler started:", data.success));

// Stop scheduler
fetch("http://localhost:3000/api/scheduler/stop", { method: "POST" })
  .then((res) => res.json())
  .then((data) => console.log("Scheduler stopped:", data.success));

// Get scheduler status
fetch("http://localhost:3000/api/scheduler/status")
  .then((res) => res.json())
  .then((data) => {
    console.log("Is Running:", data.data.isRunning);
    console.log("Schedule:", data.data.schedule);
    console.log("Last Run:", data.data.lastRun);
    console.log("Next Run:", data.data.nextRun);
    console.log("Stats:", data.data.stats);
  });

// ======================================
// 5. REPORTS
// ======================================

// Get all reports (latest 10)
fetch("http://localhost:3000/api/reports")
  .then((res) => res.json())
  .then((data) => {
    console.log("Total reports:", data.count);
    data.reports.forEach((report) => {
      console.log(`Report ${report.id}:`, report.timestamp);
    });
  });

// Get specific number of reports
fetch("http://localhost:3000/api/reports?limit=20")
  .then((res) => res.json())
  .then((data) => console.log("Reports:", data.reports));

// Get specific report by ID
fetch("http://localhost:3000/api/reports/{report-id}")
  .then((res) => res.json())
  .then((data) => {
    console.log("Report:", data.report);
    console.log("Commit:", data.report.commit);
    console.log("Repository:", data.report.repository);
  });

// Get report statistics
fetch("http://localhost:3000/api/reports/stats")
  .then((res) => res.json())
  .then((data) => {
    console.log("Total Reports:", data.statistics.totalReports);
    console.log("Total Commits:", data.statistics.totalCommits);
    console.log("Total Files Changed:", data.statistics.totalFilesChanged);
  });

// ======================================
// 6. EMAIL TEST
// ======================================

// Test email configuration
fetch("http://localhost:3000/api/test-email", { method: "POST" })
  .then((res) => res.json())
  .then((data) => {
    if (data.success) {
      console.log("✅ Email configuration is valid");
    } else {
      console.log("❌ Email configuration error:", data.error);
    }
  });

// ======================================
// 7. LOGS
// ======================================

// Get system logs
fetch("http://localhost:3000/api/logs")
  .then((res) => res.json())
  .then((data) => {
    console.log("System Logs:");
    data.logs.forEach((log) => {
      console.log(`[${log.level}] ${log.message} - ${log.timestamp}`);
    });
  });

// Get last 100 logs
fetch("http://localhost:3000/api/logs?limit=100")
  .then((res) => res.json())
  .then((data) => console.log("Latest logs:", data.logs));

// ======================================
// HELPER FUNCTION
// ======================================

/**
 * Generic API call wrapper
 */
async function apiCall(endpoint, method = "GET", body = null) {
  const options = {
    method,
    headers: {
      "Content-Type": "application/json",
    },
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(
      `http://localhost:3000/api${endpoint}`,
      options
    );
    const data = await response.json();
    return { success: response.ok, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// Usage:
// await apiCall('/health');
// await apiCall('/commit', 'POST');
// await apiCall('/reports?limit=5');

// ======================================
// CURL EXAMPLES
// ======================================

/*

# Health Check
curl http://localhost:3000/api/health

# Get Status
curl http://localhost:3000/api/status

# Manual Commit
curl -X POST http://localhost:3000/api/commit

# Start Scheduler
curl -X POST http://localhost:3000/api/scheduler/start

# Stop Scheduler
curl -X POST http://localhost:3000/api/scheduler/stop

# Get Scheduler Status
curl http://localhost:3000/api/scheduler/status

# Get Reports (limit 20)
curl http://localhost:3000/api/reports?limit=20

# Get Specific Report
curl http://localhost:3000/api/reports/{report-id}

# Get Report Stats
curl http://localhost:3000/api/reports/stats

# Get Logs
curl http://localhost:3000/api/logs?limit=50

# Test Email
curl -X POST http://localhost:3000/api/test-email

*/
