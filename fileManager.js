const express = require('express');
const path = require('path');
const fs = require('fs-extra');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const router = express.Router();

// Initialize Gemini AI lazily to ensure env is loaded
let genAI;
const getGenAI = () => {
  if (!genAI) {
    const apiKey = process.env.GEMINI_API_KEY;
    console.log('Creating Gemini AI with key:', apiKey);
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not set in environment variables');
    }
    genAI = new GoogleGenerativeAI(apiKey);
  }
  return genAI;
};

// Create a new file
router.post('/create', async (req, res) => {
  try {
    const { filepath, content } = req.body;

    if (!filepath) {
      return res.status(400).json({ error: 'File path is required' });
    }

    // Resolve the full path
    const fullPath = path.isAbsolute(filepath) ? filepath : path.resolve(filepath);

    // Ensure the directory exists
    const dir = path.dirname(fullPath);
    await fs.ensureDir(dir);

    // Write the file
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

    // Resolve the full path
    const fullPath = path.isAbsolute(filepath) ? filepath : path.resolve(filepath);

    if (!fs.existsSync(fullPath)) {
      return res.status(404).json({ error: 'File not found' });
    }

    // Get file stats to check if it's a file or directory
    const stats = await fs.stat(fullPath);

    if (stats.isDirectory()) {
      // If it's a directory, remove it and all contents
      await fs.remove(fullPath);
      res.json({
        success: true,
        message: 'Directory deleted successfully',
        deletedPath: fullPath
      });
    } else {
      // If it's a file, just delete the file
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

    // Resolve the full path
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
        // Handle system files that can't be accessed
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

// Analyze and organize files using Gemini AI
router.post('/analyze', async (req, res) => {
  try {
    const { folder } = req.body;

    if (!folder) {
      return res.status(400).json({ error: 'Folder path is required' });
    }

    const folderPath = path.isAbsolute(folder) ? folder : path.resolve(folder);

    if (!fs.existsSync(folderPath)) {
      return res.status(404).json({ error: 'Folder not found' });
    }

    const items = await fs.readdir(folderPath, { withFileTypes: true });
    const fileAnalysis = [];

    // Read and analyze each file
    for (const item of items) {
      const itemPath = path.join(folderPath, item.name);

      try {
        const stats = await fs.stat(itemPath);
        const fileInfo = {
          name: item.name,
          type: item.isDirectory() ? 'folder' : 'file',
          size: stats.size,
          modified: stats.mtime,
          path: itemPath,
          content: null,
          summary: null
        };

        // If it's a file, read its content (limit to text files and reasonable size)
        if (!item.isDirectory() && stats.size < 1024 * 1024) { // Less than 1MB
          try {
            const ext = path.extname(item.name).toLowerCase();
            const textExtensions = ['.txt', '.md', '.js', '.json', '.html', '.css', '.py', '.java', '.cpp', '.c', '.h', '.xml', '.yaml', '.yml', '.env', '.log'];

            if (textExtensions.includes(ext) || !ext) {
              const content = await fs.readFile(itemPath, 'utf-8');
              fileInfo.content = content.substring(0, 5000); // Limit content to 5000 chars
              fileInfo.isEmpty = content.trim().length === 0;
            }
          } catch (err) {
            fileInfo.content = 'Unable to read file content';
          }
        } else if (item.isDirectory()) {
          // Check if directory is empty
          const dirItems = await fs.readdir(itemPath);
          fileInfo.isEmpty = dirItems.length === 0;
        }

        fileAnalysis.push(fileInfo);
      } catch (err) {
        fileAnalysis.push({
          name: item.name,
          type: item.isDirectory() ? 'folder' : 'file',
          error: 'Access denied'
        });
      }
    }

    // Use Gemini to analyze and organize the files
    const model = getGenAI().getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `Analyze these files and folders and provide:
    1. A brief summary of what each file contains (or if it's empty)
    2. Suggestions for organizing these files better
    3. Identify any duplicate or similar files
    4. Categorize files by type/purpose

    Files to analyze:
    ${JSON.stringify(fileAnalysis.map(f => ({
      name: f.name,
      type: f.type,
      size: f.size,
      isEmpty: f.isEmpty,
      contentPreview: f.content ? f.content.substring(0, 500) : 'No content available'
    })), null, 2)}

    Provide a structured response with clear categories and actionable suggestions.`;

    const result = await model.generateContent(prompt);
    const analysis = result.response.text();

    res.json({
      success: true,
      folder: folderPath,
      totalItems: items.length,
      files: fileAnalysis.map(f => ({
        name: f.name,
        type: f.type,
        size: f.size,
        modified: f.modified,
        isEmpty: f.isEmpty,
        path: f.path
      })),
      aiAnalysis: analysis
    });

  } catch (error) {
    console.error('Analyze error:', error);
    res.status(500).json({ error: error.message || 'Failed to analyze files' });
  }
});

// Get summary of a single file using Gemini
router.post('/summarize', async (req, res) => {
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
      return res.status(400).json({ error: 'Path is a directory, not a file' });
    }

    let content = '';
    let isEmpty = false;

    // Try to read file content
    try {
      if (stats.size < 5 * 1024 * 1024) { // Less than 5MB
        content = await fs.readFile(fullPath, 'utf-8');
        isEmpty = content.trim().length === 0;
      } else {
        content = 'File too large to read';
      }
    } catch (err) {
      // Try reading as binary and just note it's binary
      content = 'Binary file or unable to read as text';
    }

    // Use Gemini to summarize
    const model = getGenAI().getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `Analyze this file and provide:
    1. What type of file it is
    2. A brief summary of its content (or note if it's empty)
    3. Key information or patterns found
    4. Suggestions for organization or improvements

    File: ${path.basename(fullPath)}
    File size: ${stats.size} bytes
    Last modified: ${stats.mtime}
    Content: ${isEmpty ? 'FILE IS EMPTY' : content.substring(0, 10000)}

    Provide a concise, helpful analysis.`;

    const result = await model.generateContent(prompt);
    const summary = result.response.text();

    res.json({
      success: true,
      file: {
        name: path.basename(fullPath),
        path: fullPath,
        size: stats.size,
        modified: stats.mtime,
        isEmpty: isEmpty
      },
      summary: summary
    });

  } catch (error) {
    console.error('Summarize error:', error);
    res.status(500).json({ error: error.message || 'Failed to summarize file' });
  }
});

module.exports = router;