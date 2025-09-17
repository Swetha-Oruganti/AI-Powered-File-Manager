import React, { useState, useEffect } from 'react';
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
  TrendingUp,
  Server,
  Database,
  Activity,
  BarChart3,
  PieChart,
  ArrowUpRight,
  ArrowDownRight,
  MoreVertical,
  Filter,
  Calendar,
  Globe,
  Lock,
  Unlock,
  Cloud,
  CloudDownload,
  Share2,
  Copy,
  ExternalLink,
  ChevronDown,
  Layers,
  Grid,
  List,
  LayoutGrid,
  Command
} from 'lucide-react';
import axios from 'axios';
import SmartFileManager from './SmartFileManager';
import EnhancedDashboard from './EnhancedDashboard';

const API_BASE = 'http://localhost:5000/api';

const EnterpriseApp: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [darkMode, setDarkMode] = useState(false);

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
      badge: null,
      description: 'System overview & analytics'
    },
    {
      id: 'smart',
      label: 'Smart Manager',
      icon: FolderTree,
      badge: 'AI',
      description: 'Intelligent file organization'
    },
    {
      id: 'files',
      label: 'File Explorer',
      icon: Files,
      badge: null,
      description: 'Browse and manage files'
    },
    {
      id: 'chat',
      label: 'AI Assistant',
      icon: MessageSquare,
      badge: 'Live',
      description: 'Gemini AI chat interface'
    },
    {
      id: 'summarize',
      label: 'Summarizer',
      icon: FileText,
      badge: null,
      description: 'Document summarization'
    },
    {
      id: 'ppt',
      label: 'Presentations',
      icon: Presentation,
      badge: 'Pro',
      description: 'PowerPoint generator'
    }
  ];

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-950' : 'bg-gray-50'}`}>
      {/* Premium Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:bg-gray-950/95 dark:border-gray-800">
        <div className="flex h-16 items-center px-4 lg:px-8">
          {/* Left Section */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-gray-100 dark:hover:bg-gray-800 h-9 w-9"
            >
              <Menu className="h-5 w-5 text-gray-700 dark:text-gray-300" />
            </button>

            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg blur-lg opacity-25"></div>
                <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600">
                  <Command className="h-5 w-5 text-white" />
                </div>
              </div>
              <div className="hidden lg:block">
                <h1 className="text-lg font-semibold tracking-tight text-gray-900 dark:text-white">
                  FileManager Enterprise
                </h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Professional File Management Suite
                </p>
              </div>
            </div>
          </div>

          {/* Center - Search Bar */}
          <div className="flex-1 px-8 max-w-2xl mx-auto hidden md:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search files, folders, or commands..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-9 pl-10 pr-4 text-sm bg-gray-100 dark:bg-gray-800 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-gray-200 placeholder:text-gray-500 dark:placeholder:text-gray-400"
              />
              <kbd className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none hidden sm:inline-flex h-5 select-none items-center gap-1 rounded border bg-white px-1.5 font-mono text-[10px] font-medium text-gray-600 dark:bg-gray-900 dark:text-gray-400 dark:border-gray-700">
                <span className="text-xs">⌘</span>K
              </kbd>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-2">
            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-gray-100 dark:hover:bg-gray-800 h-9 w-9"
            >
              {darkMode ? (
                <svg className="h-5 w-5 text-gray-700 dark:text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="h-5 w-5 text-gray-700 dark:text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>

            {/* Notifications */}
            <button className="relative inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-gray-100 dark:hover:bg-gray-800 h-9 w-9">
              <Bell className="h-5 w-5 text-gray-700 dark:text-gray-300" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
            </button>

            {/* Help */}
            <button className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-gray-100 dark:hover:bg-gray-800 h-9 w-9">
              <HelpCircle className="h-5 w-5 text-gray-700 dark:text-gray-300" />
            </button>

            {/* Profile */}
            <div className="relative ml-2">
              <button
                onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <div className="relative">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-white text-sm font-semibold">
                    JD
                  </div>
                  <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-green-500 border-2 border-white dark:border-gray-900"></span>
                </div>
                <ChevronDown className={`h-4 w-4 text-gray-500 transition-transform ${profileMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {profileMenuOpen && (
                <div className="absolute right-0 mt-2 w-64 rounded-xl bg-white dark:bg-gray-900 shadow-xl border border-gray-200 dark:border-gray-800 py-1 animate-fade-in">
                  <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-800">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">John Doe</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">john.doe@enterprise.com</p>
                    <div className="flex items-center gap-1 mt-2">
                      <span className="inline-flex items-center rounded-full bg-indigo-100 dark:bg-indigo-900/30 px-2 py-0.5 text-xs font-medium text-indigo-700 dark:text-indigo-400">
                        Pro Plan
                      </span>
                      <span className="inline-flex items-center rounded-full bg-green-100 dark:bg-green-900/30 px-2 py-0.5 text-xs font-medium text-green-700 dark:text-green-400">
                        Active
                      </span>
                    </div>
                  </div>

                  <div className="py-1">
                    <button className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center gap-3">
                      <User className="h-4 w-4" />
                      Profile Settings
                    </button>
                    <button className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center gap-3">
                      <Shield className="h-4 w-4" />
                      Security
                    </button>
                    <button className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center gap-3">
                      <Settings className="h-4 w-4" />
                      Preferences
                    </button>
                  </div>

                  <div className="border-t border-gray-200 dark:border-gray-800 py-1">
                    <button className="w-full px-4 py-2 text-left text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center gap-3">
                      <LogOut className="h-4 w-4" />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100vh-64px)]">
        {/* Premium Sidebar */}
        <aside className={`${sidebarCollapsed ? 'w-16' : 'w-64'} border-r bg-white dark:bg-gray-950 dark:border-gray-800 transition-all duration-300 flex flex-col`}>
          <nav className="flex-1 space-y-1 p-3">
            {navigationItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group relative ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25'
                      : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  <Icon className={`h-5 w-5 ${isActive ? 'text-white' : 'text-gray-500 dark:text-gray-400'}`} />
                  {!sidebarCollapsed && (
                    <>
                      <div className="flex-1 text-left">
                        <p className={`text-sm font-medium ${isActive ? 'text-white' : 'text-gray-900 dark:text-gray-100'}`}>
                          {item.label}
                        </p>
                        <p className={`text-xs ${isActive ? 'text-white/70' : 'text-gray-500 dark:text-gray-400'}`}>
                          {item.description}
                        </p>
                      </div>
                      {item.badge && (
                        <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400'
                        }`}>
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                  {sidebarCollapsed && (
                    <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
                      {item.label}
                    </div>
                  )}
                </button>
              );
            })}
          </nav>

          {!sidebarCollapsed && (
            <div className="p-3 border-t dark:border-gray-800">
              {/* Storage Overview */}
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 rounded-lg p-4 mb-3">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Database className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                    <span className="text-xs font-medium text-gray-700 dark:text-gray-300">Storage Usage</span>
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-400">68%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all" style={{ width: '68%' }}></div>
                </div>
                <div className="flex justify-between mt-2">
                  <span className="text-xs text-gray-500 dark:text-gray-400">68.4 GB used</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">of 100 GB</span>
                </div>
              </div>

              {/* Upgrade Card */}
              <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg p-4">
                <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -mr-10 -mt-10"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/10 rounded-full -ml-8 -mb-8"></div>
                <div className="relative">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap className="h-4 w-4 text-white" />
                    <span className="text-sm font-semibold text-white">Upgrade to Enterprise</span>
                  </div>
                  <p className="text-xs text-white/80 mb-3">
                    Unlimited storage, advanced AI, priority support
                  </p>
                  <button className="w-full px-3 py-1.5 bg-white/20 hover:bg-white/30 text-white text-xs font-medium rounded-md backdrop-blur transition-colors">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          )}
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900">
          {/* Notifications */}
          {success && (
            <div className="fixed top-20 right-6 max-w-sm animate-slide-in z-50">
              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-xl border border-green-200 dark:border-green-800 p-4">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    <div className="h-10 w-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                      <Check className="h-5 w-5 text-green-600 dark:text-green-400" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Success</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{success}</p>
                  </div>
                  <button onClick={() => setSuccess('')} className="flex-shrink-0 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="fixed top-20 right-6 max-w-sm animate-slide-in z-50">
              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-xl border border-red-200 dark:border-red-800 p-4">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    <div className="h-10 w-10 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                      <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Error</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{error}</p>
                  </div>
                  <button onClick={() => setError('')} className="flex-shrink-0 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Page Content */}
          <div className="p-6 lg:p-8">
            {/* Page Header */}
            <div className="mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {navigationItems.find(item => item.id === activeTab)?.label}
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    {navigationItems.find(item => item.id === activeTab)?.description}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-gray-100 dark:hover:bg-gray-800 h-9 px-3 text-gray-700 dark:text-gray-300">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </button>
                  <button className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-gray-100 dark:hover:bg-gray-800 h-9 px-3 text-gray-700 dark:text-gray-300">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Refresh
                  </button>
                </div>
              </div>
            </div>

            {/* Dynamic Content */}
            {activeTab === 'dashboard' && <PremiumDashboard />}
            {activeTab === 'smart' && <SmartFileManager />}
            {activeTab === 'files' && <PremiumFileManager showNotification={showNotification} />}
            {activeTab === 'chat' && <PremiumAIChat showNotification={showNotification} />}
            {activeTab === 'summarize' && <PremiumSummarizer showNotification={showNotification} />}
            {activeTab === 'ppt' && <PremiumPPTGenerator showNotification={showNotification} />}
          </div>
        </main>
      </div>
    </div>
  );
};

