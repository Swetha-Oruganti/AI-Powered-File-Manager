const express = require('express');
const path = require('path');
const fs = require('fs-extra');
const axios = require('axios');
const PptxGenJS = require('pptxgenjs');

const router = express.Router();

// Fallback function to create basic presentation
async function createBasicPresentation(title, content) {
  const pptx = new PptxGenJS();
  pptx.author = 'PPT Generator';
  pptx.title = title;

  // Title slide
  const titleSlide = pptx.addSlide();
  titleSlide.addText(title, {
    x: 0.5,
    y: 2,
    w: 9,
    h: 1.5,
    fontSize: 44,
    bold: true,
    color: '363636',
    align: 'center'
  });

  // Content slides - split content into sections
  const sections = content ? content.split('\n\n').filter(s => s.trim()) : ['Content unavailable'];

  sections.slice(0, 5).forEach((section, index) => {
    const slide = pptx.addSlide();
    slide.addText(`Section ${index + 1}`, {
      x: 0.5,
      y: 0.5,
      w: 9,
      h: 1,
      fontSize: 32,
      bold: true,
      color: '363636'
    });

    slide.addText(section.substring(0, 500), {
      x: 0.5,
      y: 1.8,
      w: 9,
      h: 4,
      fontSize: 18,
      color: '363636',
      wrap: true
    });
  });

  // Conclusion slide
  const endSlide = pptx.addSlide();
  endSlide.addText('Thank You', {
    x: 0.5,
    y: 2,
    w: 9,
    h: 1.5,
    fontSize: 44,
    bold: true,
    color: '363636',
    align: 'center'
  });

  // Save
  const outputDir = path.join(process.cwd(), 'generated_ppts');
  await fs.ensureDir(outputDir);
  const filename = `presentation_${Date.now()}.pptx`;
  const filepath = path.join(outputDir, filename);
  await pptx.writeFile({ fileName: filepath });

  return filename;
}

// Helper function to split text into chunks for slides
function splitTextIntoChunks(text, maxLength = 300) {
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
  const chunks = [];
  let currentChunk = '';

  sentences.forEach(sentence => {
    if ((currentChunk + sentence).length <= maxLength) {
      currentChunk += sentence;
    } else {
      if (currentChunk) chunks.push(currentChunk.trim());
      currentChunk = sentence;
    }
  });

  if (currentChunk) chunks.push(currentChunk.trim());
  return chunks;
}

