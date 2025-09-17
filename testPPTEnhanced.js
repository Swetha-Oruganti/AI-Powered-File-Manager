const axios = require('axios');
const path = require('path');

const BASE_URL = 'http://localhost:5000';

async function testEnhancedPPTGeneration() {
  console.log('🧪 Testing Enhanced PPT Generation Features\n');
  console.log('==========================================\n');

  // Test 1: Generate PPT with custom filename
  try {
    console.log('1. Testing custom filename generation...');
    const response = await axios.post(`${BASE_URL}/api/ppt/generate-custom-ppt`, {
      prompt: 'Create a presentation about blockchain technology',
      title: 'Blockchain Fundamentals',
      outputFileName: 'MyBlockchainPresentation'  // Custom filename
    });

    console.log('✅ Custom filename generation successful!');
    console.log('   Filename:', response.data.filename);
    console.log('   Slides:', response.data.slides);
    console.log('   Download:', response.data.downloadUrl);
    console.log();
  } catch (error) {
    console.error('❌ Custom filename test failed:', error.response?.data || error.message);
  }

  // Test 2: Enhance existing PPT
  try {
    console.log('2. Testing PPT enhancement from existing file...');

    // First, let's assume we have a PPT file
    const existingPPTPath = 'E:\\Hackathon3\\backend\\generated_ppts\\custom_presentation_1757782045845.pptx';

    const response = await axios.post(`${BASE_URL}/api/ppt/enhance-ppt`, {
      inputFilePath: existingPPTPath,
      outputFileName: 'EnhancedVersion',
      prompt: 'Enhance this presentation with more detailed technical content',
      additionalContent: 'Add real-world examples and case studies'
    });

    console.log('✅ PPT enhancement successful!');
    console.log('   Original:', response.data.originalFile);
    console.log('   Enhanced:', response.data.filename);
    console.log('   Slides:', response.data.slides);
    console.log('   Download:', response.data.downloadUrl);
    console.log();
  } catch (error) {
    console.error('❌ PPT enhancement failed:', error.response?.data || error.message);
    console.log('   Note: Make sure the input file path exists\n');
  }

  // Test 3: Generate with both input and output paths
  try {
    console.log('3. Testing complete custom generation...');
    const response = await axios.post(`${BASE_URL}/api/ppt/generate-custom-ppt`, {
      prompt: 'Create a comprehensive presentation about cybersecurity best practices for enterprises',
      title: 'Enterprise Cybersecurity',
      outputFileName: 'CyberSecurity_2024_Final'
    });

    console.log('✅ Complete custom generation successful!');
    console.log('   Output file:', response.data.filename);
    console.log('   Full path:', response.data.filepath);
    console.log();
  } catch (error) {
    console.error('❌ Complete custom generation failed:', error.response?.data || error.message);
  }

  console.log('==========================================');
  console.log('📊 Test Summary Complete\n');
}

// Run tests
testEnhancedPPTGeneration().catch(console.error);