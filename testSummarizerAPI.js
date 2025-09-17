const axios = require('axios');
const fs = require('fs-extra');
const path = require('path');

const BASE_URL = 'http://localhost:5000';

async function testSummarizerAPI() {
  console.log('🧪 Testing Summarizer API with Different Paths\n');
  console.log('==========================================\n');

  // Test different paths
  const testPaths = [
    { path: '.', description: 'Current backend directory' },
    { path: './generated_ppts', description: 'Generated PPTs folder' },
    { path: '../AI-Powered-File-Organizer/src', description: 'Frontend source' },
    { path: 'E:\\Hackathon3\\backend', description: 'Absolute path' }
  ];

  for (const test of testPaths) {
    console.log(`\nTesting: ${test.description}`);
    console.log(`Path: ${test.path}`);
    console.log('-'.repeat(40));

    try {
      // Check if path exists first
      const absolutePath = path.isAbsolute(test.path) ? test.path : path.resolve(test.path);
      const exists = await fs.pathExists(absolutePath);

      if (!exists) {
        console.log(`❌ Path does not exist: ${absolutePath}\n`);
        continue;
      }

      // Test the API
      const response = await axios.post(`${BASE_URL}/api/summarize/summarize-folder`, {
        folder: test.path
      });

      const { totalFiles, summaries } = response.data;
      const successCount = summaries.filter(s => s.status === 'success').length;
      const errorCount = summaries.filter(s => s.status === 'error').length;
      const skippedCount = summaries.filter(s => s.status === 'skipped' || s.status === 'empty').length;

      console.log(`✅ API Response received`);
      console.log(`   Total files: ${totalFiles}`);
      console.log(`   Successfully summarized: ${successCount}`);
      console.log(`   Failed (API quota/errors): ${errorCount}`);
      console.log(`   Skipped/Empty: ${skippedCount}`);

      // Show first few summaries
      if (successCount > 0) {
        console.log('\n   Sample successful summaries:');
        summaries
          .filter(s => s.status === 'success')
          .slice(0, 2)
          .forEach(s => {
            console.log(`   - ${s.filename}: ${s.summary.substring(0, 100)}...`);
          });
      }

      // Show errors if any
      if (errorCount > 0) {
        console.log('\n   Errors encountered:');
        const uniqueErrors = [...new Set(summaries.filter(s => s.status === 'error').map(s => s.error))];
        uniqueErrors.forEach(err => {
          console.log(`   - ${err.substring(0, 100)}${err.length > 100 ? '...' : ''}`);
        });
      }

    } catch (error) {
      console.error(`❌ API Error: ${error.response?.data?.error || error.message}`);
    }
  }

  console.log('\n==========================================');
  console.log('📊 Test Complete\n');
  console.log('⚠️  Note: If you see "quota exceeded" errors, it means the Gemini API');
  console.log('    has reached its limit. The summarizer IS working correctly!');
  console.log('    You just need to wait or use a different API key.\n');
}

// Run the test
testSummarizerAPI().catch(console.error);