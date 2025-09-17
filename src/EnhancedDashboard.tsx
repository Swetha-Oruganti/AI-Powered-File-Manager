import React, { useState, useEffect } from 'react';
import {
  HardDrive,
  Monitor,
  Cpu,
  Activity,
  Zap,
  Database,
  TrendingUp,
  TrendingDown,
  FolderOpen,
  FileText,
  Image,
  Video,
  Music,
  Archive,
  Presentation,
  MessageSquare,
  Sparkles,
  FolderTree,
  Server,
  ChevronRight,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

interface DriveInfo {
  drive: string;
  total: number;
  free: number;
  used: number;
  usedPercent: number;
}

interface SystemInfo {
  drives: DriveInfo[];
  totalPC: {
    total: number;
    free: number;
    used: number;
    usedPercent: number;
  };
  platform: string;
  hostname: string;
  totalMemory: number;
  freeMemory: number;
  cpuCores: number;
}

const EnhancedDashboard: React.FC = () => {
  const [systemInfo, setSystemInfo] = useState<SystemInfo | null>(null);
  const [performance, setPerformance] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    loadSystemInfo();
    loadPerformance();

    const interval = setInterval(() => {
      setCurrentTime(new Date());
      loadPerformance();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const loadSystemInfo = async () => {
    try {
      const response = await axios.get(`${API_BASE}/system/storage`);
      setSystemInfo(response.data);
    } catch (error) {
      console.error('Failed to load system info:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadPerformance = async () => {
    try {
      const response = await axios.get(`${API_BASE}/system/performance`);
      setPerformance(response.data);
    } catch (error) {
      console.error('Failed to load performance:', error);
    }
  };

  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return '0 GB';
    const gb = bytes / (1024 ** 3);
    const tb = bytes / (1024 ** 4);

    if (tb >= 1) {
      return `${tb.toFixed(2)} TB`;
    }
    return `${gb.toFixed(2)} GB`;
  };

  const getStorageColor = (percent: number): string => {
    if (percent >= 90) return 'from-red-500 to-red-600';
    if (percent >= 75) return 'from-orange-500 to-orange-600';
    if (percent >= 50) return 'from-yellow-500 to-yellow-600';
    return 'from-green-500 to-green-600';
  };

  const getStorageIcon = (percent: number) => {
    if (percent >= 90) return AlertCircle;
    if (percent >= 75) return TrendingUp;
    return CheckCircle;
  };

  const features = [
    {
      title: 'Smart Manager',
      desc: 'AI-powered file organization',
      icon: FolderTree,
      color: 'from-indigo-500 to-indigo-600',
      link: 'smart'
    },
    {
      title: 'File Manager',
      desc: 'Browse and manage files',
      icon: FolderOpen,
      color: 'from-blue-500 to-blue-600',
      link: 'files'
    },
    {
      title: 'AI Chat',
      desc: 'Chat with Gemini AI',
      icon: MessageSquare,
      color: 'from-purple-500 to-purple-600',
      link: 'chat'
    },
    {
      title: 'Summarizer',
      desc: 'Summarize documents',
      icon: FileText,
      color: 'from-green-500 to-green-600',
      link: 'summarize'
    },
    {
      title: 'PPT Generator',
      desc: 'Create presentations',
      icon: Presentation,
      color: 'from-orange-500 to-orange-600',
      link: 'ppt'
    },
    {
      title: 'AI Powered',
      desc: 'Gemini 2.0 Technology',
      icon: Sparkles,
      color: 'from-pink-500 to-pink-600',
      link: null
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">
                Welcome to AI File Manager Pro
              </h1>
              <p className="text-blue-100 text-lg">
                Intelligent file management powered by Gemini AI
              </p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold">{currentTime.toLocaleTimeString()}</p>
              <p className="text-blue-100">{currentTime.toLocaleDateString()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 -mt-8">
        {/* Total PC Storage Card */}
        {systemInfo && (
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Monitor className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">This PC Storage</h2>
                  <p className="text-gray-500">{systemInfo.hostname}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-gray-900">{formatBytes(systemInfo.totalPC.total)}</p>
                <p className="text-sm text-gray-500">Total Capacity</p>
              </div>
            </div>

            {/* Total Storage Bar */}
            <div className="mb-6">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">
                  Used: {formatBytes(systemInfo.totalPC.used)} ({systemInfo.totalPC.usedPercent}%)
                </span>
                <span className="text-gray-600">
                  Free: {formatBytes(systemInfo.totalPC.free)}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-6 overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${getStorageColor(systemInfo.totalPC.usedPercent)} transition-all duration-500 flex items-center justify-end pr-2`}
                  style={{ width: `${systemInfo.totalPC.usedPercent}%` }}
                >
                  <span className="text-xs text-white font-semibold">
                    {systemInfo.totalPC.usedPercent}%
                  </span>
                </div>
              </div>
            </div>

            {/* Individual Drives */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {systemInfo.drives.map((drive, idx) => {
                const StatusIcon = getStorageIcon(drive.usedPercent);
                return (
                  <div key={idx} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-5 border border-gray-200 hover:shadow-lg transition-shadow">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow">
                          <HardDrive className="w-6 h-6 text-gray-600" />
                        </div>
                        <div>
                          <p className="font-bold text-gray-900 text-lg">{drive.drive}</p>
                          <p className="text-xs text-gray-500">Local Disk</p>
                        </div>
                      </div>
                      <StatusIcon className={`w-5 h-5 ${
                        drive.usedPercent >= 90 ? 'text-red-500' :
                        drive.usedPercent >= 75 ? 'text-orange-500' :
                        'text-green-500'
                      }`} />
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Capacity</span>
                        <span className="font-semibold text-gray-900">{formatBytes(drive.total)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Used</span>
                        <span className="font-semibold text-gray-900">{formatBytes(drive.used)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Free</span>
                        <span className="font-semibold text-green-600">{formatBytes(drive.free)}</span>
                      </div>

                      <div className="pt-2">
                        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                          <div
                            className={`h-full bg-gradient-to-r ${getStorageColor(drive.usedPercent)} transition-all duration-500`}
                            style={{ width: `${drive.usedPercent}%` }}
                          />
                        </div>
                        <p className="text-xs text-gray-500 mt-1 text-center">
                          {drive.usedPercent}% Used
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* System Performance */}
        {performance && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* CPU Usage */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <Cpu className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">CPU</p>
                    <p className="text-xs text-gray-500">{performance.cpu.cores} Cores</p>
                  </div>
                </div>
                <p className="text-2xl font-bold text-purple-600">{performance.cpu.usage}%</p>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="h-full bg-gradient-to-r from-purple-500 to-purple-600 rounded-full transition-all"
                  style={{ width: `${performance.cpu.usage}%` }}
                />
              </div>
            </div>

            {/* Memory Usage */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                    <Database className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Memory</p>
                    <p className="text-xs text-gray-500">{formatBytes(performance.memory.total)}</p>
                  </div>
                </div>
                <p className="text-2xl font-bold text-green-600">{performance.memory.usedPercent}%</p>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="h-full bg-gradient-to-r from-green-500 to-green-600 rounded-full transition-all"
                  style={{ width: `${performance.memory.usedPercent}%` }}
                />
              </div>
            </div>

            {/* System Uptime */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                    <Activity className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Uptime</p>
                    <p className="text-xs text-gray-500">System Running</p>
                  </div>
                </div>
                <p className="text-2xl font-bold text-blue-600">
                  {Math.floor(performance.uptime / 3600)}h
                </p>
              </div>
              <p className="text-sm text-gray-600">
                Platform: {performance.platform} ({performance.arch})
              </p>
            </div>
          </div>
        )}

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="group relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:-translate-y-1"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity`} />
                <div className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 text-lg mb-1">{feature.title}</h3>
                      <p className="text-sm text-gray-600">{feature.desc}</p>
                    </div>
                    {feature.link && (
                      <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-4 text-white">
            <p className="text-3xl font-bold">24/7</p>
            <p className="text-sm opacity-90">AI Support</p>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-4 text-white">
            <p className="text-3xl font-bold">100%</p>
            <p className="text-sm opacity-90">Secure</p>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-4 text-white">
            <p className="text-3xl font-bold">Fast</p>
            <p className="text-sm opacity-90">Processing</p>
          </div>
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-4 text-white">
            <p className="text-3xl font-bold">Smart</p>
            <p className="text-sm opacity-90">AI Engine</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnhancedDashboard;