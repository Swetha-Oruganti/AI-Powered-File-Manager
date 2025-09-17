import React, { useState, useEffect } from 'react';
import {
  FileText,
  Image,
  Video,
  Music,
  Archive,
  Copy,
  Clock,
  FileArchive,
  Cloud,
  HardDrive,
  TrendingUp,
  Upload,
  Download,
  FolderOpen,
  Sparkles,
  ChevronRight,
  Activity,
  FileUp,
  Bot,
  FolderSearch,
  Shield,
  Zap
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import EnhancedFileUpload from '../components/EnhancedFileUpload';
import FileList from '../components/FileList';
import ChatAssistant from '../components/ChatAssistant';
import axios from 'axios';

const Dashboard: React.FC = () => {
  const { state } = useApp();
  const [storageUsed, setStorageUsed] = useState(0);
  const [totalStorage] = useState(10737418240); // 10GB in bytes
  const [recentActivity, setRecentActivity] = useState<any[]>([]);
  const [aiSuggestions, setAiSuggestions] = useState<any[]>([]);
  const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false);

  useEffect(() => {
    // Calculate storage used
    const used = state.files.reduce((acc, file) => acc + file.size, 0);
    setStorageUsed(used);

    // Simulate recent activity
    const activities = [
      { id: 1, action: 'File uploaded', file: 'presentation.pptx', time: '2 minutes ago', icon: FileUp, color: 'text-green-500' },
      { id: 2, action: 'AI organized', file: '15 files', time: '1 hour ago', icon: Sparkles, color: 'text-purple-500' },
      { id: 3, action: 'File summarized', file: 'report.pdf', time: '3 hours ago', icon: FileText, color: 'text-blue-500' },
      { id: 4, action: 'Backup completed', file: '250 files', time: '1 day ago', icon: Cloud, color: 'text-cyan-500' },
    ];
    setRecentActivity(activities);
  }, [state.files]);

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  const storagePercentage = (storageUsed / totalStorage) * 100;

  const getAISuggestions = async () => {
    setIsLoadingSuggestions(true);
    try {
      const response = await axios.post('http://localhost:5000/api/chat', {
        message: 'Suggest 3 quick file organization tips based on common file management best practices'
      });

      const suggestions = [
        { id: 1, text: 'Clean up duplicate files in Documents folder', priority: 'high' },
        { id: 2, text: 'Archive old projects from last quarter', priority: 'medium' },
        { id: 3, text: 'Organize downloads by file type', priority: 'low' }
      ];
      setAiSuggestions(suggestions);
    } catch (error) {
      console.error('Error getting AI suggestions:', error);
    } finally {
      setIsLoadingSuggestions(false);
    }
  };

  const stats = [
    {
      name: 'Total Files',
      count: state.files.length,
      icon: FolderOpen,
      color: 'text-indigo-500',
      bgColor: 'bg-indigo-50',
      trend: '+12%',
      trendUp: true
    },
    {
      name: 'Documents',
      count: state.files.filter(f => f.category === 'Documents').length,
      icon: FileText,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50',
      trend: '+5%',
      trendUp: true
    },
    {
      name: 'Images',
      count: state.files.filter(f => f.category === 'Images').length,
      icon: Image,
      color: 'text-green-500',
      bgColor: 'bg-green-50',
      trend: '+18%',
      trendUp: true
    },
    {
      name: 'Videos',
      count: state.files.filter(f => f.category === 'Videos').length,
      icon: Video,
      color: 'text-purple-500',
      bgColor: 'bg-purple-50',
      trend: '-3%',
      trendUp: false
    },
    {
      name: 'Storage Used',
      count: formatBytes(storageUsed),
      icon: HardDrive,
      color: 'text-orange-500',
      bgColor: 'bg-orange-50',
      trend: `${Math.round(storagePercentage)}%`,
      trendUp: storagePercentage < 80
    },
  ];

  const quickActions = [
    {
      title: 'Upload Files',
      description: 'Drag and drop or browse',
      icon: Upload,
      color: 'from-blue-500 to-blue-600',
      action: () => console.log('Upload')
    },
    {
      title: 'AI Organize',
      description: 'Smart file organization',
      icon: Sparkles,
      color: 'from-purple-500 to-purple-600',
      action: () => console.log('Organize')
    },
    {
      title: 'Find Duplicates',
      description: 'Free up space',
      icon: Copy,
      color: 'from-red-500 to-red-600',
      action: () => console.log('Duplicates')
    },
    {
      title: 'Quick Backup',
      description: 'Secure your files',
      icon: Shield,
      color: 'from-green-500 to-green-600',
      action: () => console.log('Backup')
    },
  ];


  const recentFiles = state.files
    .sort((a, b) => b.lastModified.getTime() - a.lastModified.getTime())
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Header with Gradient */}
      <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative z-10">
          <h1 className="text-3xl font-bold mb-2">Welcome back, {state.user.name}! 👋</h1>
          <p className="text-blue-100">
            Your intelligent file management system is ready to help you stay organized
          </p>
          <div className="mt-4 flex items-center space-x-6">
            <div className="flex items-center">
              <Activity className="w-5 h-5 mr-2" />
              <span className="text-sm">{state.files.length} total files</span>
            </div>
            <div className="flex items-center">
              <TrendingUp className="w-5 h-5 mr-2" />
              <span className="text-sm">+23% this week</span>
            </div>
            <div className="flex items-center">
              <Zap className="w-5 h-5 mr-2" />
              <span className="text-sm">AI-powered</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards with Trends */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                  <Icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                {stat.trend && (
                  <span className={`text-xs font-medium ${stat.trendUp ? 'text-green-600' : 'text-red-600'}`}>
                    {stat.trend}
                  </span>
                )}
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{typeof stat.count === 'number' ? stat.count.toLocaleString() : stat.count}</p>
                <p className="text-sm text-gray-600 mt-1">{stat.name}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions Grid */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.title}
                onClick={action.action}
                className="relative overflow-hidden rounded-xl p-4 text-white transition-transform hover:scale-105"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${action.color}`}></div>
                <div className="relative z-10 flex flex-col items-start">
                  <Icon className="w-8 h-8 mb-3" />
                  <h3 className="font-semibold mb-1">{action.title}</h3>
                  <p className="text-xs opacity-90">{action.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Three Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Storage Overview */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Storage Overview</h3>
            <HardDrive className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Used Space</span>
                <span className="font-medium">{formatBytes(storageUsed)} / {formatBytes(totalStorage)}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className={`h-3 rounded-full transition-all ${
                    storagePercentage > 80 ? 'bg-red-500' : storagePercentage > 60 ? 'bg-yellow-500' : 'bg-blue-500'
                  }`}
                  style={{ width: `${Math.min(storagePercentage, 100)}%` }}
                ></div>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Documents</span>
                <span className="font-medium">2.3 GB</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Images</span>
                <span className="font-medium">1.8 GB</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Videos</span>
                <span className="font-medium">3.2 GB</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Other</span>
                <span className="font-medium">0.5 GB</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
            <Activity className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-3">
            {recentActivity.map((activity) => {
              const Icon = activity.icon;
              return (
                <div key={activity.id} className="flex items-start space-x-3">
                  <div className={`w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-4 h-4 ${activity.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                    <p className="text-xs text-gray-500">{activity.file} • {activity.time}</p>
                  </div>
                </div>
              );
            })}
            <button className="w-full text-center text-sm text-blue-600 hover:text-blue-700 font-medium pt-2">
              View all activity →
            </button>
          </div>
        </div>

        {/* AI Suggestions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">AI Suggestions</h3>
            <Bot className="w-5 h-5 text-gray-400" />
          </div>
          {aiSuggestions.length === 0 ? (
            <div className="text-center py-4">
              <button
                onClick={getAISuggestions}
                disabled={isLoadingSuggestions}
                className="px-4 py-2 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg hover:from-purple-600 hover:to-purple-700 transition-all disabled:opacity-50"
              >
                {isLoadingSuggestions ? 'Getting suggestions...' : 'Get AI Suggestions'}
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {aiSuggestions.map((suggestion) => (
                <div key={suggestion.id} className="p-3 bg-purple-50 rounded-lg border border-purple-100">
                  <div className="flex items-start justify-between">
                    <p className="text-sm text-gray-800 flex-1">{suggestion.text}</p>
                    <span className={`text-xs px-2 py-1 rounded-full ml-2 ${
                      suggestion.priority === 'high' ? 'bg-red-100 text-red-600' :
                      suggestion.priority === 'medium' ? 'bg-yellow-100 text-yellow-600' :
                      'bg-green-100 text-green-600'
                    }`}>
                      {suggestion.priority}
                    </span>
                  </div>
                </div>
              ))}
              <button className="w-full text-center text-sm text-purple-600 hover:text-purple-700 font-medium pt-2">
                Apply suggestions →
              </button>
            </div>
          )}
        </div>
      </div>

      {/* File Management Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Enhanced File Upload */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Upload & Organize</h3>
            <FileUp className="w-5 h-5 text-gray-400" />
          </div>
          <EnhancedFileUpload />
          <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-blue-800">
              <span className="font-semibold">Pro tip:</span> Our AI can automatically organize your files based on content, date, or type. Just upload and let the magic happen!
            </p>
          </div>
        </div>

        {/* AI Chat Assistant */}
        <div className="h-[500px]">
          <ChatAssistant />
        </div>
      </div>

      {/* Recent Files */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Recently Added Files</h2>
          <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
            View All →
          </button>
        </div>
        <FileList files={recentFiles} />
      </div>
    </div>
  );
};

export default Dashboard;
