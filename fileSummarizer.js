const express = require('express');
const path = require('path');
const fs = require('fs-extra');
const axios = require('axios');

const router = express.Router();

// Read file content - attempts to read as text, falls back to binary description
async function readFileContent(filepath, fileStats) {
  try {
    // Try to read as text first
    const content = await fs.readFile(filepath, 'utf-8');
    return content;
  } catch (error) {
    // If text reading fails, provide binary file info
    const ext = path.extname(filepath).toLowerCase();
    return `[Binary file - Extension: ${ext || 'none'}, Size: ${fileStats.size} bytes]`;
  }
}

// Summarize each file in a folder individually
router.post('/summarize-folder', async (req, res) => {
  try {
    const { folder } = req.body;

    if (!folder) {
      return res.status(400).json({ error: 'Folder path is required' });
    }

    const folderPath = path.isAbsolute(folder) ? folder : path.resolve(folder);

    if (!fs.existsSync(folderPath)) {
      return res.status(404).json({ error: 'Folder not found' });
    }

    const stats = await fs.stat(folderPath);
    if (!stats.isDirectory()) {
      return res.status(400).json({ error: 'Path is not a directory' });
    }

    // Get API key
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: 'GEMINI_API_KEY not configured' });
    }

    // Read all items in the folder
    const items = await fs.readdir(folderPath, { withFileTypes: true });

    // Process each file
    const summaries = [];

    for (const item of items) {
      // Skip directories and node_modules
      if (item.isDirectory() || item.name === 'node_modules' || item.name.startsWith('.')) {
        continue;
      }

      const filePath = path.join(folderPath, item.name);

      try {
        const fileStats = await fs.stat(filePath);

        // Skip files larger than 10MB
        if (fileStats.size > 10 * 1024 * 1024) {
          summaries.push({
            filename: item.name,
            path: filePath,
            size: fileStats.size,
            status: 'skipped',
            reason: 'File too large (>10MB)'
          });
          continue;
        }

        // Read file content (text or binary description)
        const content = await readFileContent(filePath, fileStats);

        if (content.trim().length === 0) {
          summaries.push({
            filename: item.name,
            path: filePath,
            size: fileStats.size,
            status: 'empty',
            summary: 'File is empty'
          });
          continue;
        }

        // Prepare prompt for Gemini
        const prompt = `Analyze and summarize this file in 2-3 sentences. Focus on what it does and its purpose.

Filename: ${item.name}
File Type: ${path.extname(item.name) || 'no extension'}
Size: ${fileStats.size} bytes
Content:
${content.substring(0, 100000)}

Provide a concise summary. If it's a binary file, describe what type of file it likely is based on the extension and any available information.`;

        try {
          // Call Gemini API
          const response = await axios.post(
            'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent',
            {
              contents: [
                {
                  parts: [
                    {
                      text: prompt
                    }
                  ]
                }
              ]
            },
            {
              headers: {
                'Content-Type': 'application/json',
                'X-goog-api-key': apiKey
              },
              timeout: 10000 // 10 second timeout per file
            }
          );

          const summary = response.data.candidates[0].content.parts[0].text;

          summaries.push({
            filename: item.name,
            path: filePath,
            size: fileStats.size,
            fileType: path.extname(item.name) || 'no extension',
            status: 'success',
            summary: summary.trim()
          });

        } catch (aiError) {
          console.error(`AI error for ${item.name}:`, aiError.message);
          summaries.push({
            filename: item.name,
            path: filePath,
            size: fileStats.size,
            status: 'error',
            error: aiError.response?.data?.error?.message || aiError.message
          });
        }

      } catch (fileError) {
        summaries.push({
          filename: item.name,
          path: filePath,
          status: 'error',
          error: fileError.message
        });
      }
    }

    // Return raw JSON with all summaries
    res.json({
      folder: folderPath,
      totalFiles: summaries.length,
      summaries: summaries
    });

  } catch (error) {
    console.error('Summarize folder error:', error);
    res.status(500).json({ error: error.message || 'Failed to summarize folder' });
  }
});

