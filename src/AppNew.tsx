import React, { useState } from 'react';
import {
  FolderOpen,
  MessageSquare,
  FileText,
  Presentation,
  Bot,
  Files,
  Home,
  Search,
  Settings,
  Upload,
  Download,
  Trash2,
  Edit,
  FolderPlus,
  FileSearch,
  FolderSearch,
  Sparkles,
  ChevronRight,
  X,
  Loader,
  Check,
  AlertCircle,
  Clock,
  RefreshCw,
  Plus,
  Eye,
  Image,
  Video,
  Music,
  Archive,
  FolderTree
} from 'lucide-react';
import axios from 'axios';
import SmartFileManager from './SmartFileManager';
import EnhancedDashboard from './EnhancedDashboard';

const API_BASE = 'http://localhost:5000/api';

interface TabProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const AppNew: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const showNotification = (type: 'success' | 'error', message: string) => {
    if (type === 'success') {
      setSuccess(message);
      setTimeout(() => setSuccess(''), 3000);
    } else {
      setError(message);
      setTimeout(() => setError(''), 5000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <FolderOpen className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">AI File Manager Pro</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500">Powered by Gemini AI</span>
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8 overflow-x-auto">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: Home },
              { id: 'smart', label: 'Smart Manager', icon: FolderTree },
              { id: 'files', label: 'File Manager', icon: Files },
              { id: 'chat', label: 'AI Chat', icon: MessageSquare },
              { id: 'summarize', label: 'Summarizer', icon: FileText },
              { id: 'ppt', label: 'PPT Generator', icon: Presentation }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Notifications */}
      {success && (
        <div className="fixed top-20 right-4 bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg shadow-lg flex items-center space-x-2 z-50">
          <Check className="w-5 h-5" />
          <span>{success}</span>
        </div>
      )}
      {error && (
        <div className="fixed top-20 right-4 bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg shadow-lg flex items-center space-x-2 z-50">
          <AlertCircle className="w-5 h-5" />
          <span>{error}</span>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && <EnhancedDashboard />}
        {activeTab === 'smart' && <SmartFileManager />}
        {activeTab === 'files' && <FileManager showNotification={showNotification} />}
        {activeTab === 'chat' && <AIChat showNotification={showNotification} />}
        {activeTab === 'summarize' && <FileSummarizer showNotification={showNotification} />}
        {activeTab === 'ppt' && <PPTGenerator showNotification={showNotification} />}
      </main>
    </div>
  );
};


// File Manager Component
const FileManager: React.FC<{ showNotification: Function }> = ({ showNotification }) => {
  const [currentPath, setCurrentPath] = useState('.');
  const [files, setFiles] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [createModal, setCreateModal] = useState(false);
  const [newFileName, setNewFileName] = useState('');
  const [newFileContent, setNewFileContent] = useState('');
  const [isDirectory, setIsDirectory] = useState(false);
  const [customPath, setCustomPath] = useState('');
  const [pathHistory, setPathHistory] = useState<string[]>(['.']);

  const listFiles = async (folder = '.') => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE}/files/list`, {
        params: { folder }
      });

      const fileList = response.data.files || [];

      // Add parent directory option if not at root
      if (folder !== '/' && folder !== '.' && folder !== '') {
        const parentPath = folder.includes('/')
          ? folder.substring(0, folder.lastIndexOf('/')) || '/'
          : folder.includes('\\')
          ? folder.substring(0, folder.lastIndexOf('\\')) || 'C:\\'
          : '.';

        fileList.unshift({
          name: '.. (Parent Directory)',
          type: 'directory',
          path: parentPath,
          size: '-',
          modified: new Date().toISOString(),
          isParent: true
        });
      }

      setFiles(fileList);
      setCurrentPath(folder);

      // Update path history
      if (!pathHistory.includes(folder)) {
        setPathHistory([...pathHistory, folder]);
      }
    } catch (error: any) {
      showNotification('error', `Failed to list files: ${error.response?.data?.error || 'Unknown error'}`);
    } finally {
      setLoading(false);
    }
  };

  const navigateToPath = () => {
    if (customPath.trim()) {
      listFiles(customPath.trim());
      setCustomPath('');
    }
  };

  const createFile = async () => {
    try {
      const fullPath = currentPath === '.' || currentPath === '/'
        ? newFileName
        : `${currentPath}/${newFileName}`.replace(/\/+/g, '/').replace(/\\+/g, '\\');

      await axios.post(`${API_BASE}/files/create`, {
        filepath: fullPath,
        content: isDirectory ? undefined : newFileContent
      });

      showNotification('success', `${isDirectory ? 'Directory' : 'File'} created successfully`);
      setCreateModal(false);
      setNewFileName('');
      setNewFileContent('');
      setIsDirectory(false);
      listFiles(currentPath);
    } catch (error: any) {
      showNotification('error', `Failed to create: ${error.response?.data?.error || 'Unknown error'}`);
    }
  };

  const deleteFile = async (filepath: string) => {
    if (!confirm(`Are you sure you want to delete ${filepath}?`)) return;

    try {
      await axios.delete(`${API_BASE}/files/delete`, {
        data: { filepath }
      });
      showNotification('success', 'Deleted successfully');
      listFiles(currentPath);
    } catch (error: any) {
      showNotification('error', `Failed to delete: ${error.response?.data?.error || 'Unknown error'}`);
    }
  };

  const getFileIcon = (fileName: string, fileType: string) => {
    if (fileType === 'directory') return FolderOpen;

    const ext = fileName.split('.').pop()?.toLowerCase();
    if (['jpg', 'jpeg', 'png', 'gif', 'svg'].includes(ext || '')) return Image;
    if (['mp4', 'avi', 'mov', 'mkv'].includes(ext || '')) return Video;
    if (['mp3', 'wav', 'flac'].includes(ext || '')) return Music;
    if (['pdf'].includes(ext || '')) return FileText;
    if (['ppt', 'pptx'].includes(ext || '')) return Presentation;
    if (['zip', 'rar', '7z', 'tar', 'gz'].includes(ext || '')) return Archive;
    return FileText;
  };

  const formatFileSize = (size: string | number) => {
    if (size === '-' || !size) return '-';
    const bytes = typeof size === 'string' ? parseInt(size) : size;
    if (isNaN(bytes)) return size;

    const units = ['B', 'KB', 'MB', 'GB'];
    let unitIndex = 0;
    let fileSize = bytes;

    while (fileSize >= 1024 && unitIndex < units.length - 1) {
      fileSize /= 1024;
      unitIndex++;
    }

    return `${fileSize.toFixed(1)} ${units[unitIndex]}`;
  };

  React.useEffect(() => {
    listFiles();
  }, []);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">File Manager</h2>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => listFiles(currentPath)}
              className="p-2 hover:bg-gray-100 rounded-lg"
              title="Refresh"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCreateModal(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            >
              <Plus className="w-4 h-4" />
              <span>Create</span>
            </button>
          </div>
        </div>

        {/* Path Navigation */}
        <div className="mb-4 space-y-2">
          <div className="flex items-center space-x-2">
            <input
              type="text"
              value={customPath}
              onChange={(e) => setCustomPath(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && navigateToPath()}
              placeholder="Enter path (e.g., C:/Users/Documents or /home/user)"
              className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
            <button
              onClick={navigateToPath}
              className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 text-sm"
            >
              Go
            </button>
            <button
              onClick={() => listFiles('.')}
              className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 text-sm"
            >
              Home
            </button>
          </div>

          <div className="flex items-center space-x-2 text-sm">
            <FolderOpen className="w-4 h-4 text-gray-500" />
            <span className="text-gray-600">Current:</span>
            <span className="font-medium text-gray-900 bg-gray-100 px-2 py-1 rounded">{currentPath}</span>
          </div>

          {/* Quick Access */}
          {pathHistory.length > 1 && (
            <div className="flex items-center space-x-2 text-sm">
              <Clock className="w-4 h-4 text-gray-500" />
              <span className="text-gray-600">Recent:</span>
              <div className="flex flex-wrap gap-1">
                {pathHistory.slice(-5).map((path, idx) => (
                  <button
                    key={idx}
                    onClick={() => listFiles(path)}
                    className="px-2 py-1 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 text-xs"
                  >
                    {path}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader className="w-8 h-8 text-blue-500 animate-spin" />
          </div>
        ) : (
          <div className="space-y-1">
            {files.length === 0 ? (
              <p className="text-center text-gray-500 py-8">No files in this directory</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b text-left text-sm text-gray-600">
                      <th className="pb-2 font-medium">Name</th>
                      <th className="pb-2 font-medium">Size</th>
                      <th className="pb-2 font-medium">Modified</th>
                      <th className="pb-2 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {files.map((file, idx) => {
                      const Icon = getFileIcon(file.name, file.type);
                      return (
                        <tr key={idx} className="border-b hover:bg-gray-50">
                          <td className="py-3">
                            <div className="flex items-center space-x-3">
                              <Icon className={`w-5 h-5 ${
                                file.type === 'directory' ? 'text-blue-500' : 'text-gray-500'
                              }`} />
                              <span className={`font-medium ${
                                file.isParent ? 'text-gray-500' : 'text-gray-900'
                              }`}>
                                {file.name}
                              </span>
                            </div>
                          </td>
                          <td className="py-3 text-sm text-gray-600">
                            {formatFileSize(file.size)}
                          </td>
                          <td className="py-3 text-sm text-gray-600">
                            {file.modified ? new Date(file.modified).toLocaleString() : '-'}
                          </td>
                          <td className="py-3">
                            <div className="flex items-center justify-end space-x-2">
                              {file.type === 'directory' ? (
                                <button
                                  onClick={() => listFiles(file.path)}
                                  className="p-2 hover:bg-gray-200 rounded text-blue-500"
                                  title="Open"
                                >
                                  <FolderOpen className="w-4 h-4" />
                                </button>
                              ) : (
                                <button
                                  onClick={() => showNotification('info', 'File preview not implemented')}
                                  className="p-2 hover:bg-gray-200 rounded text-gray-500"
                                  title="View"
                                >
                                  <Eye className="w-4 h-4" />
                                </button>
                              )}
                              {!file.isParent && (
                                <button
                                  onClick={() => deleteFile(file.path)}
                                  className="p-2 hover:bg-red-100 rounded text-red-500"
                                  title="Delete"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Create File Modal */}
      {createModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Create New {isDirectory ? 'Directory' : 'File'}</h3>
              <button onClick={() => setCreateModal(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="flex items-center space-x-2 mb-2">
                  <input
                    type="checkbox"
                    checked={isDirectory}
                    onChange={(e) => setIsDirectory(e.target.checked)}
                    className="w-4 h-4"
                  />
                  <span className="text-sm text-gray-700">Create as directory</span>
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {isDirectory ? 'Directory' : 'File'} name
                </label>
                <input
                  type="text"
                  placeholder={isDirectory ? "e.g., NewFolder" : "e.g., document.txt"}
                  value={newFileName}
                  onChange={(e) => setNewFileName(e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {!isDirectory && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    File content (optional)
                  </label>
                  <textarea
                    placeholder="Enter file content..."
                    value={newFileContent}
                    onChange={(e) => setNewFileContent(e.target.value)}
                    rows={5}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              )}

              <button
                onClick={createFile}
                className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
              >
                Create {isDirectory ? 'Directory' : 'File'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// AI Chat Component
const AIChat: React.FC<{ showNotification: Function }> = ({ showNotification }) => {
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await axios.post(`${API_BASE}/chat`, { message: input });
      const aiMessage = { role: 'ai', content: response.data.response };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      showNotification('error', 'Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  const loadChatHistory = async () => {
    try {
      const response = await axios.get(`${API_BASE}/chats`);
      const history = response.data.map((chat: any) => [
        { role: 'user', content: chat.message },
        { role: 'ai', content: chat.response }
      ]).flat();
      setMessages(history.slice(-10)); // Show last 5 exchanges
    } catch (error) {
      console.error('Failed to load chat history');
    }
  };

  React.useEffect(() => {
    loadChatHistory();
  }, []);

  return (
    <div className="bg-white rounded-lg shadow-sm border h-[600px] flex flex-col">
      <div className="p-4 border-b">
        <h2 className="text-xl font-bold text-gray-900 flex items-center space-x-2">
          <Bot className="w-6 h-6 text-purple-500" />
          <span>AI Assistant (Gemini)</span>
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[70%] p-3 rounded-lg ${
              msg.role === 'user'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-900'
            }`}>
              <p className="whitespace-pre-wrap">{msg.content}</p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 p-3 rounded-lg">
              <Loader className="w-5 h-5 text-gray-500 animate-spin" />
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t">
        <div className="flex space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Type your message..."
            className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={sendMessage}
            disabled={loading}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