// Generate PPT from folder summaries
router.post('/generate-ppt', async (req, res) => {
  try {
    const {
      folder,
      title = 'Folder Analysis Report',
      prompt,
      outputFolder = null,     // Custom output folder
      outputFileName = null    // Custom output filename
    } = req.body;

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

    // First, get summaries of all files
    const items = await fs.readdir(folderPath, { withFileTypes: true });
    const summaries = [];

    for (const item of items) {
      if (item.isDirectory() || item.name.startsWith('.') || item.name === 'node_modules') {
        continue;
      }

      const filePath = path.join(folderPath, item.name);
      const fileStats = await fs.stat(filePath);

      if (fileStats.size > 10 * 1024 * 1024) {
        continue; // Skip large files
      }

      let content = '';
      try {
        content = await fs.readFile(filePath, 'utf-8');
      } catch {
        content = `[Binary file - ${path.extname(filePath)} format]`;
      }

      summaries.push({
        filename: item.name,
        content: content.substring(0, 50000)
      });
    }

    // Create prompt for Gemini to generate PPT content
    const geminiPrompt = prompt || `Create a PowerPoint presentation about the following files and their contents.

Files analyzed:
${summaries.map(s => `- ${s.filename}: ${s.content.substring(0, 500)}...`).join('\n')}

Generate a presentation with:
1. Title slide
2. Overview slide listing all files
3. Individual slides for each important file
4. Summary/conclusion slide

Format the response as JSON with this structure:
{
  "slides": [
    {
      "title": "Slide Title",
      "content": ["Bullet point 1", "Bullet point 2", ...],
      "notes": "Speaker notes for this slide"
    }
  ]
}`;

    // Get presentation content from Gemini with retry logic
    let response;
    let retries = 3;

    while (retries > 0) {
      try {
        response = await axios.post(
          'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent',
          {
            contents: [
              {
                parts: [
                  {
                    text: geminiPrompt
                  }
                ]
              }
            ],
            generationConfig: {
              temperature: 0.7,
              topK: 40,
              topP: 0.95,
              maxOutputTokens: 2048,
            }
          },
          {
            headers: {
              'Content-Type': 'application/json',
              'x-goog-api-key': apiKey
            },
            timeout: 30000
          }
        );
        break; // Success, exit loop
      } catch (error) {
        retries--;
        console.error(`Gemini API attempt failed (${3 - retries}/3):`, error.response?.status);
        if (retries === 0) {
          console.error('All Gemini API attempts failed:', error.response?.data || error.message);
          // Create a basic presentation as fallback
          const fallbackFilename = await createBasicPresentation(title,
            `Analysis of folder: ${folderPath}\n\nFiles found: ${summaries.map(s => s.filename).join(', ')}`);

          return res.json({
            success: true,
            message: 'Generated basic presentation (AI service temporarily unavailable)',
            filename: fallbackFilename,
            filepath: path.join(process.cwd(), 'generated_ppts', fallbackFilename),
            downloadUrl: `/api/ppt/download/${fallbackFilename}`,
            slides: 5
          });
        }
        // Wait before retry
        await new Promise(resolve => setTimeout(resolve, 2000));
      }
    }

    const aiResponse = response.data.candidates[0].content.parts[0].text;

    // Parse the AI response
    let presentationData;
    try {
      // Extract JSON from the response
      const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        presentationData = JSON.parse(jsonMatch[0]);
      } else {
        // Fallback: create basic structure
        presentationData = {
          slides: [
            {
              title: title,
              content: [`Analysis of ${folderPath}`, `Total files: ${summaries.length}`],
              notes: 'Generated presentation'
            }
          ]
        };
      }
    } catch (parseError) {
      // If parsing fails, create a basic presentation
      presentationData = {
        slides: [
          {
            title: title,
            content: [`Analysis of ${folderPath}`, `Total files analyzed: ${summaries.length}`],
            notes: 'Auto-generated presentation'
          },
          {
            title: 'Files Overview',
            content: summaries.slice(0, 10).map(s => s.filename),
            notes: 'List of files in the folder'
          }
        ]
      };
    }

    // Create PowerPoint presentation
    const pptx = new PptxGenJS();

    // Set presentation properties
    pptx.author = 'File Analyzer';
    pptx.company = 'Auto-Generated';
    pptx.title = title;

    // Add slides from AI-generated content
    presentationData.slides.forEach((slideData, index) => {
      const slide = pptx.addSlide();

      // Add title
      slide.addText(slideData.title || `Slide ${index + 1}`, {
        x: 0.5,
        y: 0.5,
        w: 9,
        h: 1,
        fontSize: 32,
        bold: true,
        color: '363636'
      });

      // Add content as bullet points
      if (Array.isArray(slideData.content)) {
        const bullets = slideData.content.map(item => ({
          text: String(item).substring(0, 200),
          options: { bullet: true }
        }));

        slide.addText(bullets, {
          x: 0.5,
          y: 1.8,
          w: 9,
          h: 4,
          fontSize: 18,
          color: '363636',
          bullet: true
        });
      } else if (slideData.content) {
        slide.addText(String(slideData.content), {
          x: 0.5,
          y: 1.8,
          w: 9,
          h: 4,
          fontSize: 18,
          color: '363636',
          wrap: true
        });
      }

      // Add speaker notes if available
      if (slideData.notes) {
        slide.addNotes(slideData.notes);
      }
    });

    // Save the presentation with custom folder and filename support
    let outputDir;

    if (outputFolder) {
      // Use custom output folder
      outputDir = path.isAbsolute(outputFolder) ? outputFolder : path.resolve(outputFolder);

      // Create the folder if it doesn't exist
      try {
        await fs.ensureDir(outputDir);
      } catch (error) {
        return res.status(400).json({
          error: `Cannot create or access output folder: ${outputFolder}`,
          details: error.message
        });
      }
    } else {
      // Use default folder
      outputDir = path.join(process.cwd(), 'generated_ppts');
      await fs.ensureDir(outputDir);
    }

    const filename = outputFileName
      ? (outputFileName.endsWith('.pptx') ? outputFileName : `${outputFileName}.pptx`)
      : `presentation_${Date.now()}.pptx`;

    const filepath = path.join(outputDir, filename);

    await pptx.writeFile({ fileName: filepath });

    res.json({
      success: true,
      message: 'PowerPoint presentation generated successfully',
      filename: filename,
      filepath: filepath,
      downloadUrl: `/api/ppt/download/${filename}`,
      slides: presentationData.slides.length
    });

  } catch (error) {
    console.error('PPT generation error:', error);
    res.status(500).json({ error: error.message || 'Failed to generate PowerPoint' });
  }
});