// Premium Dashboard Component
const PremiumDashboard: React.FC = () => {
  const stats = [
    { label: 'Total Files', value: '12,543', change: '+12%', trend: 'up', icon: Files },
    { label: 'Storage Used', value: '68.4 GB', change: '+5%', trend: 'up', icon: Database },
    { label: 'AI Operations', value: '1,234', change: '+23%', trend: 'up', icon: Sparkles },
    { label: 'Active Sessions', value: '8', change: '-2%', trend: 'down', icon: Activity }
  ];

  const recentFiles = [
    { name: 'Q4_Report_2023.pdf', size: '2.3 MB', modified: '2 hours ago', type: 'pdf' },
    { name: 'Product_Presentation.pptx', size: '8.7 MB', modified: '4 hours ago', type: 'ppt' },
    { name: 'Financial_Data.xlsx', size: '1.2 MB', modified: '1 day ago', type: 'excel' },
    { name: 'Meeting_Notes.docx', size: '156 KB', modified: '2 days ago', type: 'word' }
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-all">
              <div className="flex items-center justify-between mb-4">
                <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <span className={`inline-flex items-center gap-1 text-sm font-medium ${
                  stat.trend === 'up' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                }`}>
                  {stat.trend === 'up' ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
                  {stat.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Storage Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Storage Distribution</h3>
            <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
              <MoreVertical className="h-5 w-5" />
            </button>
          </div>
          <div className="h-64 flex items-center justify-center">
            <div className="relative">
              <div className="w-48 h-48 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 p-1">
                <div className="w-full h-full rounded-full bg-white dark:bg-gray-800 flex flex-col items-center justify-center">
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">68%</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Used</p>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
              <span className="text-sm text-gray-600 dark:text-gray-300">Documents (45%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-purple-500"></div>
              <span className="text-sm text-gray-600 dark:text-gray-300">Media (23%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-pink-500"></div>
              <span className="text-sm text-gray-600 dark:text-gray-300">Archives (20%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-gray-300"></div>
              <span className="text-sm text-gray-600 dark:text-gray-300">Other (12%)</span>
            </div>
          </div>
        </div>

        {/* Activity Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Weekly Activity</h3>
            <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
              <MoreVertical className="h-5 w-5" />
            </button>
          </div>
          <div className="h-64 flex items-end justify-between gap-2">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => (
              <div key={day} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-t-lg relative overflow-hidden" style={{ height: `${Math.random() * 200 + 50}px` }}>
                  <div className="absolute bottom-0 w-full bg-gradient-to-t from-indigo-500 to-purple-600" style={{ height: `${Math.random() * 100}%` }}></div>
                </div>
                <span className="text-xs text-gray-500 dark:text-gray-400">{day}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Files */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Files</h3>
            <button className="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium">
              View All
            </button>
          </div>
        </div>
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {recentFiles.map((file, idx) => (
            <div key={idx} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 flex items-center justify-center">
                    <FileText className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{file.name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{file.size} • {file.modified}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-md transition-colors">
                    <Download className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                  </button>
                  <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-md transition-colors">
                    <Share2 className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                  </button>
                  <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-md transition-colors">
                    <MoreVertical className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Premium File Manager
const PremiumFileManager: React.FC<{ showNotification: Function }> = ({ showNotification }) => {
  const [currentPath, setCurrentPath] = useState('.');
  const [files, setFiles] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);

  // Mock data for demonstration
  React.useEffect(() => {
    setFiles([
      { name: 'Documents', type: 'folder', size: '-', modified: new Date().toISOString() },
      { name: 'Images', type: 'folder', size: '-', modified: new Date().toISOString() },
      { name: 'Report.pdf', type: 'file', size: '2341234', modified: new Date().toISOString() },
      { name: 'Presentation.pptx', type: 'file', size: '8734521', modified: new Date().toISOString() },
      { name: 'Data.xlsx', type: 'file', size: '1234567', modified: new Date().toISOString() }
    ]);
  }, []);

  const formatFileSize = (size: string | number) => {
    if (size === '-' || !size) return '-';
    const bytes = typeof size === 'string' ? parseInt(size) : size;
    const units = ['B', 'KB', 'MB', 'GB'];
    let unitIndex = 0;
    let fileSize = bytes;
    while (fileSize >= 1024 && unitIndex < units.length - 1) {
      fileSize /= 1024;
      unitIndex++;
    }
    return `${fileSize.toFixed(1)} ${units[unitIndex]}`;
  };

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm">
              <button className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300">
                Home
              </button>
              <ChevronRight className="h-4 w-4 text-gray-400" />
              <span className="text-gray-900 dark:text-white font-medium">Documents</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* View Mode */}
            <div className="flex items-center bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded ${viewMode === 'list' ? 'bg-white dark:bg-gray-600 shadow-sm' : ''} transition-all`}
              >
                <List className="h-4 w-4 text-gray-600 dark:text-gray-300" />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded ${viewMode === 'grid' ? 'bg-white dark:bg-gray-600 shadow-sm' : ''} transition-all`}
              >
                <Grid className="h-4 w-4 text-gray-600 dark:text-gray-300" />
              </button>
            </div>

            {/* Actions */}
            <button className="inline-flex items-center justify-center rounded-lg text-sm font-medium transition-colors bg-indigo-600 hover:bg-indigo-700 text-white h-9 px-4">
              <Upload className="h-4 w-4 mr-2" />
              Upload
            </button>
            <button className="inline-flex items-center justify-center rounded-lg text-sm font-medium transition-colors bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 h-9 px-4">
              <FolderPlus className="h-4 w-4 mr-2" />
              New Folder
            </button>
          </div>
        </div>
      </div>

      {/* Files Grid/List */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
        {viewMode === 'list' ? (
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left p-4">
                  <input type="checkbox" className="rounded border-gray-300 dark:border-gray-600" />
                </th>
                <th className="text-left p-4 text-sm font-medium text-gray-700 dark:text-gray-300">Name</th>
                <th className="text-left p-4 text-sm font-medium text-gray-700 dark:text-gray-300">Size</th>
                <th className="text-left p-4 text-sm font-medium text-gray-700 dark:text-gray-300">Modified</th>
                <th className="text-right p-4 text-sm font-medium text-gray-700 dark:text-gray-300">Actions</th>
              </tr>
            </thead>
            <tbody>
              {files.map((file, idx) => (
                <tr key={idx} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                  <td className="p-4">
                    <input type="checkbox" className="rounded border-gray-300 dark:border-gray-600" />
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      {file.type === 'folder' ? (
                        <FolderOpen className="h-5 w-5 text-blue-500" />
                      ) : (
                        <FileText className="h-5 w-5 text-gray-400" />
                      )}
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{file.name}</span>
                    </div>
                  </td>
                  <td className="p-4 text-sm text-gray-500 dark:text-gray-400">
                    {formatFileSize(file.size)}
                  </td>
                  <td className="p-4 text-sm text-gray-500 dark:text-gray-400">
                    {new Date(file.modified).toLocaleDateString()}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-md transition-colors">
                        <Download className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                      </button>
                      <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-md transition-colors">
                        <Share2 className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                      </button>
                      <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-md transition-colors">
                        <Trash2 className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 p-6">
            {files.map((file, idx) => (
              <div key={idx} className="flex flex-col items-center p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-lg cursor-pointer transition-colors">
                {file.type === 'folder' ? (
                  <FolderOpen className="h-12 w-12 text-blue-500 mb-2" />
                ) : (
                  <FileText className="h-12 w-12 text-gray-400 mb-2" />
                )}
                <span className="text-sm text-center text-gray-700 dark:text-gray-300 truncate w-full">
                  {file.name}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {formatFileSize(file.size)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Premium AI Chat
const PremiumAIChat: React.FC<{ showNotification: Function }> = ({ showNotification }) => {
  const [messages, setMessages] = useState<any[]>([
    { role: 'ai', content: 'Hello! I\'m your AI assistant powered by Gemini. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const aiMessage = { role: 'ai', content: 'I understand your request. Let me help you with that...' };
      setMessages(prev => [...prev, aiMessage]);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 h-[700px] flex flex-col">
      {/* Chat Header */}
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <Bot className="h-6 w-6 text-white" />
              </div>
              <span className="absolute bottom-0 right-0 h-3 w-3 bg-green-500 border-2 border-white dark:border-gray-800 rounded-full"></span>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">AI Assistant</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Powered by Gemini 2.0</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
              <Settings className="h-5 w-5 text-gray-500 dark:text-gray-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[70%] ${
              msg.role === 'user'
                ? 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white p-4 rounded-2xl rounded-tr-sm'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white p-4 rounded-2xl rounded-tl-sm'
            }`}>
              <p className="text-sm">{msg.content}</p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-2xl rounded-tl-sm">
              <div className="flex gap-2">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-6 border-t border-gray-200 dark:border-gray-700">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Type your message..."
            className="flex-1 px-4 py-2 bg-gray-100 dark:bg-gray-700 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400"
          />
          <button
            onClick={sendMessage}
            disabled={loading}
            className="px-6 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:shadow-lg disabled:opacity-50 transition-all font-medium"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

// Premium Summarizer
const PremiumSummarizer: React.FC<{ showNotification: Function }> = ({ showNotification }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Document Summarizer</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400">Upload documents to generate AI-powered summaries</p>
    </div>
  );
};

// Premium PPT Generator
const PremiumPPTGenerator: React.FC<{ showNotification: Function }> = ({ showNotification }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Presentation Generator</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400">Create professional presentations with AI</p>
    </div>
  );
};

export default EnterpriseApp;