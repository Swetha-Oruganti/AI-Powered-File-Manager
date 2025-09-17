import dotenv from 'dotenv';
import readline from 'readline';
import GeminiClient from './geminiClient.js';
import PPTGenerator from './pptGenerator.js';

dotenv.config();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const question = (query) => new Promise((resolve) => rl.question(query, resolve));

async function main() {
  try {
    console.log('=== Gemini to PowerPoint Generator ===\n');

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error('Please set GEMINI_API_KEY in your .env file');
      process.exit(1);
    }

    const geminiClient = new GeminiClient(apiKey);
    const pptGenerator = new PPTGenerator();

    const topic = await question('Enter the topic for your presentation: ');

    const slideCountStr = await question('How many slides do you want? (default: 5): ');
    const slideCount = parseInt(slideCountStr) || 5;

    console.log(`\nGenerating content for "${topic}" with ${slideCount} slides...`);

    const presentationContent = await geminiClient.generatePresentationContent(topic, slideCount);

    console.log('\nPresentation content generated successfully!');
    console.log(`Title: ${presentationContent.title}`);
    console.log(`Number of slides: ${presentationContent.slides.length}`);

    console.log('\nCreating PowerPoint presentation...');

    const filepath = await pptGenerator.generateFromContent(presentationContent);

    console.log(`\nPresentation created successfully!`);
    console.log(`File saved at: ${filepath}`);

    const showContent = await question('\nWould you like to see the generated content? (y/n): ');

    if (showContent.toLowerCase() === 'y') {
      console.log('\n--- Generated Content ---');
      console.log(JSON.stringify(presentationContent, null, 2));
    }

  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    rl.close();
  }
}

async function generateCustomPresentation(topic, slideCount = 5) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY not found in environment variables');
    }

    const geminiClient = new GeminiClient(apiKey);
    const pptGenerator = new PPTGenerator();

    console.log(`Generating presentation for: ${topic}`);

    const presentationContent = await geminiClient.generatePresentationContent(topic, slideCount);

    const filepath = await pptGenerator.generateFromContent(presentationContent);

    return {
      success: true,
      filepath,
      content: presentationContent
    };

  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}

if (process.argv[1] === import.meta.url.replace('file:///', '').replace('file://', '')) {
  main();
}

export { generateCustomPresentation, GeminiClient, PPTGenerator };