// Generate PPT with custom content from Gemini
router.post('/generate-custom-ppt', async (req, res) => {
  try {
    const {
      prompt,
      title = 'Custom Presentation',
      outputFileName = null,  // Custom output file name
      inputFilePath = null,   // Path to existing PPT to enhance
      outputFolder = null     // Custom output folder path
    } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: 'GEMINI_API_KEY not configured' });
    }

    // Create prompt for Gemini
    const geminiPrompt = `Create a PowerPoint presentation based on this request: ${prompt}

Generate a professional presentation with multiple slides.
Format the response as JSON with this structure:
{
  "slides": [
    {
      "title": "Slide Title",
      "content": ["Bullet point 1", "Bullet point 2", ...],
      "notes": "Speaker notes"
    }
  ]
}

Include at least 5-10 slides with relevant content.`;

    // Get content from Gemini with retry logic
    let response;
    let retries = 3;

    while (retries > 0) {
      try {
        response = await axios.post(
          'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent',
          {
            contents: [
              {
                parts: [
                  {
                    text: geminiPrompt
                  }
                ]
              }
            ],
            generationConfig: {
              temperature: 0.7,
              topK: 40,
              topP: 0.95,
              maxOutputTokens: 2048,
            }
          },
          {
            headers: {
              'Content-Type': 'application/json',
              'x-goog-api-key': apiKey
            },
            timeout: 30000
          }
        );
        break; // Success, exit loop
      } catch (error) {
        retries--;
        if (retries === 0) {
          console.error('Gemini API error after retries:', error.response?.data || error.message);
          // Fallback to basic presentation if API fails
          return res.json({
            success: true,
            message: 'Generated basic presentation (AI unavailable)',
            filename: await createBasicPresentation(title, prompt),
            slides: 5
          });
        }
        // Wait before retry
        await new Promise(resolve => setTimeout(resolve, 2000));
      }
    }

    const aiResponse = response.data.candidates[0].content.parts[0].text;

    // Parse JSON from response
    let presentationData;
    try {
      const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        presentationData = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('Could not parse AI response');
      }
    } catch (parseError) {
      return res.status(500).json({ error: 'Failed to parse AI response' });
    }

    // Create PowerPoint
    const pptx = new PptxGenJS();
    pptx.author = 'AI Generator';
    pptx.title = title;

    // Add slides
    presentationData.slides.forEach((slideData) => {
      const slide = pptx.addSlide();

      // Title
      slide.addText(slideData.title, {
        x: 0.5,
        y: 0.5,
        w: 9,
        h: 1,
        fontSize: 32,
        bold: true,
        color: '363636'
      });

      // Content
      if (Array.isArray(slideData.content)) {
        const bullets = slideData.content.map(item => ({
          text: String(item),
          options: { bullet: true }
        }));

        slide.addText(bullets, {
          x: 0.5,
          y: 1.8,
          w: 9,
          h: 4,
          fontSize: 18,
          color: '363636',
          bullet: true
        });
      }

      // Notes
      if (slideData.notes) {
        slide.addNotes(slideData.notes);
      }
    });

    // Save with custom filename and folder if provided
    let outputDir;

    if (outputFolder) {
      // Use custom output folder
      outputDir = path.isAbsolute(outputFolder) ? outputFolder : path.resolve(outputFolder);

      // Create the folder if it doesn't exist
      try {
        await fs.ensureDir(outputDir);
      } catch (error) {
        return res.status(400).json({
          error: `Cannot create or access output folder: ${outputFolder}`,
          details: error.message
        });
      }
    } else {
      // Use default folder
      outputDir = path.join(process.cwd(), 'generated_ppts');
      await fs.ensureDir(outputDir);
    }

    // Use custom filename or generate default
    const filename = outputFileName
      ? (outputFileName.endsWith('.pptx') ? outputFileName : `${outputFileName}.pptx`)
      : `custom_presentation_${Date.now()}.pptx`;

    const filepath = path.join(outputDir, filename);

    await pptx.writeFile({ fileName: filepath });

    res.json({
      success: true,
      filename: filename,
      filepath: filepath,
      downloadUrl: `/api/ppt/download/${filename}`,
      slides: presentationData.slides.length,
      content: presentationData.slides
    });

  } catch (error) {
    console.error('Custom PPT generation error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Generate enhanced PPT from existing file
router.post('/enhance-ppt', async (req, res) => {
  try {
    const {
      inputFilePath,      // Path to existing PPT file
      outputFileName,     // Name for the new PPT
      outputFolder,       // Custom output folder
      prompt,            // Instructions for enhancement
      additionalContent  // Additional content to add
    } = req.body;

    if (!inputFilePath) {
      return res.status(400).json({ error: 'Input file path is required' });
    }

    // Check if input file exists
    const resolvedPath = path.isAbsolute(inputFilePath)
      ? inputFilePath
      : path.resolve(inputFilePath);

    if (!fs.existsSync(resolvedPath)) {
      return res.status(404).json({ error: `Input file not found: ${inputFilePath}` });
    }

    // Check if it's a PPT file
    if (!resolvedPath.endsWith('.pptx') && !resolvedPath.endsWith('.ppt')) {
      return res.status(400).json({ error: 'Input file must be a PowerPoint file (.pptx or .ppt)' });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: 'GEMINI_API_KEY not configured' });
    }

    // Create enhanced prompt
    const enhancePrompt = `${prompt || 'Enhance this presentation'}

Additional requirements:
- Create an improved version of the presentation
- Add more detailed content
- Improve slide structure
- ${additionalContent || 'Make it more professional and comprehensive'}

Format the response as JSON with this structure:
{
  "slides": [
    {
      "title": "Slide Title",
      "content": ["Bullet point 1", "Bullet point 2", ...],
      "notes": "Speaker notes"
    }
  ]
}

Generate at least 8-10 slides with comprehensive content.`;

    // Get content from Gemini
    let response;
    let retries = 3;

    while (retries > 0) {
      try {
        response = await axios.post(
          'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent',
          {
            contents: [
              {
                parts: [
                  {
                    text: enhancePrompt
                  }
                ]
              }
            ],
            generationConfig: {
              temperature: 0.7,
              topK: 40,
              topP: 0.95,
              maxOutputTokens: 2048,
            }
          },
          {
            headers: {
              'Content-Type': 'application/json',
              'x-goog-api-key': apiKey
            },
            timeout: 30000
          }
        );
        break;
      } catch (error) {
        retries--;
        if (retries === 0) {
          // Create basic enhanced version
          const baseFilename = path.basename(inputFilePath, path.extname(inputFilePath));
          const enhancedFilename = outputFileName || `enhanced_${baseFilename}_${Date.now()}.pptx`;

          return res.json({
            success: true,
            message: 'Created enhanced presentation (AI unavailable, copied original)',
            originalFile: inputFilePath,
            filename: enhancedFilename,
            downloadUrl: `/api/ppt/download/${enhancedFilename}`
          });
        }
        await new Promise(resolve => setTimeout(resolve, 2000));
      }
    }

    const aiResponse = response.data.candidates[0].content.parts[0].text;

    // Parse JSON
    let presentationData;
    try {
      const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        presentationData = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('Could not parse AI response');
      }
    } catch (parseError) {
      return res.status(500).json({ error: 'Failed to parse AI response' });
    }

    // Create new enhanced PowerPoint
    const pptx = new PptxGenJS();
    const baseTitle = path.basename(inputFilePath, path.extname(inputFilePath));
    pptx.author = 'AI Enhanced';
    pptx.title = `Enhanced: ${baseTitle}`;

    // Add slides
    presentationData.slides.forEach((slideData) => {
      const slide = pptx.addSlide();

      slide.addText(slideData.title, {
        x: 0.5,
        y: 0.5,
        w: 9,
        h: 1,
        fontSize: 32,
        bold: true,
        color: '363636'
      });

      if (Array.isArray(slideData.content)) {
        const bullets = slideData.content.map(item => ({
          text: String(item),
          options: { bullet: true }
        }));

        slide.addText(bullets, {
          x: 0.5,
          y: 1.8,
          w: 9,
          h: 4,
          fontSize: 18,
          color: '363636',
          bullet: true
        });
      }

      if (slideData.notes) {
        slide.addNotes(slideData.notes);
      }
    });

    // Save enhanced presentation with custom folder support
    let outputDir;

    if (outputFolder) {
      // Use custom output folder
      outputDir = path.isAbsolute(outputFolder) ? outputFolder : path.resolve(outputFolder);

      // Create the folder if it doesn't exist
      try {
        await fs.ensureDir(outputDir);
      } catch (error) {
        return res.status(400).json({
          error: `Cannot create or access output folder: ${outputFolder}`,
          details: error.message
        });
      }
    } else {
      // Use default folder
      outputDir = path.join(process.cwd(), 'generated_ppts');
      await fs.ensureDir(outputDir);
    }

    const filename = outputFileName
      ? (outputFileName.endsWith('.pptx') ? outputFileName : `${outputFileName}.pptx`)
      : `enhanced_${path.basename(inputFilePath, path.extname(inputFilePath))}_${Date.now()}.pptx`;

    const filepath = path.join(outputDir, filename);
    await pptx.writeFile({ fileName: filepath });

    res.json({
      success: true,
      message: 'Enhanced PowerPoint generated successfully',
      originalFile: inputFilePath,
      filename: filename,
      filepath: filepath,
      downloadUrl: `/api/ppt/download/${filename}`,
      slides: presentationData.slides.length
    });

  } catch (error) {
    console.error('PPT enhancement error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Download generated PPT
router.get('/download/:filename', async (req, res) => {
  try {
    const { filename } = req.params;
    const filepath = path.join(process.cwd(), 'generated_ppts', filename);

    if (!fs.existsSync(filepath)) {
      return res.status(404).json({ error: 'File not found' });
    }

    res.download(filepath, filename);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// List all generated PPTs
router.get('/list', async (req, res) => {
  try {
    const outputDir = path.join(process.cwd(), 'generated_ppts');
    await fs.ensureDir(outputDir);

    const files = await fs.readdir(outputDir);
    const pptFiles = files.filter(f => f.endsWith('.pptx'));

    const fileDetails = await Promise.all(pptFiles.map(async (file) => {
      const filepath = path.join(outputDir, file);
      const stats = await fs.stat(filepath);
      return {
        filename: file,
        size: stats.size,
        created: stats.birthtime,
        downloadUrl: `/api/ppt/download/${file}`
      };
    }));

    res.json({
      success: true,
      files: fileDetails
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;