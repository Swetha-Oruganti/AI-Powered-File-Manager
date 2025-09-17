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
  FolderPlus,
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
  Image as ImageIcon,
  Video,
  Music,
  Archive,
  FolderTree,
  Bell,
  Code,
  User,
  HelpCircle,
  Zap,
  TrendingUp,
  Server,
  Database,
  Activity,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  MoreVertical,
  Filter,
  Calendar,
  Globe,
  Cloud,
  Share2,
  Copy,
  ExternalLink,
  ChevronDown,
  Layers,
  Grid,
  List,
  LayoutGrid
} from 'lucide-react';
import axios from 'axios';
import SmartFileManager from './SmartFileManager';
import PremiumDashboard from './PremiumDashboard';

const API_BASE = 'http://localhost:5000/api';
const ModernApp: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const showNotification = (type: 'success' | 'error', message: string) => {
    if (type === 'success') {
      setSuccess(message);
      setTimeout(() => setSuccess(''), 3000);
    } else {
      setError(message);
      setTimeout(() => setError(''), 5000);
    }
  };

  const navigationItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutGrid,
      color: 'blue',
      description: 'System overview'
    },
    {
      id: 'smart',
      label: 'Smart Manager',
      icon: FolderTree,
      color: 'indigo',
      description: 'AI organization'
    },
    {
      id: 'files',
      label: 'File Explorer',
      icon: Files,
      color: 'green',
      description: 'Browse files'
    },
    {
      id: 'chat',
      label: 'AI Assistant',
      icon: MessageSquare,
      color: 'purple',
      description: 'Chat with AI'
    },
    {
      id: 'summarize',
      label: 'Summarizer',
      icon: FileText,
      color: 'orange',
      description: 'Summarize docs'
    },
    {
      id: 'addfiles',
      label: 'Add Files',
      icon: Plus,
      color: 'pink',
      description: 'Create new files'
    }
  ];

  const getColorClasses = (color: string, type: 'bg' | 'text' | 'border' = 'bg') => {
    const colors: Record<string, Record<string, string>> = {
      blue: {
        bg: 'bg-blue-500',
        light: 'bg-blue-50',
        text: 'text-blue-600',
        border: 'border-blue-200',
        hover: 'hover:bg-blue-50'
      },
      indigo: {
        bg: 'bg-indigo-500',
        light: 'bg-indigo-50',
        text: 'text-indigo-600',
        border: 'border-indigo-200',
        hover: 'hover:bg-indigo-50'
      },
      green: {
        bg: 'bg-green-500',
        light: 'bg-green-50',
        text: 'text-green-600',
        border: 'border-green-200',
        hover: 'hover:bg-green-50'
      },
      purple: {
        bg: 'bg-purple-500',
        light: 'bg-purple-50',
        text: 'text-purple-600',
        border: 'border-purple-200',
        hover: 'hover:bg-purple-50'
      },
      orange: {
        bg: 'bg-orange-500',
        light: 'bg-orange-50',
        text: 'text-orange-600',
        border: 'border-orange-200',
        hover: 'hover:bg-orange-50'
      },
      pink: {
        bg: 'bg-pink-500',
        light: 'bg-pink-50',
        text: 'text-pink-600',
        border: 'border-pink-200',
        hover: 'hover:bg-pink-50'
      }
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Professional Vertical Sidebar */}
      <aside className={`${sidebarCollapsed ? 'w-20' : 'w-72'} bg-white border-r border-gray-200 min-h-screen transition-all duration-300 flex flex-col shadow-sm`}>
        {/* Sidebar Header */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <div className={`flex items-center space-x-3 ${sidebarCollapsed ? 'justify-center' : ''}`}>
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <FolderOpen className="w-6 h-6 text-white" />
              </div>
              {!sidebarCollapsed && (
                <div>
                  <h1 className="text-lg font-bold text-gray-900">FileManager Pro</h1>
                  <p className="text-xs text-gray-500">Professional Edition</p>
                </div>
              )}
            </div>
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className={`p-1.5 hover:bg-gray-100 rounded-lg transition-colors ${sidebarCollapsed ? 'mx-auto' : ''}`}
            >
              <ChevronRight className={`w-5 h-5 text-gray-400 transition-transform ${sidebarCollapsed ? '' : 'rotate-180'}`} />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {navigationItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            const colors = getColorClasses(item.color);

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center ${sidebarCollapsed ? 'justify-center' : 'justify-start'} space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group relative ${
                  isActive
                    ? `${colors.light} ${colors.text} ${colors.border} border shadow-sm`
                    : 'hover:bg-gray-50 text-gray-600 hover:text-gray-900'
                }`}
              >
                <div className={`${isActive ? colors.bg : 'bg-gray-400 group-hover:bg-gray-500'} w-8 h-8 rounded-lg flex items-center justify-center transition-colors`}>
                  <Icon className="w-4 h-4 text-white" />
                </div>

                {!sidebarCollapsed && (
                  <div className="flex-1 text-left">
                    <p className={`text-sm font-medium ${isActive ? colors.text : 'text-gray-700'}`}>
                      {item.label}
                    </p>
                    <p className="text-xs text-gray-500">{item.description}</p>
                  </div>
                )}

                {isActive && !sidebarCollapsed && (
                  <div className={`w-1 h-8 ${colors.bg} rounded-full absolute -right-4`}></div>
                )}

                {/* Tooltip for collapsed sidebar */}
                {sidebarCollapsed && (
                  <div className="absolute left-full ml-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50 shadow-lg">
                    {item.label}
                  </div>
                )}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        {!sidebarCollapsed && (
          <div className="p-4 border-t border-gray-100">
            {/* Storage Info */}
            <div className="bg-gray-50 rounded-xl p-4 mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-gray-600">Storage</span>
                <span className="text-xs text-gray-500">68%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full" style={{ width: '68%' }}></div>
              </div>
              <p className="text-xs text-gray-500 mt-2">68.4 GB of 100 GB used</p>
            </div>

            {/* User Profile */}
            <div className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-xl cursor-pointer transition-colors">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-semibold">
                S
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Swetha</p>
                <p className="text-xs text-gray-500">Pro Account</p>
              </div>
              <Settings className="w-4 h-4 text-gray-400" />
            </div>
          </div>
        )}
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Header */}
        <header className="bg-white border-b border-gray-200 px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h2 className="text-2xl font-semibold text-gray-900">
                {navigationItems.find(item => item.id === activeTab)?.label}
              </h2>
              <span className="text-sm text-gray-500">
                {new Date().toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </span>
            </div>

            <div className="flex items-center space-x-4">
              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
                />
              </div>

              {/* Action Buttons */}
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Bell className="w-5 h-5 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <HelpCircle className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-gray-50 p-8">
          {/* Notifications */}
          {success && (
            <div className="fixed top-4 right-4 max-w-md animate-slide-in z-50">
              <div className="bg-white rounded-xl shadow-lg border border-green-100 p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <Check className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">Success</p>
                    <p className="text-sm text-gray-500">{success}</p>
                  </div>
                  <button onClick={() => setSuccess('')} className="text-gray-400 hover:text-gray-600">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="fixed top-4 right-4 max-w-md animate-slide-in z-50">
              <div className="bg-white rounded-xl shadow-lg border border-red-100 p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                    <AlertCircle className="w-5 h-5 text-red-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">Error</p>
                    <p className="text-sm text-gray-500">{error}</p>
                  </div>
                  <button onClick={() => setError('')} className="text-gray-400 hover:text-gray-600">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Dynamic Content */}
          <div className="max-w-7xl mx-auto">
            {activeTab === 'dashboard' && <PremiumDashboard />}
            {activeTab === 'smart' && <SmartFileManager />}
            {activeTab === 'files' && <ModernFileManager showNotification={showNotification} />}
            {activeTab === 'chat' && <ModernAIChat showNotification={showNotification} />}
            {activeTab === 'summarize' && <ModernSummarizer showNotification={showNotification} />}
            {activeTab === 'addfiles' && <AddFilesComponent showNotification={showNotification} />}
          </div>
        </main>
      </div>
    </div>
  );
};

// Modern File Manager Component
const ModernFileManager: React.FC<{ showNotification: Function }> = ({ showNotification }) => {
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
    if (['jpg', 'jpeg', 'png', 'gif', 'svg'].includes(ext || '')) return ImageIcon;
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
      {/* Toolbar */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">File Explorer</h3>
          <div className="flex items-center space-x-2">
            {/* View Mode Toggle */}
            <div className="bg-gray-100 rounded-lg p-1 flex">
              <button
                onClick={() => setViewMode('list')}
                className={`px-3 py-1.5 rounded ${viewMode === 'list' ? 'bg-white shadow-sm' : ''} transition-all`}
              >
                <List className="w-4 h-4 text-gray-600" />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1.5 rounded ${viewMode === 'grid' ? 'bg-white shadow-sm' : ''} transition-all`}
              >
                <Grid className="w-4 h-4 text-gray-600" />
              </button>
            </div>

            <button
              onClick={() => listFiles(currentPath)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <RefreshCw className="w-4 h-4 text-gray-600" />
            </button>

            <button
              onClick={() => setCreateModal(true)}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Create</span>
            </button>
          </div>
        </div>

        {/* Path Navigation */}
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={customPath}
                onChange={(e) => setCustomPath(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && navigateToPath()}
                placeholder="Enter path (e.g., C:/Users/Documents or /home/user)"
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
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

          <div className="flex items-center space-x-2 text-sm">
            <FolderOpen className="w-4 h-4 text-gray-500" />
            <span className="text-gray-600">Current:</span>
            <span className="font-medium text-gray-900 bg-gray-100 px-3 py-1 rounded-full">{currentPath}</span>
          </div>
        </div>
      </div>

      {/* Files Content */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        {loading ? (
          <div className="flex justify-center py-12">
            <Loader className="w-8 h-8 text-blue-500 animate-spin" />
          </div>
        ) : files.length === 0 ? (
          <div className="text-center py-12">
            <FolderOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No files in this directory</p>
          </div>
        ) : viewMode === 'list' ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Size</th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Modified</th>
                  <th className="text-right px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {files.map((file, idx) => {
                  const Icon = getFileIcon(file.name, file.type);
                  return (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3">
                          <Icon className={`w-5 h-5 ${file.type === 'directory' ? 'text-blue-500' : 'text-gray-400'}`} />
                          <span className={`text-sm font-medium ${file.isParent ? 'text-gray-500' : 'text-gray-900'}`}>
                            {file.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {formatFileSize(file.size)}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {file.modified ? new Date(file.modified).toLocaleString() : '-'}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          {file.type === 'directory' ? (
                            <button
                              onClick={() => listFiles(file.path)}
                              className="p-1.5 hover:bg-blue-50 rounded text-blue-500 transition-colors"
                            >
                              <FolderOpen className="w-4 h-4" />
                            </button>
                          ) : (
                            <button className="p-1.5 hover:bg-gray-100 rounded text-gray-500 transition-colors">
                              <Eye className="w-4 h-4" />
                            </button>
                          )}
                          {!file.isParent && (
                            <button
                              onClick={() => deleteFile(file.path)}
                              className="p-1.5 hover:bg-red-50 rounded text-red-500 transition-colors"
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
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 p-6">
            {files.map((file, idx) => {
              const Icon = getFileIcon(file.name, file.type);
              return (
                <div
                  key={idx}
                  className="flex flex-col items-center p-4 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
                  onDoubleClick={() => file.type === 'directory' && listFiles(file.path)}
                >
                  <Icon className={`w-12 h-12 mb-2 ${file.type === 'directory' ? 'text-blue-500' : 'text-gray-400'}`} />
                  <span className="text-sm text-center text-gray-700 truncate w-full">{file.name}</span>
                  <span className="text-xs text-gray-500 mt-1">{formatFileSize(file.size)}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Create File Modal */}
      {createModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-xl">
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
                    className="w-4 h-4 text-blue-600 rounded"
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
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              )}

              <div className="flex space-x-3 pt-2">
                <button
                  onClick={createFile}
                  className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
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

// Modern AI Chat Component
const ModernAIChat: React.FC<{ showNotification: Function }> = ({ showNotification }) => {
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
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 h-[600px] flex flex-col">
      <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-purple-50 to-indigo-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center shadow">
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
          </div>
        )}

        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[70%] p-4 rounded-2xl ${
              msg.role === 'user'
                ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-tr-sm'
                : 'bg-white text-gray-900 rounded-tl-sm shadow-sm border border-gray-200'
            }`}>
              <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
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
            className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={sendMessage}
            disabled={loading}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl hover:shadow-lg disabled:opacity-50 transition-all"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

// Modern Summarizer Component
const ModernSummarizer: React.FC<{ showNotification: Function }> = ({ showNotification }) => {
  const [folderPath, setFolderPath] = useState('');
  const [summaries, setSummaries] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [summaryType, setSummaryType] = useState('single');
  const [totalFiles, setTotalFiles] = useState(0);

  const samplePaths = [
    { label: 'Current Directory', path: '.' },
    { label: 'Backend Folder', path: 'E:/Hackathon3/backend' },
    { label: 'Frontend Folder', path: 'E:/Hackathon3/AI-Powered-File-Organizer' },
    { label: 'Source Folder', path: 'E:/Hackathon3/AI-Powered-File-Organizer/src' }
  ];

  const summarize = async () => {
    if (!folderPath.trim()) {
      showNotification('error', 'Please enter a folder path');
      return;
    }

    setLoading(true);
    setSummaries([]);
    setTotalFiles(0);

    try {
      const endpoint = summaryType === 'single'
        ? '/summarize/summarize-folder'
        : summaryType === 'recursive'
        ? '/summarize/summarize-folder-recursive'
        : '/summarize/summarize-all-files';

      const response = await axios.post(`${API_BASE}${endpoint}`, {
        folder: folderPath.trim(),
        maxDepth: 3
      });

      console.log('Summarizer response:', response.data);

      if (response.data.summaries && response.data.summaries.length > 0) {
        setSummaries(response.data.summaries);
        setTotalFiles(response.data.totalFiles || response.data.summaries.length);
        showNotification('success', `Successfully summarized ${response.data.summaries.length} files!`);
      } else {
        showNotification('info', 'No files found to summarize in the specified folder');
      }
    } catch (error: any) {
      console.error('Summarizer error:', error);
      const errorMsg = error.response?.data?.error || error.message || 'Failed to summarize files';
      showNotification('error', errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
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
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="mt-2 flex flex-wrap gap-2">
              {samplePaths.map((sample) => (
                <button
                  key={sample.label}
                  onClick={() => setFolderPath(sample.path)}
                  className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full transition-colors"
                >
                  {sample.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Summary Type</label>
            <select
              value={summaryType}
              onChange={(e) => setSummaryType(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="single">Single Folder</option>
              <option value="recursive">Recursive (with subfolders)</option>
              <option value="all">All Files (including images)</option>
            </select>
          </div>

          <button
            onClick={summarize}
            disabled={loading}
            className="w-full px-4 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:shadow-lg disabled:opacity-50 transition-all font-medium flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader className="w-5 h-5 animate-spin" />
                <span>Summarizing...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Generate Summaries</span>
              </>
            )}
          </button>
        </div>
      </div>

      {summaries.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Generated Summaries</h3>
            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
              {summaries.filter(s => s.status === 'success').length} / {summaries.length} files
            </span>
          </div>
          <div className="space-y-4">
            {summaries.map((summary, idx) => (
              <div key={idx} className="p-4 bg-gray-50 rounded-xl border-l-4 border-blue-500">
                <p className="font-medium text-gray-900 mb-2">{summary.filename || summary.file}</p>
                <p className="text-sm text-gray-600">{summary.summary}</p>
                {summary.status === 'error' && (
                  <p className="text-xs text-red-500 mt-1">Error: {summary.error}</p>
                )}
                {summary.status === 'skipped' && (
                  <p className="text-xs text-yellow-500 mt-1">Skipped: {summary.reason}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Add Files Component with Multiple File Type Support
const AddFilesComponent: React.FC<{ showNotification: Function }> = ({ showNotification }) => {
  const [selectedType, setSelectedType] = useState('');
  const [fileName, setFileName] = useState('');
  const [fileContent, setFileContent] = useState('');
  const [filePath, setFilePath] = useState('');
  const [loading, setLoading] = useState(false);

  // For PPT Generation
  const [pptMode, setPptMode] = useState('custom');
  const [pptPrompt, setPptPrompt] = useState('');
  const [pptTitle, setPptTitle] = useState('');
  const [folderPath, setFolderPath] = useState('');

  const fileTypes = [
    {
      type: 'text',
      label: 'Text Document',
      icon: FileText,
      extension: '.txt',
      color: 'blue',
      description: 'Create a plain text file'
    },
    {
      type: 'word',
      label: 'Word Document',
      icon: FileText,
      extension: '.docx',
      color: 'indigo',
      description: 'Create a Microsoft Word document'
    },
    {
      type: 'ppt',
      label: 'PowerPoint',
      icon: Presentation,
      extension: '.pptx',
      color: 'orange',
      description: 'Generate AI-powered presentations'
    },
    {
      type: 'excel',
      label: 'Excel Spreadsheet',
      icon: Grid,
      extension: '.xlsx',
      color: 'green',
      description: 'Create a spreadsheet file'
    },
    {
      type: 'pdf',
      label: 'PDF Document',
      icon: FileText,
      extension: '.pdf',
      color: 'red',
      description: 'Create a PDF document'
    },
    {
      type: 'code',
      label: 'Code File',
      icon: Code,
      extension: '.js',
      color: 'purple',
      description: 'Create code files (JS, Python, etc.)'
    },
    {
      type: 'markdown',
      label: 'Markdown',
      icon: FileText,
      extension: '.md',
      color: 'gray',
      description: 'Create a markdown document'
    },
    {
      type: 'json',
      label: 'JSON File',
      icon: Database,
      extension: '.json',
      color: 'yellow',
      description: 'Create a JSON data file'
    }
  ];

  const createFile = async () => {
    if (!selectedType) {
      showNotification('error', 'Please select a file type');
      return;
    }

    if (selectedType === 'ppt') {
      // Handle PPT generation
      await generatePPT();
      return;
    }

    if (!fileName.trim()) {
      showNotification('error', 'Please enter a file name');
      return;
    }

    setLoading(true);
    try {
      const fileType = fileTypes.find(ft => ft.type === selectedType);
      const fullFileName = fileName.includes('.') ? fileName : `${fileName}${fileType?.extension}`;
      const fullPath = filePath ? `${filePath}/${fullFileName}` : fullFileName;

      await axios.post(`${API_BASE}/files/create`, {
        filepath: fullPath,
        content: fileContent || getDefaultContent(selectedType)
      });

      showNotification('success', `${fileType?.label} created successfully!`);
      resetForm();
    } catch (error: any) {
      showNotification('error', `Failed to create file: ${error.response?.data?.error || 'Unknown error'}`);
    } finally {
      setLoading(false);
    }
  };

  const generatePPT = async () => {
    setLoading(true);
    try {
      let response;

      if (pptMode === 'custom') {
        if (!pptPrompt.trim()) {
          showNotification('error', 'Please enter a prompt for PPT generation');
          setLoading(false);
          return;
        }
        response = await axios.post(`${API_BASE}/ppt/generate-custom-ppt`, {
          prompt: pptPrompt,
          title: pptTitle || 'Generated Presentation',
          outputFileName: fileName || undefined,
          outputFolder: filePath || undefined
        });
      } else if (pptMode === 'folder') {
        if (!folderPath.trim()) {
          showNotification('error', 'Please enter a folder path');
          setLoading(false);
          return;
        }
        response = await axios.post(`${API_BASE}/ppt/generate-ppt`, {
          folder: folderPath,
          title: pptTitle || 'Folder Analysis',
          outputFileName: fileName || undefined,
          outputFolder: filePath || undefined
        });
      }

      showNotification('success', 'PowerPoint generated successfully!');
      resetForm();
    } catch (error: any) {
      showNotification('error', `Failed to generate PPT: ${error.response?.data?.error || 'Unknown error'}`);
    } finally {
      setLoading(false);
    }
  };

  const getDefaultContent = (type: string) => {
    const templates: Record<string, string> = {
      text: 'This is a new text document.',
      word: '<?xml version="1.0"?><document>New Word Document</document>',
      excel: 'Sheet1,A1,Data',
      pdf: 'New PDF Document',
      code: '// New code file\nfunction main() {\n  console.log("Hello World");\n}',
      markdown: '# New Markdown Document\n\n## Introduction\n\nThis is a new markdown file.',
      json: '{\n  "name": "New JSON File",\n  "created": "' + new Date().toISOString() + '"\n}'
    };
    return templates[type] || '';
  };

  const resetForm = () => {
    setFileName('');
    setFileContent('');
    setFilePath('');
    setPptPrompt('');
    setPptTitle('');
    setFolderPath('');
    setSelectedType('');
    setPptMode('custom');
  };

  const getColorClasses = (color: string) => {
    const colors: Record<string, any> = {
      blue: { bg: 'bg-blue-100', text: 'text-blue-600', border: 'border-blue-200', hover: 'hover:bg-blue-50' },
      indigo: { bg: 'bg-indigo-100', text: 'text-indigo-600', border: 'border-indigo-200', hover: 'hover:bg-indigo-50' },
      green: { bg: 'bg-green-100', text: 'text-green-600', border: 'border-green-200', hover: 'hover:bg-green-50' },
      orange: { bg: 'bg-orange-100', text: 'text-orange-600', border: 'border-orange-200', hover: 'hover:bg-orange-50' },
      red: { bg: 'bg-red-100', text: 'text-red-600', border: 'border-red-200', hover: 'hover:bg-red-50' },
      purple: { bg: 'bg-purple-100', text: 'text-purple-600', border: 'border-purple-200', hover: 'hover:bg-purple-50' },
      gray: { bg: 'bg-gray-100', text: 'text-gray-600', border: 'border-gray-200', hover: 'hover:bg-gray-50' },
      yellow: { bg: 'bg-yellow-100', text: 'text-yellow-600', border: 'border-yellow-200', hover: 'hover:bg-yellow-50' }
    };
    return colors[color] || colors.gray;
  };

  return (
    <div className="space-y-6">
      {/* File Type Selection */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Choose File Type</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {fileTypes.map((fileType) => {
            const Icon = fileType.icon === Database ? Database :
                        fileType.icon === Grid ? Grid :
                        fileType.icon === Presentation ? Presentation :
                        FileText;
            const colors = getColorClasses(fileType.color);
            const isSelected = selectedType === fileType.type;

            return (
              <button
                key={fileType.type}
                onClick={() => setSelectedType(fileType.type)}
                className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                  isSelected
                    ? `${colors.border} ${colors.bg} shadow-lg scale-105`
                    : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
                }`}
              >
                <div className={`w-12 h-12 ${colors.bg} rounded-lg flex items-center justify-center mx-auto mb-3`}>
                  <Icon className={`w-6 h-6 ${colors.text}`} />
                </div>
                <h3 className={`text-sm font-semibold ${isSelected ? colors.text : 'text-gray-900'}`}>
                  {fileType.label}
                </h3>
                <p className="text-xs text-gray-500 mt-1">{fileType.extension}</p>
                <p className="text-xs text-gray-400 mt-2">{fileType.description}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* File Creation Form */}
      {selectedType && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Create {fileTypes.find(ft => ft.type === selectedType)?.label}
          </h2>

          {selectedType === 'ppt' ? (
            // PPT Generation Form
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Generation Mode</label>
                <select
                  value={pptMode}
                  onChange={(e) => setPptMode(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="custom">Generate from Prompt</option>
                  <option value="folder">Generate from Folder Analysis</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Presentation Title</label>
                <input
                  type="text"
                  value={pptTitle}
                  onChange={(e) => setPptTitle(e.target.value)}
                  placeholder="Enter presentation title"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {pptMode === 'custom' ? (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Content Prompt</label>
                  <textarea
                    value={pptPrompt}
                    onChange={(e) => setPptPrompt(e.target.value)}
                    placeholder="Describe what content you want in your presentation"
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              ) : (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Folder Path</label>
                  <input
                    type="text"
                    value={folderPath}
                    onChange={(e) => setFolderPath(e.target.value)}
                    placeholder="Enter the full path to the folder"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Output File Name (Optional)</label>
                <input
                  type="text"
                  value={fileName}
                  onChange={(e) => setFileName(e.target.value)}
                  placeholder="presentation.pptx"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Output Path (Optional)</label>
                <input
                  type="text"
                  value={filePath}
                  onChange={(e) => setFilePath(e.target.value)}
                  placeholder="e.g., C:/Documents or /home/user/documents"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          ) : (
            // Regular File Creation Form
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">File Name</label>
                <input
                  type="text"
                  value={fileName}
                  onChange={(e) => setFileName(e.target.value)}
                  placeholder={`Enter file name (e.g., document${fileTypes.find(ft => ft.type === selectedType)?.extension})`}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">File Path (Optional)</label>
                <input
                  type="text"
                  value={filePath}
                  onChange={(e) => setFilePath(e.target.value)}
                  placeholder="e.g., C:/Documents or /home/user/documents"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">File Content</label>
                <textarea
                  value={fileContent}
                  onChange={(e) => setFileContent(e.target.value)}
                  placeholder="Enter file content (optional - will use default template if empty)"
                  rows={8}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
                />
              </div>
            </div>
          )}

          <div className="flex gap-3 mt-6">
            <button
              onClick={createFile}
              disabled={loading}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg hover:shadow-lg disabled:opacity-50 transition-all font-medium flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader className="w-5 h-5 animate-spin" />
                  <span>Creating...</span>
                </>
              ) : (
                <>
                  <Plus className="w-5 h-5" />
                  <span>Create {fileTypes.find(ft => ft.type === selectedType)?.label}</span>
                </>
              )}
            </button>
            <button
              onClick={resetForm}
              className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Recent Files Created */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Recently Created Files</h2>
        <div className="text-center py-8 text-gray-500">
          <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p>No recent files created</p>
          <p className="text-sm text-gray-400 mt-2">Files you create will appear here</p>
        </div>
      </div>
    </div>
  );
};

// Modern PPT Generator Component (keeping for reference)
const ModernPPTGenerator: React.FC<{ showNotification: Function }> = ({ showNotification }) => {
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
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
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
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Enhancement Instructions</label>
                <textarea
                  value={enhancePrompt}
                  onChange={(e) => setEnhancePrompt(e.target.value)}
                  placeholder="Describe how you want to enhance the presentation"
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            onClick={generatePPT}
            disabled={loading}
            className="w-full px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-lg hover:shadow-lg disabled:opacity-50 transition-all font-medium flex items-center justify-center space-x-2"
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
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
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
                  className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg hover:shadow-lg transition-all text-sm font-medium"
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

export default ModernApp;