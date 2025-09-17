const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

async function testPPTGeneration() {
  console.log('Testing PPT Generation API...\n');

  try {
    // Test custom PPT generation
    console.log('1. Testing custom PPT generation...');
    const response = await axios.post(`${BASE_URL}/api/ppt/generate-custom-ppt`, {
      prompt: 'Create a presentation about artificial intelligence and its impact on society',
      title: 'AI and Society'
    });

    console.log('✅ PPT Generation successful!');
    console.log('Response:', {
      success: response.data.success,
      filename: response.data.filename,
      slides: response.data.slides,
      message: response.data.message
    });

    // Test list endpoint
    console.log('\n2. Testing list generated PPTs...');
    const listResponse = await axios.get(`${BASE_URL}/api/ppt/list`);
    console.log('✅ List PPTs successful!');
    console.log('Files found:', listResponse.data.files.length);

  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
  }
}

// Run the test
testPPTGeneration();