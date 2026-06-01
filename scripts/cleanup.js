#!/usr/bin/env node

/**
 * Cleanup Script
 * Removes the temp folder before test execution
 * Handles permission errors with retry logic
 */

const fs = require('fs');
const path = require('path');

// Use project root (parent of scripts directory)
const projectRoot = path.join(__dirname, '..');
const tempDir = path.join(projectRoot, 'temp');

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function removeDirectory(dirPath, attempt = 1, maxAttempts = 3) {
  if (fs.existsSync(dirPath)) {
    console.log(`[CLEANUP] Removing directory: ${dirPath}`);
    
    try {
      // Remove directory recursively with force flag
      fs.rmSync(dirPath, { recursive: true, force: true, maxRetries: 3 });
      console.log(`[CLEANUP] Directory removed successfully`);
    } catch (error) {
      if (error.code === 'EPERM' && attempt < maxAttempts) {
        console.log(`[CLEANUP] Permission error, retrying... (Attempt ${attempt}/${maxAttempts})`);
        // Wait 500ms and retry
        await sleep(500);
        await removeDirectory(dirPath, attempt + 1, maxAttempts);
      } else if (error.code === 'EPERM') {
        // If still locked after retries, log warning but continue
        console.warn(`[CLEANUP] WARNING: Could not delete directory (file may be locked by another process)`);
        console.warn(`[CLEANUP] Attempting to clear directory contents instead...`);
        try {
          clearDirectoryContents(dirPath);
          console.log(`[CLEANUP] Directory contents cleared`);
        } catch (clearError) {
          console.warn(`[CLEANUP] Could not clear directory contents: ${clearError.message}`);
        }
      } else {
        throw error;
      }
    }
  } else {
    console.log(`[CLEANUP] Directory does not exist: ${dirPath}`);
  }
}

function clearDirectoryContents(dirPath) {
  if (!fs.existsSync(dirPath)) {
    return;
  }
  
  const files = fs.readdirSync(dirPath);
  for (const file of files) {
    const filePath = path.join(dirPath, file);
    const stat = fs.lstatSync(filePath);
    
    if (stat.isDirectory()) {
      clearDirectoryContents(filePath);
      try {
        fs.rmdirSync(filePath, { recursive: true, force: true });
      } catch (e) {
        // Ignore errors when clearing nested directories
      }
    } else {
      try {
        fs.unlinkSync(filePath);
      } catch (e) {
        // Ignore errors when deleting individual files
      }
    }
  }
}

function recreateDirectory(dirPath) {
  const reportDir = path.join(dirPath, 'reports');
  const screenshotDir = path.join(dirPath, 'screenshots');
  
  console.log(`[CLEANUP] Creating directories...`);
  
  // Create temp directories
  if (!fs.existsSync(reportDir)) {
    fs.mkdirSync(reportDir, { recursive: true });
    console.log(`[CLEANUP] Created: ${reportDir}`);
  }
  
  if (!fs.existsSync(screenshotDir)) {
    fs.mkdirSync(screenshotDir, { recursive: true });
    console.log(`[CLEANUP] Created: ${screenshotDir}`);
  }
}

// Execute cleanup
(async () => {
  try {
    console.log('[CLEANUP] Starting cleanup process...');
    await removeDirectory(tempDir);
    recreateDirectory(tempDir);
    console.log('[CLEANUP] Cleanup completed successfully\n');
    process.exit(0);
  } catch (error) {
    console.error('[CLEANUP] Cleanup failed:', error.message);
    console.log('[CLEANUP] Continuing anyway - tests may overwrite existing files\n');
    recreateDirectory(tempDir);
    process.exit(0);
  }
})();
