import { GoogleGenerativeAI } from '@google/generative-ai';

class GeminiClient {
  constructor(apiKey) {
    if (!apiKey) {
      throw new Error('Gemini API key is required');
    }
    this.genAI = new GoogleGenerativeAI(apiKey);
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-pro' });
  }

  async generateContent(prompt) {
    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Error generating content from Gemini:', error);
      throw error;
    }
  }

  async generatePresentationContent(topic, slideCount = 5) {
    const prompt = `Create a presentation about "${topic}" with ${slideCount} slides.
    For each slide, provide:
    1. A clear title
    2. 3-5 bullet points with concise, informative content
    3. A brief speaker note

    Format the response as JSON with the following structure:
    {
      "title": "Presentation Title",
      "slides": [
        {
          "title": "Slide Title",
          "bullets": ["Point 1", "Point 2", "Point 3"],
          "notes": "Speaker notes for this slide"
        }
      ]
    }

    Make sure the content is well-structured, informative, and suitable for a professional presentation.`;

    try {
      const content = await this.generateContent(prompt);
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      throw new Error('Could not parse presentation content as JSON');
    } catch (error) {
      console.error('Error generating presentation content:', error);
      throw error;
    }
  }
}

export default GeminiClient;