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
  CheckCircle,
  Clock,
  Users,
  Shield,
  Globe,
  Wifi,
  Download,
  Upload,
  RefreshCw,
  MoreVertical,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3,
  PieChart,
  Calendar,
  Bell,
  Settings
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

const PremiumDashboard: React.FC = () => {
  const [systemInfo, setSystemInfo] = useState<SystemInfo | null>(null);
  const [performance, setPerformance] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState('overview');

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

  const stats = [
    {
      title: 'Total Storage',
      value: systemInfo ? formatBytes(systemInfo.totalPC.total) : '---',
      change: '+12%',
      trend: 'up',
      icon: Database,
      color: 'blue'
    },
    {
      title: 'Used Space',
      value: systemInfo ? formatBytes(systemInfo.totalPC.used) : '---',
      change: `${systemInfo?.totalPC.usedPercent || 0}%`,
      trend: 'up',
      icon: HardDrive,
      color: 'purple'
    },
    {
      title: 'System Memory',
      value: performance ? `${((performance.memory.used / (1024 ** 3))).toFixed(1)} GB` : '---',
      change: `${performance?.memory.usedPercent || 0}%`,
      trend: 'up',
      icon: Server,
      color: 'green'
    },
    {
      title: 'CPU Usage',
      value: performance ? `${performance.cpu.usage}%` : '---',
      change: `${performance?.cpu.cores || 0} cores`,
      trend: 'neutral',
      icon: Cpu,
      color: 'orange'
    }
  ];

  const quickActions = [
    { icon: FolderTree, label: 'Smart Organize', color: 'indigo' },
    { icon: Shield, label: 'Security Scan', color: 'green' },
    { icon: Zap, label: 'Speed Boost', color: 'yellow' },
    { icon: Globe, label: 'Network Status', color: 'blue' },
    { icon: RefreshCw, label: 'Sync Files', color: 'purple' },
    { icon: Settings, label: 'Settings', color: 'gray' }
  ];

  const recentActivity = [
    { icon: Upload, action: 'Uploaded', file: 'Report_Q4_2024.pdf', time: '2 minutes ago', color: 'green' },
    { icon: Download, action: 'Downloaded', file: 'Project_Assets.zip', time: '15 minutes ago', color: 'blue' },
    { icon: FileText, action: 'Modified', file: 'Presentation.pptx', time: '1 hour ago', color: 'orange' },
    { icon: FolderOpen, action: 'Created', file: 'New Project Folder', time: '3 hours ago', color: 'purple' }
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, any> = {
      blue: { bg: 'bg-blue-100', text: 'text-blue-600', border: 'border-blue-200', gradient: 'from-blue-500 to-blue-600' },
      purple: { bg: 'bg-purple-100', text: 'text-purple-600', border: 'border-purple-200', gradient: 'from-purple-500 to-purple-600' },
      green: { bg: 'bg-green-100', text: 'text-green-600', border: 'border-green-200', gradient: 'from-green-500 to-green-600' },
      orange: { bg: 'bg-orange-100', text: 'text-orange-600', border: 'border-orange-200', gradient: 'from-orange-500 to-orange-600' },
      indigo: { bg: 'bg-indigo-100', text: 'text-indigo-600', border: 'border-indigo-200', gradient: 'from-indigo-500 to-indigo-600' },
      yellow: { bg: 'bg-yellow-100', text: 'text-yellow-600', border: 'border-yellow-200', gradient: 'from-yellow-500 to-yellow-600' },
      gray: { bg: 'bg-gray-100', text: 'text-gray-600', border: 'border-gray-200', gradient: 'from-gray-500 to-gray-600' },
      red: { bg: 'bg-red-100', text: 'text-red-600', border: 'border-red-200', gradient: 'from-red-500 to-red-600' }
    };
    return colors[color] || colors.gray;
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl p-8 text-white shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back, Swetha!</h1>
            <p className="text-blue-100 text-lg">Here's your system overview for today</p>
            <div className="flex items-center gap-4 mt-4">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span className="text-sm">{currentTime.toLocaleTimeString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span className="text-sm">{currentTime.toLocaleDateString()}</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
              <p className="text-sm mb-1">System Health</p>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-2xl font-bold">Excellent</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          const colors = getColorClasses(stat.color);
          return (
            <div key={idx} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 ${colors.bg} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-6 h-6 ${colors.text}`} />
                  </div>
                  <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoreVertical className="w-5 h-5 text-gray-400" />
                  </button>
                </div>
                <h3 className="text-sm font-medium text-gray-600 mb-1">{stat.title}</h3>
                <div className="flex items-end justify-between">
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <div className={`flex items-center gap-1 text-sm ${
                    stat.trend === 'up' ? 'text-green-600' :
                    stat.trend === 'down' ? 'text-red-600' :
                    'text-gray-600'
                  }`}>
                    {stat.trend === 'up' && <TrendingUp className="w-4 h-4" />}
                    {stat.trend === 'down' && <TrendingDown className="w-4 h-4" />}
                    <span>{stat.change}</span>
                  </div>
                </div>
              </div>
              <div className={`h-1 bg-gradient-to-r ${colors.gradient}`}></div>
            </div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Storage Overview */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Storage Overview</h2>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">View Details</button>
          </div>

          {systemInfo && (
            <>
              {/* Total Storage Bar */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <Monitor className="w-5 h-5 text-gray-600" />
                    <span className="font-semibold text-gray-900">This PC</span>
                  </div>
                  <span className="text-sm text-gray-600">
                    {formatBytes(systemInfo.totalPC.used)} / {formatBytes(systemInfo.totalPC.total)}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-8 overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${getStorageColor(systemInfo.totalPC.usedPercent)} flex items-center justify-end pr-3 transition-all duration-500`}
                    style={{ width: `${systemInfo.totalPC.usedPercent}%` }}
                  >
                    <span className="text-xs text-white font-semibold">{systemInfo.totalPC.usedPercent}%</span>
                  </div>
                </div>
                <div className="flex justify-between mt-2 text-xs text-gray-500">
                  <span>0 GB</span>
                  <span>{formatBytes(systemInfo.totalPC.total)}</span>
                </div>
              </div>

              {/* Individual Drives */}
              <div className="space-y-4">
                {systemInfo.drives.map((drive, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                      <HardDrive className="w-5 h-5 text-gray-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-gray-900">{drive.drive} Drive</span>
                        <span className="text-sm text-gray-600">
                          {formatBytes(drive.free)} free
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${getStorageColor(drive.usedPercent)} transition-all duration-500`}
                          style={{ width: `${drive.usedPercent}%` }}
                        />
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-gray-700">{drive.usedPercent}%</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action, idx) => {
              const Icon = action.icon;
              const colors = getColorClasses(action.color);
              return (
                <button
                  key={idx}
                  className="p-4 rounded-xl border border-gray-200 hover:shadow-lg transition-all duration-300 group"
                >
                  <div className={`w-10 h-10 ${colors.bg} rounded-lg flex items-center justify-center mb-2 group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-5 h-5 ${colors.text}`} />
                  </div>
                  <p className="text-sm font-medium text-gray-700">{action.label}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Performance and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* System Performance */}
        {performance && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">System Performance</h2>
              <Activity className="w-5 h-5 text-gray-400" />
            </div>

            <div className="space-y-6">
              {/* CPU Usage */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-purple-600" />
                    <span className="text-sm font-medium text-gray-700">CPU Usage</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-900">{performance.cpu.usage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-purple-600 transition-all duration-300"
                    style={{ width: `${performance.cpu.usage}%` }}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">{performance.cpu.model}</p>
              </div>

              {/* Memory Usage */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-medium text-gray-700">Memory Usage</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-900">{performance.memory.usedPercent}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-green-500 to-green-600 transition-all duration-300"
                    style={{ width: `${performance.memory.usedPercent}%` }}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {formatBytes(performance.memory.used)} / {formatBytes(performance.memory.total)}
                </p>
              </div>

              {/* System Uptime */}
              <div className="p-4 bg-blue-50 rounded-xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Clock className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-700">System Uptime</p>
                      <p className="text-lg font-bold text-gray-900">
                        {Math.floor(performance.uptime / 3600)}h {Math.floor((performance.uptime % 3600) / 60)}m
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Recent Activity</h2>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">View All</button>
          </div>

          <div className="space-y-4">
            {recentActivity.map((activity, idx) => {
              const Icon = activity.icon;
              const colors = getColorClasses(activity.color);
              return (
                <div key={idx} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-xl transition-colors">
                  <div className={`w-10 h-10 ${colors.bg} rounded-lg flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${colors.text}`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">
                      {activity.action} <span className="text-gray-600">{activity.file}</span>
                    </p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* File Type Distribution */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">File Type Distribution</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {[
            { type: 'Documents', icon: FileText, count: '1,234', size: '2.3 GB', color: 'blue' },
            { type: 'Images', icon: Image, count: '5,678', size: '8.7 GB', color: 'green' },
            { type: 'Videos', icon: Video, count: '234', size: '45.6 GB', color: 'purple' },
            { type: 'Music', icon: Music, count: '890', size: '4.5 GB', color: 'orange' },
            { type: 'Archives', icon: Archive, count: '56', size: '12.3 GB', color: 'red' },
            { type: 'Others', icon: FileText, count: '345', size: '1.2 GB', color: 'gray' }
          ].map((type, idx) => {
            const Icon = type.icon;
            const colors = getColorClasses(type.color);
            return (
              <div key={idx} className="text-center group cursor-pointer">
                <div className={`w-full aspect-square ${colors.bg} rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-8 h-8 ${colors.text}`} />
                </div>
                <p className="text-sm font-medium text-gray-900">{type.type}</p>
                <p className="text-xs text-gray-500">{type.count} files</p>
                <p className="text-xs font-semibold text-gray-700">{type.size}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PremiumDashboard;