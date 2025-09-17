const axios = require('axios');
const path = require('path');
const fs = require('fs-extra');

const BASE_URL = 'http://localhost:5000';

async function testCustomFolderGeneration() {
  console.log('🧪 Testing Custom Folder PPT Generation\n');
  console.log('========================================\n');

  // Test 1: Generate PPT in custom folder
  try {
    console.log('1. Testing PPT generation in custom folder...');

    const customFolder = 'E:\\Hackathon3\\MyCustomPPTs';
    console.log('   Target folder:', customFolder);

    const response = await axios.post(`${BASE_URL}/api/ppt/generate-custom-ppt`, {
      prompt: 'Create a presentation about renewable energy sources',
      title: 'Renewable Energy',
      outputFileName: 'RenewableEnergy_2024',
      outputFolder: customFolder
    });

    console.log('✅ Custom folder generation successful!');
    console.log('   File saved to:', response.data.filepath);
    console.log('   Filename:', response.data.filename);
    console.log('   Slides:', response.data.slides);

    // Verify file exists
    if (await fs.pathExists(response.data.filepath)) {
      console.log('   ✓ File verified at custom location\n');
    }
  } catch (error) {
    console.error('❌ Custom folder test failed:', error.response?.data || error.message);
  }

  // Test 2: Generate in subfolder
  try {
    console.log('2. Testing PPT generation in nested subfolder...');

    const nestedFolder = 'E:\\Hackathon3\\Presentations\\Technical\\2024';
    console.log('   Target folder:', nestedFolder);

    const response = await axios.post(`${BASE_URL}/api/ppt/generate-custom-ppt`, {
      prompt: 'Create a technical presentation about microservices architecture',
      title: 'Microservices Architecture',
      outputFileName: 'Microservices_Guide',
      outputFolder: nestedFolder
    });

    console.log('✅ Nested folder generation successful!');
    console.log('   File saved to:', response.data.filepath);
    console.log('   Folder created automatically if it didn\'t exist\n');
  } catch (error) {
    console.error('❌ Nested folder test failed:', error.response?.data || error.message);
  }

  // Test 3: Different folders for different presentations
  try {
    console.log('3. Testing multiple presentations in different folders...');

    const folders = [
      { folder: 'E:\\Hackathon3\\BusinessPPTs', name: 'BusinessStrategy' },
      { folder: 'E:\\Hackathon3\\TechnicalPPTs', name: 'TechOverview' },
      { folder: 'E:\\Hackathon3\\TrainingPPTs', name: 'TrainingModule' }
    ];

    for (const config of folders) {
      const response = await axios.post(`${BASE_URL}/api/ppt/generate-custom-ppt`, {
        prompt: `Create a presentation for ${config.name}`,
        title: config.name,
        outputFileName: config.name,
        outputFolder: config.folder
      });

      console.log(`   ✓ Created ${config.name}.pptx in ${config.folder}`);
    }

    console.log('✅ All presentations created in their respective folders!\n');
  } catch (error) {
    console.error('❌ Multiple folders test failed:', error.response?.data || error.message);
  }

  // Test 4: Enhance PPT with custom output folder
  try {
    console.log('4. Testing PPT enhancement with custom output folder...');

    const enhanceResponse = await axios.post(`${BASE_URL}/api/ppt/enhance-ppt`, {
      inputFilePath: 'E:\\Hackathon3\\generated_ppts\\custom_presentation_1757782045845.pptx',
      outputFileName: 'Enhanced_Presentation',
      outputFolder: 'E:\\Hackathon3\\EnhancedPPTs',
      prompt: 'Enhance with more details and examples'
    });

    console.log('✅ Enhancement with custom folder successful!');
    console.log('   Enhanced file:', enhanceResponse.data.filepath);
  } catch (error) {
    console.error('❌ Enhancement test failed:', error.response?.data || error.message);
    console.log('   Note: Make sure input file exists');
  }

  console.log('\n========================================');
  console.log('📊 Custom Folder Test Complete\n');
}

// Run tests
testCustomFolderGeneration().catch(console.error);