const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

async function testAllEndpoints() {
  console.log('🧪 Testing All Backend Endpoints...\n');
  console.log('================================\n');

  const results = [];

  // Test 1: Chat endpoint
  try {
    console.log('1. Testing Chat API...');
    const chatResponse = await axios.post(`${BASE_URL}/api/chat`, {
      message: 'What is Node.js?'
    });
    console.log('✅ Chat API works!');
    console.log('   Response preview:', chatResponse.data.response.substring(0, 100) + '...\n');
    results.push({ endpoint: 'Chat', status: '✅ Success' });
  } catch (error) {
    console.error('❌ Chat API failed:', error.response?.data?.error || error.message);
    results.push({ endpoint: 'Chat', status: '❌ Failed' });
  }

  // Test 2: Custom PPT Generation
  try {
    console.log('2. Testing Custom PPT Generation...');
    const pptResponse = await axios.post(`${BASE_URL}/api/ppt/generate-custom-ppt`, {
      prompt: 'Create a 5-slide presentation about REST APIs',
      title: 'Understanding REST APIs'
    });
    console.log('✅ PPT Generation works!');
    console.log('   Filename:', pptResponse.data.filename);
    console.log('   Slides:', pptResponse.data.slides);
    console.log('   Download URL:', pptResponse.data.downloadUrl + '\n');
    results.push({ endpoint: 'PPT Generation', status: '✅ Success' });
  } catch (error) {
    console.error('❌ PPT Generation failed:', error.response?.data?.error || error.message);
    results.push({ endpoint: 'PPT Generation', status: '❌ Failed' });
  }

  // Test 3: List PPTs
  try {
    console.log('3. Testing List PPTs...');
    const listResponse = await axios.get(`${BASE_URL}/api/ppt/list`);
    console.log('✅ List PPTs works!');
    console.log('   Total files:', listResponse.data.files.length);
    if (listResponse.data.files.length > 0) {
      console.log('   Latest file:', listResponse.data.files[0].filename + '\n');
    }
    results.push({ endpoint: 'List PPTs', status: '✅ Success' });
  } catch (error) {
    console.error('❌ List PPTs failed:', error.response?.data?.error || error.message);
    results.push({ endpoint: 'List PPTs', status: '❌ Failed' });
  }

  // Test 4: Chat History
  try {
    console.log('4. Testing Chat History...');
    const historyResponse = await axios.get(`${BASE_URL}/api/chats`);
    console.log('✅ Chat History works!');
    console.log('   Total chats:', historyResponse.data.length + '\n');
    results.push({ endpoint: 'Chat History', status: '✅ Success' });
  } catch (error) {
    console.error('❌ Chat History failed:', error.response?.data?.error || error.message);
    results.push({ endpoint: 'Chat History', status: '❌ Failed' });
  }

  // Test 5: File Summarizer
  try {
    console.log('5. Testing File Summarizer...');
    const summaryResponse = await axios.post(`${BASE_URL}/api/summarize/summarize`, {
      filePath: 'E:\\Hackathon3\\backend\\server.js'
    });
    console.log('✅ File Summarizer works!');
    console.log('   Summary preview:', summaryResponse.data.summary.substring(0, 100) + '...\n');
    results.push({ endpoint: 'File Summarizer', status: '✅ Success' });
  } catch (error) {
    console.error('❌ File Summarizer failed:', error.response?.data?.error || error.message);
    results.push({ endpoint: 'File Summarizer', status: '❌ Failed' });
  }

  // Summary
  console.log('\n================================');
  console.log('📊 TEST SUMMARY\n');
  results.forEach(result => {
    console.log(`${result.status} ${result.endpoint}`);
  });

  const successCount = results.filter(r => r.status.includes('✅')).length;
  console.log(`\nTotal: ${successCount}/${results.length} endpoints working`);
}

// Run tests
testAllEndpoints().catch(console.error);