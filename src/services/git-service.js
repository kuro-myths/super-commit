const simpleGit = require("simple-git");
const path = require("path");
const fs = require("fs");
const logger = require("../config/logger");
const config = require("../config");

class GitService {
  constructor() {
    this.repoPath = config.repo.path;
    this.git = simpleGit(this.repoPath);
    this.lastCommitInfo = null;
  }

  /**
   * Initialize atau clone repository
   */
  async initializeRepo(gitUrl = null) {
    try {
      if (!fs.existsSync(this.repoPath)) {
        fs.mkdirSync(this.repoPath, { recursive: true });
      }

      if (gitUrl) {
        logger.info(`Cloning repository from ${gitUrl}`);
        await simpleGit().clone(gitUrl, this.repoPath);
      } else {
        logger.info(`Initializing git repository at ${this.repoPath}`);
        this.git = simpleGit(this.repoPath);
        await this.git.init();
      }

      // Set user config
      await this.git.addConfig("user.name", config.repo.gitUser);
      await this.git.addConfig("user.email", config.repo.gitEmail);

      logger.info("Repository initialized successfully");
      return { success: true, message: "Repository initialized" };
    } catch (error) {
      logger.error("Error initializing repository", { error: error.message });
      throw error;
    }
  }

  /**
   * Jalankan commit otomatis
   */
  async autoCommit() {
    try {
      logger.info("Starting auto commit process");

      const status = await this.git.status();

      if (status.files.length === 0) {
        logger.info("No changes to commit");
        return {
          success: true,
          message: "No changes detected",
          filesChanged: 0,
        };
      }

      logger.info(`Found ${status.files.length} files with changes`);

      // Stage all changes
      await this.git.add(".");
      logger.info("All changes staged");

      // Create commit message
      const timestamp = new Date().toISOString();
      const commitMessage = config.commit.messageTemplate.replace(
        "{timestamp}",
        timestamp
      );

      // Commit
      const commitResult = await this.git.commit(commitMessage);
      logger.info(`Commit successful: ${commitResult.commit}`);

      this.lastCommitInfo = {
        hash: commitResult.commit,
        message: commitMessage,
        timestamp: timestamp,
        filesChanged: status.files.length,
      };

      return {
        success: true,
        message: "Commit successful",
        commit: this.lastCommitInfo,
      };
    } catch (error) {
      logger.error("Error during auto commit", { error: error.message });
      throw error;
    }
  }

  /**
   * Get repository status
   */
  async getStatus() {
    try {
      const status = await this.git.status();
      const log = await this.git.log({ n: 5 });

      return {
        branch: status.current,
        filesChanged: status.files.length,
        changes: status.files.map((f) => ({
          path: f.path,
          index: f.index,
          working_dir: f.working_dir,
        })),
        recentCommits: log.all,
      };
    } catch (error) {
      logger.error("Error getting repository status", { error: error.message });
      throw error;
    }
  }

  /**
   * Push commits
   */
  async pushToRemote(remote = "origin", branch = "main") {
    try {
      logger.info(`Pushing to ${remote}/${branch}`);
      await this.git.push([remote, branch]);
      logger.info("Push successful");
      return { success: true, message: "Push successful" };
    } catch (error) {
      logger.error("Error pushing to remote", { error: error.message });
      throw error;
    }
  }

  /**
   * Get commit history
   */
  async getCommitHistory(limit = 10) {
    try {
      const log = await this.git.log({ n: limit });
      return log.all;
    } catch (error) {
      logger.error("Error getting commit history", { error: error.message });
      throw error;
    }
  }

  /**
   * Get last commit info
   */
  getLastCommitInfo() {
    return this.lastCommitInfo;
  }
}

module.exports = new GitService();
