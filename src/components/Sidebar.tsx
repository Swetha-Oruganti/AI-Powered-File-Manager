import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  Folder,
  Clock,
  Star,
  Trash2,
  Share2,
  Settings,
  Bot,
  Sparkles,
  Shield,
  Cloud,
  HelpCircle,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Activity
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';

const Sidebar: React.FC = () => {
  const { state, dispatch } = useApp();
  const location = useLocation();

  const mainNavigation = [
    { name: 'Dashboard', href: '/', icon: Home, badge: null },
    { name: 'My Files', href: '/files', icon: Folder, badge: state.files.length },
    { name: 'Recent', href: '/recent', icon: Clock, badge: null },
    { name: 'Starred', href: '/starred', icon: Star, badge: state.files.filter(f => f.starred).length },
    { name: 'Shared', href: '/shared', icon: Share2, badge: null },
    { name: 'Trash', href: '/trash', icon: Trash2, badge: null },
  ];

  const aiFeatures = [
    { name: 'AI Organize', href: '/ai-organize', icon: Sparkles },
    { name: 'AI Assistant', href: '/ai-assistant', icon: Bot },
  ];

  const bottomNavigation = [
    { name: 'Settings', href: '/settings', icon: Settings },
    { name: 'Help', href: '/help', icon: HelpCircle },
  ];

  const storagePercentage = (state.user.storageUsed / state.user.storageTotal) * 100;

  return (
    <div className={`bg-gradient-to-b from-gray-900 to-gray-800 text-white shadow-2xl transition-all duration-300 ${
      state.sidebarOpen ? 'w-64' : 'w-20'
    }`}>
      <div className="flex flex-col h-full relative">
        {/* Logo and Toggle */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <Folder className="w-6 h-6 text-white" />
            </div>
            {state.sidebarOpen && (
              <div>
                <h1 className="text-xl font-bold">
                  FileManager
                </h1>
                <p className="text-xs text-gray-400">AI-Powered</p>
              </div>
            )}
          </div>
          <button
            onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
            className="p-1.5 rounded-lg hover:bg-gray-700 transition-colors"
          >
            {state.sidebarOpen ? (
              <ChevronLeft className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronRight className="w-5 h-5 text-gray-400" />
            )}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-4 py-6">
          {/* Main Navigation */}
          <div className="mb-6">
            {state.sidebarOpen && (
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-3 px-3">Main</p>
            )}
            {mainNavigation.map((item) => {
              const isActive = location.pathname === item.href;
              const Icon = item.icon;

              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`group flex items-center justify-between px-3 py-2.5 rounded-lg mb-1 text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-gray-700 text-white shadow-lg'
                      : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
                  }`}
                >
                  <div className="flex items-center">
                    <Icon className={`w-5 h-5 ${state.sidebarOpen ? 'mr-3' : 'mx-auto'}`} />
                    {state.sidebarOpen && <span>{item.name}</span>}
                  </div>
                  {state.sidebarOpen && item.badge !== null && item.badge > 0 && (
                    <span className="px-2 py-0.5 bg-blue-500 text-white text-xs rounded-full">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* AI Features */}
          <div className="mb-6">
            {state.sidebarOpen && (
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-3 px-3">AI Features</p>
            )}
            {aiFeatures.map((item) => {
              const isActive = location.pathname === item.href;
              const Icon = item.icon;

              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`group flex items-center px-3 py-2.5 rounded-lg mb-1 text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-purple-600 to-purple-700 text-white shadow-lg'
                      : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${state.sidebarOpen ? 'mr-3' : 'mx-auto'}`} />
                  {state.sidebarOpen && <span>{item.name}</span>}
                </Link>
              );
            })}
          </div>

          {/* Bottom Navigation */}
          <div>
            {state.sidebarOpen && (
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-3 px-3">System</p>
            )}
            {bottomNavigation.map((item) => {
              const isActive = location.pathname === item.href;
              const Icon = item.icon;

              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`group flex items-center px-3 py-2.5 rounded-lg mb-1 text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-gray-700 text-white shadow-lg'
                      : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${state.sidebarOpen ? 'mr-3' : 'mx-auto'}`} />
                  {state.sidebarOpen && <span>{item.name}</span>}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Storage Info & User Profile */}
        <div className="border-t border-gray-700">
          {/* Storage Info */}
          {state.sidebarOpen && (
            <div className="p-4">
              <div className="bg-gray-700/50 rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-sm font-medium text-gray-300">Storage</h3>
                  <span className="text-sm text-gray-400">
                    {Math.round(storagePercentage)}%
                  </span>
                </div>

                <div className="w-full bg-gray-600 rounded-full h-2 mb-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-1000 ${
                      storagePercentage > 80
                        ? 'bg-gradient-to-r from-red-500 to-red-600'
                        : storagePercentage > 60
                        ? 'bg-gradient-to-r from-yellow-500 to-yellow-600'
                        : 'bg-gradient-to-r from-blue-500 to-blue-600'
                    }`}
                    style={{ width: `${Math.min(storagePercentage, 100)}%` }}
                  />
                </div>

                <div className="flex justify-between text-xs text-gray-400">
                  <span>{state.user.storageUsed} GB used</span>
                  <span>{state.user.storageTotal} GB total</span>
                </div>
              </div>
            </div>
          )}

          {/* User Profile */}
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-sm font-bold">{state.user.name.split(' ').map(n => n[0]).join('')}</span>
                </div>
                {state.sidebarOpen && (
                  <div>
                    <p className="text-sm font-medium">{state.user.name}</p>
                    <p className="text-xs text-gray-400">Pro Plan</p>
                  </div>
                )}
              </div>
              {state.sidebarOpen && (
                <button className="text-gray-400 hover:text-white transition-colors">
                  <LogOut className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