// Summarize files in a folder recursively
router.post('/summarize-folder-recursive', async (req, res) => {
  try {
    const { folder, maxDepth = 3 } = req.body;

    if (!folder) {
      return res.status(400).json({ error: 'Folder path is required' });
    }

    const folderPath = path.isAbsolute(folder) ? folder : path.resolve(folder);

    if (!fs.existsSync(folderPath)) {
      return res.status(404).json({ error: 'Folder not found' });
    }

    // Get API key
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: 'GEMINI_API_KEY not configured' });
    }

    const summaries = [];

    // Recursive function to process directories
    async function processDirectory(dirPath, currentDepth = 0) {
      if (currentDepth >= maxDepth) return;

      const items = await fs.readdir(dirPath, { withFileTypes: true });

      for (const item of items) {
        const fullPath = path.join(dirPath, item.name);
        const relativePath = path.relative(folderPath, fullPath);

        // Skip node_modules and hidden files
        if (item.name === 'node_modules' || item.name.startsWith('.')) {
          continue;
        }

        if (item.isDirectory()) {
          // Recursively process subdirectory
          await processDirectory(fullPath, currentDepth + 1);
        } else {
          // Process file
          try {
            const fileStats = await fs.stat(fullPath);

            // Skip large files
            if (fileStats.size > 10 * 1024 * 1024) {
              summaries.push({
                filename: item.name,
                relativePath: relativePath,
                size: fileStats.size,
                status: 'skipped',
                reason: 'File too large (>10MB)'
              });
              continue;
            }

            // Read file content (text or binary description)
            const content = await readFileContent(fullPath, fileStats);

            if (content.trim().length === 0) {
              summaries.push({
                filename: item.name,
                relativePath: relativePath,
                size: fileStats.size,
                status: 'empty',
                summary: 'File is empty'
              });
              continue;
            }

            // Prepare prompt for Gemini
            const prompt = `Analyze and summarize this file in 2-3 sentences.

File: ${relativePath}
File Type: ${path.extname(item.name) || 'no extension'}
Size: ${fileStats.size} bytes
Content:
${content.substring(0, 100000)}

Provide a concise summary. If it's a binary file, describe what type of file it likely is based on the extension and any available information.`;

            try {
              // Call Gemini API
              const response = await axios.post(
                'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent',
                {
                  contents: [
                    {
                      parts: [
                        {
                          text: prompt
                        }
                      ]
                    }
                  ]
                },
                {
                  headers: {
                    'Content-Type': 'application/json',
                    'X-goog-api-key': apiKey
                  },
                  timeout: 10000
                }
              );

              const summary = response.data.candidates[0].content.parts[0].text;

              summaries.push({
                filename: item.name,
                relativePath: relativePath,
                size: fileStats.size,
                fileType: path.extname(item.name) || 'no extension',
                status: 'success',
                summary: summary.trim()
              });

            } catch (aiError) {
              console.error(`AI error for ${relativePath}:`, aiError.message);
              summaries.push({
                filename: item.name,
                relativePath: relativePath,
                size: fileStats.size,
                status: 'error',
                error: 'AI summarization failed'
              });
            }

          } catch (fileError) {
            summaries.push({
              filename: item.name,
              relativePath: relativePath,
              status: 'error',
              error: fileError.message
            });
          }
        }
      }
    }

    // Start processing from root folder
    await processDirectory(folderPath);

    // Return raw JSON
    res.json({
      folder: folderPath,
      maxDepth: maxDepth,
      totalFiles: summaries.length,
      summaries: summaries
    });

  } catch (error) {
    console.error('Recursive summarize error:', error);
    res.status(500).json({ error: error.message || 'Failed to summarize folder recursively' });
  }
});

