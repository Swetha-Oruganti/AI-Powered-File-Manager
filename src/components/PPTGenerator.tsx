import React, { useState } from 'react';
import {
  Presentation,
  Plus,
  Trash2,
  Download,
  Loader,
  Sparkles,
  FileText,
  Image as ImageIcon,
  List,
  ChevronUp,
  ChevronDown,
  Save
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

interface Slide {
  id: string;
  title: string;
  content: string;
  type: 'title' | 'content' | 'bullet' | 'image';
  order: number;
}

const PPTGenerator: React.FC = () => {
  const [slides, setSlides] = useState<Slide[]>([
    {
      id: '1',
      title: 'Presentation Title',
      content: 'Add your presentation subtitle here',
      type: 'title',
      order: 0
    }
  ]);
  const [activeSlide, setActiveSlide] = useState<string>('1');
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [presentationTitle, setPresentationTitle] = useState('My Presentation');

  const addSlide = (type: Slide['type'] = 'content') => {
    const newSlide: Slide = {
      id: Math.random().toString(36).substring(7),
      title: type === 'title' ? 'Slide Title' : 'New Slide',
      content: type === 'bullet' ? '• Point 1\n• Point 2\n• Point 3' : 'Add your content here',
      type,
      order: slides.length
    };
    setSlides([...slides, newSlide]);
    setActiveSlide(newSlide.id);
  };

  const updateSlide = (id: string, updates: Partial<Slide>) => {
    setSlides(slides.map(slide =>
      slide.id === id ? { ...slide, ...updates } : slide
    ));
  };

  const deleteSlide = (id: string) => {
    if (slides.length > 1) {
      const newSlides = slides.filter(slide => slide.id !== id);
      setSlides(newSlides);
      if (activeSlide === id) {
        setActiveSlide(newSlides[0].id);
      }
    } else {
      toast.error('Cannot delete the last slide');
    }
  };

  const moveSlide = (id: string, direction: 'up' | 'down') => {
    const index = slides.findIndex(slide => slide.id === id);
    if (
      (direction === 'up' && index > 0) ||
      (direction === 'down' && index < slides.length - 1)
    ) {
      const newSlides = [...slides];
      const newIndex = direction === 'up' ? index - 1 : index + 1;
      [newSlides[index], newSlides[newIndex]] = [newSlides[newIndex], newSlides[index]];
      setSlides(newSlides.map((slide, i) => ({ ...slide, order: i })));
    }
  };

  const generateWithAI = async () => {
    if (!aiPrompt.trim()) {
      toast.error('Please enter a topic for AI generation');
      return;
    }

    setIsGenerating(true);
    try {
      const response = await axios.post('http://localhost:5000/api/chat', {
        message: `Create a presentation outline with 5 slides about: ${aiPrompt}. Format each slide as: Slide [number]: [title] - [content with bullet points if applicable]`
      });

      // Parse AI response and create slides
      const aiContent = response.data.response;
      const slideMatches = aiContent.match(/Slide \d+:.*?(?=Slide \d+:|$)/gs);

      if (slideMatches) {
        const newSlides: Slide[] = slideMatches.map((match, index) => {
          const titleMatch = match.match(/Slide \d+:\s*([^-\n]+)/);
          const contentMatch = match.match(/Slide \d+:.*?-\s*([\s\S]+)/);

          return {
            id: Math.random().toString(36).substring(7),
            title: titleMatch ? titleMatch[1].trim() : `Slide ${index + 1}`,
            content: contentMatch ? contentMatch[1].trim() : 'Content',
            type: index === 0 ? 'title' : 'bullet',
            order: index
          };
        });

        setSlides(newSlides);
        setPresentationTitle(aiPrompt);
        toast.success('Presentation generated successfully!');
      }
    } catch (error) {
      console.error('AI generation error:', error);
      toast.error('Failed to generate presentation');
    } finally {
      setIsGenerating(false);
    }
  };

  const generatePPT = async () => {
    try {
      const response = await axios.post('http://localhost:5000/api/ppt/generate', {
        title: presentationTitle,
        slides: slides.map(slide => ({
          title: slide.title,
          content: slide.content,
          type: slide.type
        }))
      });

      if (response.data.filePath) {
        // Download the generated file
        window.open(`http://localhost:5000${response.data.filePath}`, '_blank');
        toast.success('Presentation generated and downloading!');
      }
    } catch (error) {
      console.error('PPT generation error:', error);
      toast.error('Failed to generate PowerPoint file');
    }
  };

  const currentSlide = slides.find(slide => slide.id === activeSlide);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Presentation className="w-6 h-6 text-purple-500" />
          <h2 className="text-xl font-semibold">PowerPoint Generator</h2>
        </div>
        <button
          onClick={generatePPT}
          className="flex items-center space-x-2 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
        >
          <Download className="w-4 h-4" />
          <span>Export PPT</span>
        </button>
      </div>

      {/* AI Generation */}
      <div className="mb-6 p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-200">
        <div className="flex items-start space-x-3">
          <Sparkles className="w-5 h-5 text-purple-500 mt-1" />
          <div className="flex-1">
            <h3 className="font-medium text-gray-900 mb-2">Generate with AI</h3>
            <div className="flex space-x-2">
              <input
                type="text"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="Enter presentation topic (e.g., 'Climate Change Solutions')"
                className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <button
                onClick={generateWithAI}
                disabled={isGenerating}
                className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 disabled:bg-gray-300 transition-colors"
              >
                {isGenerating ? (
                  <Loader className="w-5 h-5 animate-spin" />
                ) : (
                  'Generate'
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Slide List */}
        <div className="col-span-1">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium text-gray-700">Slides</h3>
            <div className="flex space-x-1">
              <button
                onClick={() => addSlide('content')}
                className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                title="Add content slide"
              >
                <FileText className="w-4 h-4 text-gray-600" />
              </button>
              <button
                onClick={() => addSlide('bullet')}
                className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                title="Add bullet points slide"
              >
                <List className="w-4 h-4 text-gray-600" />
              </button>
              <button
                onClick={() => addSlide('title')}
                className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                title="Add title slide"
              >
                <Plus className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>

          <div className="space-y-2 max-h-96 overflow-y-auto">
            {slides.map((slide, index) => (
              <div
                key={slide.id}
                onClick={() => setActiveSlide(slide.id)}
                className={`p-3 rounded-lg cursor-pointer transition-all ${
                  activeSlide === slide.id
                    ? 'bg-purple-50 border border-purple-300'
                    : 'bg-gray-50 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-gray-500">Slide {index + 1}</span>
                  <div className="flex space-x-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        moveSlide(slide.id, 'up');
                      }}
                      className="p-0.5 hover:bg-gray-200 rounded"
                      disabled={index === 0}
                    >
                      <ChevronUp className="w-3 h-3" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        moveSlide(slide.id, 'down');
                      }}
                      className="p-0.5 hover:bg-gray-200 rounded"
                      disabled={index === slides.length - 1}
                    >
                      <ChevronDown className="w-3 h-3" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteSlide(slide.id);
                      }}
                      className="p-0.5 hover:bg-red-100 rounded"
                    >
                      <Trash2 className="w-3 h-3 text-red-500" />
                    </button>
                  </div>
                </div>
                <p className="text-sm font-medium text-gray-900 truncate">{slide.title}</p>
                <p className="text-xs text-gray-500 truncate">{slide.type}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Slide Editor */}
        <div className="col-span-2">
          {currentSlide && (
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Slide Title
                </label>
                <input
                  type="text"
                  value={currentSlide.title}
                  onChange={(e) => updateSlide(currentSlide.id, { title: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Slide Type
                </label>
                <select
                  value={currentSlide.type}
                  onChange={(e) => updateSlide(currentSlide.id, { type: e.target.value as Slide['type'] })}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="title">Title Slide</option>
                  <option value="content">Content Slide</option>
                  <option value="bullet">Bullet Points</option>
                  <option value="image">Image Slide</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Content
                </label>
                <textarea
                  value={currentSlide.content}
                  onChange={(e) => updateSlide(currentSlide.id, { content: e.target.value })}
                  rows={10}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder={
                    currentSlide.type === 'bullet'
                      ? '• Point 1\n• Point 2\n• Point 3'
                      : 'Enter your slide content here...'
                  }
                />
              </div>

              {/* Slide Preview */}
              <div className="mt-6 p-6 bg-white rounded-lg border-2 border-gray-200">
                <h4 className="text-sm font-medium text-gray-700 mb-3">Preview</h4>
                <div className="aspect-video bg-gradient-to-br from-purple-100 to-blue-100 rounded-lg p-8 flex flex-col justify-center">
                  <h3 className={`font-bold text-gray-900 mb-4 ${
                    currentSlide.type === 'title' ? 'text-3xl text-center' : 'text-2xl'
                  }`}>
                    {currentSlide.title}
                  </h3>
                  <div className={`text-gray-700 whitespace-pre-wrap ${
                    currentSlide.type === 'title' ? 'text-center text-lg' : ''
                  }`}>
                    {currentSlide.content}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PPTGenerator;