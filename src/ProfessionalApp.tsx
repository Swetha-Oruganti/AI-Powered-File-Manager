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
  FolderTree,
  Menu,
  Bell,
  User,
  LogOut,
  HelpCircle,
  Shield,
  Zap,
  TrendingUp
} from 'lucide-react';
import axios from 'axios';
import SmartFileManager from './SmartFileManager';
import EnhancedDashboard from './EnhancedDashboard';

const API_BASE = 'http://localhost:5000/api';

interface TabProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const ProfessionalApp: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const showNotification = (type: 'success' | 'error', message: string) => {
    if (type === 'success') {
      setSuccess(message);
      setTimeout(() => setSuccess(''), 3000);
    } else {
      setError(message);
      setTimeout(() => setError(''), 5000);
    }
  };

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, color: 'blue', description: 'System overview and storage monitoring' },
    { id: 'smart', label: 'Smart Manager', icon: FolderTree, color: 'indigo', description: 'AI-powered file organization' },
    { id: 'files', label: 'File Manager', icon: Files, color: 'green', description: 'Browse and manage your files' },
    { id: 'chat', label: 'AI Assistant', icon: MessageSquare, color: 'purple', description: 'Chat with Gemini AI' },
    { id: 'summarize', label: 'Summarizer', icon: FileText, color: 'orange', description: 'Generate file summaries' },
    { id: 'ppt', label: 'PPT Generator', icon: Presentation, color: 'pink', description: 'Create presentations' }
  ];

  const getTabColor = (color: string, type: 'bg' | 'text' | 'border' = 'bg') => {
    const colors: Record<string, Record<string, string>> = {
      blue: { bg: 'from-blue-500 to-blue-600', text: 'text-blue-600', border: 'border-blue-500' },
      indigo: { bg: 'from-indigo-500 to-indigo-600', text: 'text-indigo-600', border: 'border-indigo-500' },
      green: { bg: 'from-green-500 to-green-600', text: 'text-green-600', border: 'border-green-500' },
      purple: { bg: 'from-purple-500 to-purple-600', text: 'text-purple-600', border: 'border-purple-500' },
      orange: { bg: 'from-orange-500 to-orange-600', text: 'text-orange-600', border: 'border-orange-500' },
      pink: { bg: 'from-pink-500 to-pink-600', text: 'text-pink-600', border: 'border-pink-500' }
    };
    return colors[color]?.[type] || colors.blue[type];
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Professional Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors lg:hidden"
              >
                <Menu className="w-6 h-6 text-gray-600" />
              </button>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <FolderOpen className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">FileManager Pro</h1>
                  <p className="text-xs text-gray-500 hidden sm:block">Intelligent File Management System</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {/* Status Indicator */}
              <div className="hidden md:flex items-center space-x-2 px-3 py-1.5 bg-green-50 rounded-full">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs font-medium text-green-700">AI Connected</span>
              </div>

              {/* Quick Actions */}
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <HelpCircle className="w-5 h-5 text-gray-600" />
              </button>

              {/* Profile Menu */}
              <div className="relative">
                <button
                  onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                  className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                    JD
                  </div>
                  <ChevronRight className={`w-4 h-4 text-gray-500 transition-transform ${profileMenuOpen ? 'rotate-90' : ''}`} />
                </button>

                {profileMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-200 py-2">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="font-semibold text-gray-900">John Doe</p>
                      <p className="text-xs text-gray-500">john.doe@example.com</p>
                    </div>
                    <button className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center space-x-2">
                      <User className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-700">Profile</span>
                    </button>
                    <button className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center space-x-2">
                      <Settings className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-700">Settings</span>
                    </button>
                    <button className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center space-x-2">
                      <Shield className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-700">Security</span>
                    </button>
                    <div className="border-t border-gray-100 mt-2 pt-2">
                      <button className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center space-x-2 text-red-600">
                        <LogOut className="w-4 h-4" />
                        <span className="text-sm">Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Professional Sidebar */}
        <aside className={`${sidebarOpen ? 'w-72' : 'w-20'} bg-white border-r border-gray-200 min-h-screen transition-all duration-300 hidden lg:block`}>
          <nav className="p-4 space-y-1">
            {tabs.map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden ${
                    isActive
                      ? 'bg-gradient-to-r ' + getTabColor(tab.color) + ' text-white shadow-lg'
                      : 'hover:bg-gray-50 text-gray-700'
                  }`}
                >
                  {isActive && (
                    <div className="absolute inset-0 bg-white opacity-10"></div>
                  )}
                  <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-500 group-hover:text-gray-700'} z-10`} />
                  {sidebarOpen && (
                    <div className="text-left z-10">
                      <p className={`font-medium ${isActive ? 'text-white' : 'text-gray-900'}`}>
                        {tab.label}
                      </p>
                      <p className={`text-xs ${isActive ? 'text-white/80' : 'text-gray-500'}`}>
                        {tab.description}
                      </p>
                    </div>
                  )}
                  {isActive && sidebarOpen && (
                    <ChevronRight className="w-4 h-4 text-white ml-auto z-10" />
                  )}
                </button>
              );
            })}
          </nav>

          {sidebarOpen && (
            <>
              {/* Storage Overview */}
              <div className="px-4 py-3 border-t border-gray-200">
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Storage Used</span>
                    <span className="text-xs text-gray-500">45.6 GB / 100 GB</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full" style={{ width: '45.6%' }}></div>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-gray-500">45.6% used</span>
                    <button className="text-xs text-blue-600 hover:text-blue-700 font-medium">Manage</button>
                  </div>
                </div>
              </div>

              {/* Upgrade Section */}
              <div className="p-4 border-t border-gray-200">
                <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-4 border border-indigo-100">
                  <div className="flex items-center space-x-2 mb-2">
                    <Zap className="w-5 h-5 text-indigo-600" />
                    <span className="font-semibold text-gray-900">Upgrade to Pro</span>
                  </div>
                  <p className="text-xs text-gray-600 mb-3">
                    Get unlimited storage, advanced AI features, and priority support
                  </p>
                  <button className="w-full px-3 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-medium rounded-lg hover:shadow-lg transition-all transform hover:scale-105">
                    Upgrade Now
                  </button>
                </div>
              </div>
            </>
          )}
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto">
          {/* Notifications */}
          {success && (
            <div className="fixed top-20 right-6 bg-white border-l-4 border-green-500 p-4 rounded-lg shadow-xl flex items-center space-x-3 z-50">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <Check className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Success</p>
                <p className="text-sm text-gray-600">{success}</p>
              </div>
              <button onClick={() => setSuccess('')} className="ml-4 text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
          )}
          {error && (
            <div className="fixed top-20 right-6 bg-white border-l-4 border-red-500 p-4 rounded-lg shadow-xl flex items-center space-x-3 z-50">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Error</p>
                <p className="text-sm text-gray-600">{error}</p>
              </div>
              <button onClick={() => setError('')} className="ml-4 text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
          )}

          {/* Page Header */}
          <div className="bg-white border-b border-gray-200">
            <div className="px-8 py-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-3">
                    {tabs.find(t => t.id === activeTab) && (
                      <>
                        {React.createElement(tabs.find(t => t.id === activeTab)!.icon, {
                          className: `w-6 h-6 ${getTabColor(tabs.find(t => t.id === activeTab)!.color, 'text')}`
                        })}
                        <h2 className="text-2xl font-bold text-gray-900">
                          {tabs.find(t => t.id === activeTab)?.label}
                        </h2>
                      </>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 mt-1 ml-9">
                    {tabs.find(t => t.id === activeTab)?.description}
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <button className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 transition-colors">
                    <RefreshCw className="w-4 h-4" />
                  </button>
                  <div className="text-sm text-gray-500 hidden md:block">
                    {new Date().toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Container */}
          <div className="p-8">
            <div className="max-w-7xl mx-auto">
              {activeTab === 'dashboard' && <EnhancedDashboard />}
              {activeTab === 'smart' && <SmartFileManager />}
              {activeTab === 'files' && <FileManager showNotification={showNotification} />}
              {activeTab === 'chat' && <AIChat showNotification={showNotification} />}
              {activeTab === 'summarize' && <FileSummarizer showNotification={showNotification} />}
              {activeTab === 'ppt' && <PPTGenerator showNotification={showNotification} />}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

// Professional File Manager Component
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
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [sortBy, setSortBy] = useState<'name' | 'size' | 'modified'>('name');

  const listFiles = async (folder = '.') => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE}/files/list`, {
        params: { folder }
      });

      const fileList = response.data.files || [];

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
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200">
        {/* Toolbar */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <h3 className="text-lg font-semibold text-gray-900">File Explorer</h3>
              <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('list')}
                  className={`px-3 py-1.5 rounded ${viewMode === 'list' ? 'bg-white shadow-sm' : ''} transition-all`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
                <button
                  onClick={() => setViewMode('grid')}
                  className={`px-3 py-1.5 rounded ${viewMode === 'grid' ? 'bg-white shadow-sm' : ''} transition-all`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => listFiles(currentPath)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                title="Refresh"
              >
                <RefreshCw className="w-4 h-4 text-gray-600" />
              </button>
              <button
                onClick={() => setCreateModal(true)}
                className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>New</span>
              </button>
            </div>
          </div>

          {/* Path Navigation */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={customPath}
                  onChange={(e) => setCustomPath(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && navigateToPath()}
                  placeholder="Enter path (e.g., C:/Users/Documents or /home/user)"
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <Search className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" />
              </div>
              <button
                onClick={navigateToPath}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Go
              </button>
              <button
                onClick={() => listFiles('.')}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Home
              </button>
            </div>

            {/* Breadcrumb */}
            <div className="flex items-center space-x-2 text-sm">
              <FolderOpen className="w-4 h-4 text-gray-500" />
              <span className="text-gray-600">Current:</span>
              <span className="font-medium text-gray-900 bg-gray-100 px-3 py-1 rounded-full">{currentPath}</span>
            </div>

            {/* Quick Access */}
            {pathHistory.length > 1 && (
              <div className="flex items-center space-x-2 text-sm">
                <Clock className="w-4 h-4 text-gray-500" />
                <span className="text-gray-600">Recent:</span>
                <div className="flex flex-wrap gap-2">
                  {pathHistory.slice(-5).map((path, idx) => (
                    <button
                      key={idx}
                      onClick={() => listFiles(path)}
                      className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full hover:bg-blue-100 transition-colors text-xs font-medium"
                    >
                      {path}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Files Content */}
        <div className="p-6">
          {loading ? (
            <div className="flex justify-center py-12">
              <Loader className="w-8 h-8 text-blue-500 animate-spin" />
            </div>
          ) : (
            <div>
              {files.length === 0 ? (
                <div className="text-center py-12">
                  <FolderOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No files in this directory</p>
                </div>
              ) : viewMode === 'list' ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b text-left text-sm text-gray-600">
                        <th className="pb-3 font-medium">Name</th>
                        <th className="pb-3 font-medium">Size</th>
                        <th className="pb-3 font-medium">Modified</th>
                        <th className="pb-3 font-medium text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {files.map((file, idx) => {
                        const Icon = getFileIcon(file.name, file.type);
                        return (
                          <tr key={idx} className="border-b hover:bg-gray-50 transition-colors">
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
                              <div className="flex items-center justify-end space-x-1">
                                {file.type === 'directory' ? (
                                  <button
                                    onClick={() => listFiles(file.path)}
                                    className="p-2 hover:bg-blue-50 rounded-lg text-blue-500 transition-colors"
                                    title="Open"
                                  >
                                    <FolderOpen className="w-4 h-4" />
                                  </button>
                                ) : (
                                  <button
                                    onClick={() => showNotification('info', 'File preview not implemented')}
                                    className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition-colors"
                                    title="View"
                                  >
                                    <Eye className="w-4 h-4" />
                                  </button>
                                )}
                                {!file.isParent && (
                                  <button
                                    onClick={() => deleteFile(file.path)}
                                    className="p-2 hover:bg-red-50 rounded-lg text-red-500 transition-colors"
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
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {files.map((file, idx) => {
                    const Icon = getFileIcon(file.name, file.type);
                    return (
                      <div
                        key={idx}
                        className="flex flex-col items-center p-4 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
                        onDoubleClick={() => file.type === 'directory' && listFiles(file.path)}
                      >
                        <Icon className={`w-12 h-12 mb-2 ${
                          file.type === 'directory' ? 'text-blue-500' : 'text-gray-400'
                        }`} />
                        <span className="text-sm text-center text-gray-700 truncate w-full">
                          {file.name}
                        </span>
                        <span className="text-xs text-gray-500 mt-1">
                          {formatFileSize(file.size)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Create File Modal */}
      {createModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Create New {isDirectory ? 'Folder' : 'File'}</h3>
              <button onClick={() => setCreateModal(false)} className="p-1 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="flex items-center space-x-2 mb-3">
                  <input
                    type="checkbox"
                    checked={isDirectory}
                    onChange={(e) => setIsDirectory(e.target.checked)}
                    className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">Create as folder</span>
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {isDirectory ? 'Folder' : 'File'} name
                </label>
                <input
                  type="text"
                  placeholder={isDirectory ? "e.g., NewFolder" : "e.g., document.txt"}
                  value={newFileName}
                  onChange={(e) => setNewFileName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {!isDirectory && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    File content (optional)
                  </label>
                  <textarea
                    placeholder="Enter file content..."
                    value={newFileContent}
                    onChange={(e) => setNewFileContent(e.target.value)}
                    rows={5}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              )}

              <div className="flex space-x-3 pt-2">
                <button
                  onClick={createFile}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all"
                >
                  Create {isDirectory ? 'Folder' : 'File'}
                </button>
                <button
                  onClick={() => setCreateModal(false)}
                  className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Professional AI Chat Component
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
      setMessages(history.slice(-10));
    } catch (error) {
      console.error('Failed to load chat history');
    }
  };

  React.useEffect(() => {
    loadChatHistory();
  }, []);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 h-[700px] flex flex-col overflow-hidden">
      <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-purple-50 to-indigo-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">AI Assistant</h3>
              <p className="text-xs text-gray-500">Powered by Gemini 2.0</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-xs text-gray-600">Online</span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
        {messages.length === 0 && (
          <div className="text-center py-12">
            <Bot className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">Start a conversation with AI Assistant</p>
            <p className="text-sm text-gray-400 mt-2">Ask anything you want to know</p>
          </div>
        )}

        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[70%] ${
              msg.role === 'user'
                ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-2xl rounded-tr-sm shadow-lg'
                : 'bg-white text-gray-900 p-4 rounded-2xl rounded-tl-sm shadow-sm border border-gray-200'
            }`}>
              <p className="whitespace-pre-wrap text-sm">{msg.content}</p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white p-4 rounded-2xl rounded-tl-sm shadow-sm border border-gray-200">
              <div className="flex space-x-2">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-gray-200 bg-white">
        <div className="flex space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Type your message..."
            className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            onClick={sendMessage}
            disabled={loading}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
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
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Document Summarizer</h3>
          <p className="text-sm text-gray-600">Generate AI-powered summaries of your documents</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Folder Path</label>
            <input
              type="text"
              value={folderPath}
              onChange={(e) => setFolderPath(e.target.value)}
              placeholder="Enter folder path (e.g., /documents or C:/Documents)"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Summary Type</label>
            <select
              value={summaryType}
              onChange={(e) => setSummaryType(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="single">Single Folder</option>
              <option value="recursive">Recursive (with subfolders)</option>
              <option value="all">All Files (including images)</option>
            </select>
          </div>

          <button
            onClick={summarize}
            disabled={loading}
            className="w-full px-4 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium"
          >
            {loading ? 'Summarizing...' : 'Generate Summaries'}
          </button>
        </div>
      </div>

      {summaries.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Generated Summaries</h3>
          <div className="space-y-4">
            {summaries.map((summary, idx) => (
              <div key={idx} className="p-4 bg-gray-50 rounded-xl border-l-4 border-blue-500">
                <p className="font-medium text-gray-900 mb-2">{summary.file}</p>
                <p className="text-sm text-gray-600">{summary.summary}</p>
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
      let outputFolder = '';
      let outputFileName = '';

      if (outputPath.trim()) {
        const pathParts = outputPath.replace(/\\/g, '/').split('/');
        outputFileName = pathParts.pop() || '';
        outputFolder = pathParts.join('/');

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
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">PowerPoint Generator</h3>
          <p className="text-sm text-gray-600">Create professional presentations with AI</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Generation Mode</label>
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
              placeholder="Enter presentation title"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {mode === 'custom' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Content Prompt</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe what content you want in your presentation"
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          )}

          {mode === 'folder' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Folder Path</label>
              <input
                type="text"
                value={folderPath}
                onChange={(e) => setFolderPath(e.target.value)}
                placeholder="Enter the full path to the folder"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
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
                  placeholder="Enter the full path to your PowerPoint file"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Enhancement Instructions</label>
                <textarea
                  value={enhancePrompt}
                  onChange={(e) => setEnhancePrompt(e.target.value)}
                  placeholder="Describe how you want to enhance the presentation"
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
              placeholder="Enter full path including filename"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <button
            onClick={generatePPT}
            disabled={loading}
            className="w-full px-4 py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium flex items-center justify-center space-x-2"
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
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Generated Presentations</h3>
          <div className="space-y-3">
            {generatedFiles.map((file, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors">
                <div className="flex items-center space-x-3">
                  <Presentation className="w-5 h-5 text-purple-500" />
                  <div>
                    <p className="font-medium text-gray-900">{file.name}</p>
                    <p className="text-sm text-gray-500">{file.size} • {file.created}</p>
                  </div>
                </div>
                <a
                  href={`${API_BASE}/ppt/download/${file.name}`}
                  className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all text-sm font-medium"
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

export default ProfessionalApp;