// Summarize ALL files including binaries with base64 encoding for images
router.post('/summarize-all-files', async (req, res) => {
  try {
    const { folder } = req.body;

    if (!folder) {
      return res.status(400).json({ error: 'Folder path is required' });
    }

    const folderPath = path.isAbsolute(folder) ? folder : path.resolve(folder);

    if (!fs.existsSync(folderPath)) {
      return res.status(404).json({ error: 'Folder not found' });
    }

    // Get API key
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: 'GEMINI_API_KEY not configured' });
    }

    const items = await fs.readdir(folderPath, { withFileTypes: true });
    const summaries = [];

    for (const item of items) {
      // Skip directories and hidden files
      if (item.isDirectory() || item.name.startsWith('.')) {
        continue;
      }

      const filePath = path.join(folderPath, item.name);

      try {
        const fileStats = await fs.stat(filePath);
        const ext = path.extname(item.name).toLowerCase();

        // Skip very large files (>50MB)
        if (fileStats.size > 50 * 1024 * 1024) {
          summaries.push({
            filename: item.name,
            path: filePath,
            size: fileStats.size,
            fileType: ext,
            status: 'skipped',
            reason: 'File too large (>50MB)'
          });
          continue;
        }

        let content = '';
        let fileInfo = '';

        // Handle different file types
        const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.svg', '.webp'];
        const textExtensions = ['.txt', '.md', '.js', '.json', '.html', '.css', '.py', '.java', '.cpp', '.c', '.h', '.xml', '.yaml', '.yml', '.env', '.log', '.csv', '.sql', '.sh', '.bat', '.jsx', '.ts', '.tsx'];

        if (imageExtensions.includes(ext)) {
          // For images, read as base64
          const base64 = await fs.readFile(filePath, 'base64');
          fileInfo = `Image file (${ext}), Size: ${fileStats.size} bytes`;
          content = `[Base64 encoded image data - ${base64.length} characters]`;
        } else if (textExtensions.includes(ext) || !ext) {
          // Try reading as text
          try {
            content = await fs.readFile(filePath, 'utf-8');
            fileInfo = `Text file (${ext || 'no extension'}), Size: ${fileStats.size} bytes`;
          } catch {
            content = `[Binary file - cannot read as text]`;
            fileInfo = `Binary file (${ext}), Size: ${fileStats.size} bytes`;
          }
        } else {
          // For other binary files, just provide metadata
          content = `[Binary file - ${ext} format]`;
          fileInfo = `Binary file (${ext}), Size: ${fileStats.size} bytes`;
        }

        // Prepare prompt
        const prompt = `Analyze this file and provide a summary:

Filename: ${item.name}
${fileInfo}
Content Preview:
${content.substring(0, 100000)}

Provide a 2-3 sentence summary describing:
1. What type of file this is
2. Its purpose or content
3. Any notable characteristics`;

        try {
          const response = await axios.post(
            'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent',
            {
              contents: [
                {
                  parts: [
                    {
                      text: prompt
                    }
                  ]
                }
              ]
            },
            {
              headers: {
                'Content-Type': 'application/json',
                'X-goog-api-key': apiKey
              },
              timeout: 15000
            }
          );

          summaries.push({
            filename: item.name,
            path: filePath,
            size: fileStats.size,
            fileType: ext || 'no extension',
            status: 'success',
            summary: response.data.candidates[0].content.parts[0].text.trim()
          });

        } catch (aiError) {
          summaries.push({
            filename: item.name,
            path: filePath,
            size: fileStats.size,
            fileType: ext,
            status: 'error',
            error: 'AI processing failed'
          });
        }

      } catch (fileError) {
        summaries.push({
          filename: item.name,
          status: 'error',
          error: fileError.message
        });
      }
    }

    res.json({
      folder: folderPath,
      totalFiles: summaries.length,
      processedAll: true,
      summaries: summaries
    });

  } catch (error) {
    console.error('Summarize all files error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;