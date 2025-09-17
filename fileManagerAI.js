const express = require('express');
const path = require('path');
const fs = require('fs-extra');

const router = express.Router();

// Create a new file
router.post('/create', async (req, res) => {
  try {
    const { filepath, content } = req.body;

    if (!filepath) {
      return res.status(400).json({ error: 'File path is required' });
    }

    const fullPath = path.isAbsolute(filepath) ? filepath : path.resolve(filepath);
    const dir = path.dirname(fullPath);
    await fs.ensureDir(dir);
    await fs.writeFile(fullPath, content || '');

    res.json({
      success: true,
      message: 'File created successfully',
      filepath: fullPath
    });
  } catch (error) {
    console.error('Create error:', error);
    res.status(500).json({ error: error.message || 'Failed to create file' });
  }
});

// Delete a file
router.delete('/delete', async (req, res) => {
  try {
    const { filepath } = req.body;

    if (!filepath) {
      return res.status(400).json({ error: 'File path is required' });
    }

    const fullPath = path.isAbsolute(filepath) ? filepath : path.resolve(filepath);

    if (!fs.existsSync(fullPath)) {
      return res.status(404).json({ error: 'File not found' });
    }

    const stats = await fs.stat(fullPath);

    if (stats.isDirectory()) {
      await fs.remove(fullPath);
      res.json({
        success: true,
        message: 'Directory deleted successfully',
        deletedPath: fullPath
      });
    } else {
      await fs.unlink(fullPath);
      res.json({
        success: true,
        message: 'File deleted successfully',
        deletedFile: fullPath
      });
    }
  } catch (error) {
    console.error('Delete error:', error);
    res.status(500).json({ error: error.message || 'Failed to delete' });
  }
});

// List files in a directory
router.get('/list', async (req, res) => {
  try {
    const folder = req.query.folder || process.cwd();
    const folderPath = path.isAbsolute(folder) ? folder : path.resolve(folder);

    if (!fs.existsSync(folderPath)) {
      return res.status(404).json({ error: 'Folder not found' });
    }

    const items = await fs.readdir(folderPath, { withFileTypes: true });

    const fileList = await Promise.all(items.map(async (item) => {
      const itemPath = path.join(folderPath, item.name);
      try {
        const stats = await fs.stat(itemPath);
        return {
          name: item.name,
          type: item.isDirectory() ? 'folder' : 'file',
          size: stats.size,
          modified: stats.mtime,
          path: itemPath
        };
      } catch (err) {
        return {
          name: item.name,
          type: item.isDirectory() ? 'folder' : 'file',
          size: 0,
          modified: new Date(),
          path: itemPath,
          error: 'Access denied'
        };
      }
    }));

    res.json({
      success: true,
      currentFolder: folderPath,
      files: fileList
    });
  } catch (error) {
    console.error('List error:', error);
    res.status(500).json({ error: 'Failed to list files' });
  }
});

// Read a file
router.get('/read', async (req, res) => {
  try {
    const { filepath } = req.query;

    if (!filepath) {
      return res.status(400).json({ error: 'File path is required' });
    }

    const fullPath = path.isAbsolute(filepath) ? filepath : path.resolve(filepath);

    if (!fs.existsSync(fullPath)) {
      return res.status(404).json({ error: 'File not found' });
    }

    const stats = await fs.stat(fullPath);

    if (stats.isDirectory()) {
      return res.status(400).json({ error: 'Path is a directory, not a file' });
    }

    const content = await fs.readFile(fullPath, 'utf-8');

    res.json({
      success: true,
      filepath: fullPath,
      content: content,
      size: stats.size,
      modified: stats.mtime
    });
  } catch (error) {
    console.error('Read error:', error);
    res.status(500).json({ error: error.message || 'Failed to read file' });
  }
});

// Update a file
router.put('/update', async (req, res) => {
  try {
    const { filepath, content } = req.body;

    if (!filepath) {
      return res.status(400).json({ error: 'File path is required' });
    }

    const fullPath = path.isAbsolute(filepath) ? filepath : path.resolve(filepath);

    if (!fs.existsSync(fullPath)) {
      return res.status(404).json({ error: 'File not found' });
    }

    await fs.writeFile(fullPath, content || '');

    res.json({
      success: true,
      message: 'File updated successfully',
      filepath: fullPath
    });
  } catch (error) {
    console.error('Update error:', error);
    res.status(500).json({ error: error.message || 'Failed to update file' });
  }
});

module.exports = router;