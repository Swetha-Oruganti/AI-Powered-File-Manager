const express = require('express');
const router = express.Router();
const os = require('os');
const { exec } = require('child_process');
const util = require('util');
const execPromise = util.promisify(exec);

// Get system storage information
router.get('/storage', async (req, res) => {
  try {
    let storageInfo = [];

    if (process.platform === 'win32') {
      // Windows: Use WMIC to get drive information
      try {
        const { stdout } = await execPromise('wmic logicaldisk get size,freespace,caption /format:csv');
        const lines = stdout.trim().split('\n').filter(line => line.includes(','));

        for (let i = 1; i < lines.length; i++) {
          const parts = lines[i].split(',');
          if (parts.length >= 4) {
            const drive = parts[1];
            const freeSpace = parseInt(parts[2]) || 0;
            const totalSize = parseInt(parts[3]) || 0;

            if (totalSize > 0) {
              storageInfo.push({
                drive,
                total: totalSize,
                free: freeSpace,
                used: totalSize - freeSpace,
                usedPercent: Math.round(((totalSize - freeSpace) / totalSize) * 100)
              });
            }
          }
        }
      } catch (error) {
        console.error('Error getting Windows drive info:', error);
      }
    } else {
      // Unix/Linux/Mac: Use df command
      try {
        const { stdout } = await execPromise('df -B1');
        const lines = stdout.trim().split('\n');

        for (let i = 1; i < lines.length; i++) {
          const parts = lines[i].split(/\s+/);
          if (parts.length >= 6 && !parts[0].includes('tmpfs') && !parts[0].includes('devfs')) {
            const totalSize = parseInt(parts[1]) || 0;
            const usedSize = parseInt(parts[2]) || 0;
            const freeSize = parseInt(parts[3]) || 0;
            const mountPoint = parts[5];

            if (totalSize > 0) {
              storageInfo.push({
                drive: mountPoint,
                total: totalSize,
                free: freeSize,
                used: usedSize,
                usedPercent: Math.round((usedSize / totalSize) * 100)
              });
            }
          }
        }
      } catch (error) {
        console.error('Error getting Unix drive info:', error);
      }
    }

    // Calculate total PC storage
    const totalPCStorage = {
      total: storageInfo.reduce((acc, drive) => acc + drive.total, 0),
      free: storageInfo.reduce((acc, drive) => acc + drive.free, 0),
      used: storageInfo.reduce((acc, drive) => acc + drive.used, 0),
      usedPercent: 0
    };

    if (totalPCStorage.total > 0) {
      totalPCStorage.usedPercent = Math.round((totalPCStorage.used / totalPCStorage.total) * 100);
    }

    res.json({
      drives: storageInfo,
      totalPC: totalPCStorage,
      platform: process.platform,
      hostname: os.hostname(),
      totalMemory: os.totalmem(),
      freeMemory: os.freemem(),
      cpuCores: os.cpus().length
    });
  } catch (error) {
    console.error('Error getting storage info:', error);
    res.status(500).json({ error: 'Failed to get storage information' });
  }
});

// Get system performance metrics
router.get('/performance', (req, res) => {
  const cpus = os.cpus();
  const totalMemory = os.totalmem();
  const freeMemory = os.freemem();
  const usedMemory = totalMemory - freeMemory;

  res.json({
    cpu: {
      cores: cpus.length,
      model: cpus[0]?.model || 'Unknown',
      speed: cpus[0]?.speed || 0,
      usage: Math.round((1 - os.freemem() / os.totalmem()) * 100)
    },
    memory: {
      total: totalMemory,
      free: freeMemory,
      used: usedMemory,
      usedPercent: Math.round((usedMemory / totalMemory) * 100)
    },
    uptime: os.uptime(),
    platform: os.platform(),
    arch: os.arch(),
    nodeVersion: process.version
  });
});

module.exports = router;