// File Summarizer Component
const FileSummarizer: React.FC<{ showNotification: Function }> = ({ showNotification }) => {
  const [folderPath, setFolderPath] = useState('');
  const [summaries, setSummaries] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [summaryType, setSummaryType] = useState('single');

  const summarize = async () => {
    if (!folderPath.trim()) {
      showNotification('error', 'Please enter a folder path');
      return;
    }

    setLoading(true);
    setSummaries([]);

    try {
      const endpoint = summaryType === 'single'
        ? '/summarize/summarize-folder'
        : summaryType === 'recursive'
        ? '/summarize/summarize-folder-recursive'
        : '/summarize/summarize-all-files';

      const response = await axios.post(`${API_BASE}${endpoint}`, {
        folder: folderPath,
        maxDepth: 3
      });

      setSummaries(response.data.summaries || []);
      showNotification('success', 'Summarization complete!');
    } catch (error) {
      showNotification('error', 'Failed to summarize files');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">File Summarizer</h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Folder Path</label>
            <input
              type="text"
              value={folderPath}
              onChange={(e) => setFolderPath(e.target.value)}
              placeholder="Enter folder path (e.g., /documents)"
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Summary Type</label>
            <select
              value={summaryType}
              onChange={(e) => setSummaryType(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="single">Single Folder</option>
              <option value="recursive">Recursive (with subfolders)</option>
              <option value="all">All Files (including images)</option>
            </select>
          </div>

          <button
            onClick={summarize}
            disabled={loading}
            className="w-full px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:bg-gray-300"
          >
            {loading ? 'Summarizing...' : 'Summarize Files'}
          </button>
        </div>
      </div>

      {summaries.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold mb-4">Summaries</h3>
          <div className="space-y-4">
            {summaries.map((summary, idx) => (
              <div key={idx} className="border-l-4 border-blue-500 pl-4">
                <p className="font-medium text-gray-900">{summary.file}</p>
                <p className="text-sm text-gray-600 mt-1">{summary.summary}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// PPT Generator Component
const PPTGenerator: React.FC<{ showNotification: Function }> = ({ showNotification }) => {
  const [mode, setMode] = useState('custom');
  const [prompt, setPrompt] = useState('');
  const [title, setTitle] = useState('');
  const [folderPath, setFolderPath] = useState('');
  const [inputFilePath, setInputFilePath] = useState('');
  const [enhancePrompt, setEnhancePrompt] = useState('');
  const [outputPath, setOutputPath] = useState('');
  const [loading, setLoading] = useState(false);
  const [generatedFiles, setGeneratedFiles] = useState<any[]>([]);

  const generatePPT = async () => {
    setLoading(true);

    try {
      let response;

      // Parse output path to separate folder and filename
      let outputFolder = '';
      let outputFileName = '';

      if (outputPath.trim()) {
        const pathParts = outputPath.replace(/\\/g, '/').split('/');
        outputFileName = pathParts.pop() || '';
        outputFolder = pathParts.join('/');

        // If no folder specified, use current directory
        if (!outputFolder && outputFileName) {
          outputFolder = '.';
        }
      }

      if (mode === 'custom') {
        if (!prompt.trim()) {
          showNotification('error', 'Please enter a prompt for PPT generation');
          setLoading(false);
          return;
        }
        response = await axios.post(`${API_BASE}/ppt/generate-custom-ppt`, {
          prompt,
          title: title || 'Generated Presentation',
          outputFileName: outputFileName || undefined,
          outputFolder: outputFolder || undefined
        });
      } else if (mode === 'folder') {
        if (!folderPath.trim()) {
          showNotification('error', 'Please enter a folder path');
          setLoading(false);
          return;
        }
        response = await axios.post(`${API_BASE}/ppt/generate-ppt`, {
          folder: folderPath,
          title: title || 'Folder Analysis',
          outputFileName: outputFileName || undefined,
          outputFolder: outputFolder || undefined
        });
      } else if (mode === 'enhance') {
        if (!inputFilePath.trim()) {
          showNotification('error', 'Please enter the path to an existing PPT file');
          setLoading(false);
          return;
        }
        response = await axios.post(`${API_BASE}/ppt/enhance-ppt`, {
          inputFilePath,
          prompt: enhancePrompt,
          outputFileName: outputFileName || undefined,
          outputFolder: outputFolder || undefined
        });
      }

      showNotification('success', 'PPT generated successfully!');
      loadGeneratedFiles();
    } catch (error: any) {
      const errorMsg = error.response?.data?.error || 'Failed to generate PPT';
      showNotification('error', errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const loadGeneratedFiles = async () => {
    try {
      const response = await axios.get(`${API_BASE}/ppt/list`);
      setGeneratedFiles(response.data.files || []);
    } catch (error) {
      console.error('Failed to load files');
    }
  };

  React.useEffect(() => {
    loadGeneratedFiles();
  }, []);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">PowerPoint Generator</h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Generation Mode</label>
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="custom">Generate from Prompt</option>
              <option value="folder">Generate from Folder Analysis</option>
              <option value="enhance">Enhance Existing PPT</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Presentation Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter presentation title (e.g., 'Q4 Sales Report')"
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {mode === 'custom' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Content Prompt</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Example: Create a presentation about climate change with 10 slides covering causes, effects, and solutions"
                rows={4}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-xs text-gray-500 mt-1">Describe what content you want in your presentation</p>
            </div>
          )}

          {mode === 'folder' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Folder Path</label>
              <input
                type="text"
                value={folderPath}
                onChange={(e) => setFolderPath(e.target.value)}
                placeholder="Example: C:/Documents/ProjectFiles or /home/user/documents"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-xs text-gray-500 mt-1">Enter the full path to the folder you want to analyze</p>
            </div>
          )}

          {mode === 'enhance' && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Existing PPT File Path</label>
                <input
                  type="text"
                  value={inputFilePath}
                  onChange={(e) => setInputFilePath(e.target.value)}
                  placeholder="Example: C:/Documents/presentation.pptx"
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <p className="text-xs text-gray-500 mt-1">Enter the full path to your existing PowerPoint file</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Enhancement Instructions (Optional)</label>
                <textarea
                  value={enhancePrompt}
                  onChange={(e) => setEnhancePrompt(e.target.value)}
                  placeholder="Example: Add more visuals, improve bullet points, add speaker notes"
                  rows={3}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Output File Path (Optional)</label>
            <input
              type="text"
              value={outputPath}
              onChange={(e) => setOutputPath(e.target.value)}
              placeholder="Example: C:/Documents/my-presentation.pptx or ./output/report.pptx"
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <p className="text-xs text-gray-500 mt-1">Enter full path including filename. Leave empty to use default location (generated_ppts folder)</p>
          </div>

          <button
            onClick={generatePPT}
            disabled={loading}
            className="w-full px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 disabled:bg-gray-300 flex items-center justify-center space-x-2"
          >
            {loading ? (
              <>
                <Loader className="w-5 h-5 animate-spin" />
                <span>Generating...</span>
              </>
            ) : (
              <>
                <Presentation className="w-5 h-5" />
                <span>Generate PowerPoint</span>
              </>
            )}
          </button>
        </div>
      </div>

      {generatedFiles.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold mb-4">Generated Presentations</h3>
          <div className="space-y-2">
            {generatedFiles.map((file, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Presentation className="w-5 h-5 text-purple-500" />
                  <div>
                    <p className="font-medium">{file.name}</p>
                    <p className="text-sm text-gray-500">{file.size} • {file.created}</p>
                  </div>
                </div>
                <a
                  href={`${API_BASE}/ppt/download/${file.name}`}
                  className="flex items-center space-x-2 px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                  <Download className="w-4 h-4" />
                  <span>Download</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};


export default AppNew;