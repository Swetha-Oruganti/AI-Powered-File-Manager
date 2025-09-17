import PptxGenJS from 'pptxgenjs';
import fs from 'fs/promises';
import path from 'path';

class PPTGenerator {
  constructor() {
    this.pptx = new PptxGenJS();
    this.setupPresentation();
  }

  setupPresentation() {
    this.pptx.author = 'Gemini PPT Generator';
    this.pptx.company = 'AI Generated';
    this.pptx.subject = 'Presentation';
    this.pptx.title = 'Generated Presentation';

    this.pptx.defineLayout({
      name: 'CUSTOM_16x9',
      width: 10,
      height: 5.625
    });
    this.pptx.layout = 'CUSTOM_16x9';
  }

  addTitleSlide(title, subtitle = '') {
    const slide = this.pptx.addSlide();

    slide.background = { color: '2E4053' };

    slide.addText(title, {
      x: 0.5,
      y: 2,
      w: 9,
      h: 1,
      fontSize: 44,
      bold: true,
      color: 'FFFFFF',
      align: 'center'
    });

    if (subtitle) {
      slide.addText(subtitle, {
        x: 0.5,
        y: 3.2,
        w: 9,
        h: 0.5,
        fontSize: 24,
        color: 'D5DBDB',
        align: 'center'
      });
    }
  }

  addContentSlide(title, bullets, notes = '') {
    const slide = this.pptx.addSlide();

    slide.background = { color: 'FFFFFF' };

    slide.addText(title, {
      x: 0.5,
      y: 0.5,
      w: 9,
      h: 1,
      fontSize: 32,
      bold: true,
      color: '2E4053',
      align: 'left'
    });

    const bulletPoints = bullets.map(bullet => ({
      text: bullet,
      options: { bullet: true, indentLevel: 0 }
    }));

    slide.addText(bulletPoints, {
      x: 0.5,
      y: 1.8,
      w: 9,
      h: 3,
      fontSize: 18,
      color: '34495E',
      lineSpacing: 36,
      bullet: { type: 'number' }
    });

    if (notes) {
      slide.notes = notes;
    }
  }

  addEndSlide(text = 'Thank You!', subtext = 'Questions?') {
    const slide = this.pptx.addSlide();

    slide.background = { color: '2E4053' };

    slide.addText(text, {
      x: 0.5,
      y: 2,
      w: 9,
      h: 1,
      fontSize: 48,
      bold: true,
      color: 'FFFFFF',
      align: 'center'
    });

    slide.addText(subtext, {
      x: 0.5,
      y: 3.2,
      w: 9,
      h: 0.5,
      fontSize: 24,
      color: 'D5DBDB',
      align: 'center'
    });
  }

  async generateFromContent(presentationData, outputPath = './output') {
    try {
      this.pptx = new PptxGenJS();
      this.setupPresentation();

      this.pptx.title = presentationData.title || 'Generated Presentation';

      this.addTitleSlide(
        presentationData.title || 'Presentation',
        `Generated on ${new Date().toLocaleDateString()}`
      );

      if (presentationData.slides && Array.isArray(presentationData.slides)) {
        presentationData.slides.forEach(slide => {
          this.addContentSlide(
            slide.title || 'Slide',
            slide.bullets || ['Content'],
            slide.notes || ''
          );
        });
      }

      this.addEndSlide();

      await fs.mkdir(outputPath, { recursive: true });

      const filename = `presentation_${Date.now()}.pptx`;
      const filepath = path.join(outputPath, filename);

      await this.pptx.writeFile({ fileName: filepath });

      console.log(`Presentation saved to: ${filepath}`);
      return filepath;

    } catch (error) {
      console.error('Error generating PowerPoint:', error);
      throw error;
    }
  }

  async generateSimplePresentation(title, slides, outputPath = './output') {
    const presentationData = {
      title,
      slides: slides.map(slide => ({
        title: slide.title || 'Slide',
        bullets: slide.content || slide.bullets || ['Content'],
        notes: slide.notes || ''
      }))
    };

    return this.generateFromContent(presentationData, outputPath);
  }
}

export default PPTGenerator;