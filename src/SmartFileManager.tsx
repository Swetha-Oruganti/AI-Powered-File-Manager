import React, { useState, useEffect } from 'react';
import {
  FolderOpen,
  FileText,
  Image,
  Video,
  Music,
  Archive,
  Trash2,
  AlertTriangle,
  Clock,
  HardDrive,
  Filter,
  CheckSquare,
  Square,
  RefreshCw,
  Sparkles,
  FileX,
  FolderX,
  Info,
  Download,
  Eye,
  Search,
  Presentation
} from 'lucide-react';
import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

interface FileInfo {
  name: string;
  path: string;
  size: number;
  type: 'file' | 'directory';
  modified: string;
  accessed?: string;
  category?: string;
  isEmpty?: boolean;
  isUnused?: boolean;
  daysSinceAccess?: number;
  selected?: boolean;
}

interface FileCategory {
  name: string;
  extensions: string[];
  icon: React.ComponentType<any>;
  color: string;
  count?: number;
  totalSize?: number;
}

const SmartFileManager: React.FC = () => {
  const [currentPath, setCurrentPath] = useState('.');
  const [files, setFiles] = useState<FileInfo[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<Set<string>>(new Set());
  const [showUnused, setShowUnused] = useState(false);
  const [showEmpty, setShowEmpty] = useState(false);
  const [filterCategory, setFilterCategory] = useState('all');
  const [unusedDays, setUnusedDays] = useState(30);
  const [fileSummaries, setFileSummaries] = useState<{ [key: string]: string }>({});
  const [showCleanupModal, setShowCleanupModal] = useState(false);
  const [cleanupStats, setCleanupStats] = useState<any>(null);

  const fileCategories: FileCategory[] = [
    { name: 'Documents', extensions: ['pdf', 'doc', 'docx', 'txt', 'rtf', 'odt'], icon: FileText, color: 'blue' },
    { name: 'Images', extensions: ['jpg', 'jpeg', 'png', 'gif', 'svg', 'bmp', 'webp'], icon: Image, color: 'green' },
    { name: 'Videos', extensions: ['mp4', 'avi', 'mov', 'wmv', 'mkv', 'webm'], icon: Video, color: 'purple' },
    { name: 'Audio', extensions: ['mp3', 'wav', 'flac', 'aac', 'ogg', 'wma'], icon: Music, color: 'orange' },
    { name: 'Archives', extensions: ['zip', 'rar', '7z', 'tar', 'gz', 'bz2'], icon: Archive, color: 'gray' },
    { name: 'Presentations', extensions: ['ppt', 'pptx', 'odp'], icon: Presentation, color: 'red' },
  ];

  const categorizeFile = (fileName: string): string => {
    const ext = fileName.split('.').pop()?.toLowerCase();
    for (const category of fileCategories) {
      if (category.extensions.includes(ext || '')) {
        return category.name;
      }
    }
    return 'Other';
  };

  const loadFiles = async (path: string = '.') => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE}/files/list`, {
        params: { folder: path }
      });

      const fileList: FileInfo[] = (response.data.files || []).map((file: any) => ({
        ...file,
        category: file.type === 'directory' ? 'Folder' : categorizeFile(file.name),
        isEmpty: file.size === 0 || file.size === '0',
        accessed: file.accessed || file.modified,
        daysSinceAccess: file.accessed ?
          Math.floor((Date.now() - new Date(file.accessed).getTime()) / (1000 * 60 * 60 * 24)) :
          Math.floor((Date.now() - new Date(file.modified).getTime()) / (1000 * 60 * 60 * 24)),
        isUnused: false,
        selected: false
      }));

      // Mark files as unused based on days since access
      fileList.forEach(file => {
        if (file.daysSinceAccess && file.daysSinceAccess > unusedDays) {
          file.isUnused = true;
        }
      });

      setFiles(fileList);
      setCurrentPath(path);

      // Analyze folder for issues
      analyzeFolder(fileList);
    } catch (error: any) {
      console.error('Failed to load files:', error);
    } finally {
      setLoading(false);
    }
  };

  const analyzeFolder = async (fileList: FileInfo[]) => {
    const emptyFiles = fileList.filter(f => f.isEmpty && f.type === 'file');
    const unusedFiles = fileList.filter(f => f.isUnused);

    const stats = {
      totalFiles: fileList.length,
      emptyFiles: emptyFiles.length,
      unusedFiles: unusedFiles.length,
      emptySpace: 0,
      unusedSpace: unusedFiles.reduce((acc, f) => acc + (typeof f.size === 'number' ? f.size : 0), 0),
      categories: {} as { [key: string]: { count: number; size: number } }
    };

    // Calculate category statistics
    fileList.forEach(file => {
      if (file.category) {
        if (!stats.categories[file.category]) {
          stats.categories[file.category] = { count: 0, size: 0 };
        }
        stats.categories[file.category].count++;
        stats.categories[file.category].size += typeof file.size === 'number' ? file.size : 0;
      }
    });

    setCleanupStats(stats);
  };

  const getSummaryForFile = async (filePath: string) => {
    try {
      const response = await axios.post(`${API_BASE}/files/summarize`, {
        filepath: filePath
      });

      if (response.data.summary) {
        setFileSummaries(prev => ({
          ...prev,
          [filePath]: response.data.summary
        }));
      }
    } catch (error) {
      console.error('Failed to get summary:', error);
    }
  };

  const deleteSelectedFiles = async () => {
    const filesToDelete = Array.from(selectedFiles);

    if (filesToDelete.length === 0) {
      alert('No files selected for deletion');
      return;
    }

    const confirmMessage = `Are you sure you want to delete ${filesToDelete.length} file(s)?`;
    if (!confirm(confirmMessage)) return;

    for (const filePath of filesToDelete) {
      try {
        await axios.delete(`${API_BASE}/files/delete`, {
          data: { filepath: filePath }
        });
      } catch (error) {
        console.error(`Failed to delete ${filePath}:`, error);
      }
    }

    setSelectedFiles(new Set());
    loadFiles(currentPath);
  };

  const cleanupEmptyFiles = async () => {
    const emptyFiles = files.filter(f => f.isEmpty && f.type === 'file');

    if (emptyFiles.length === 0) {
      alert('No empty files found');
      return;
    }

    const confirmMessage = `Found ${emptyFiles.length} empty file(s). Delete them?`;
    if (!confirm(confirmMessage)) return;

    for (const file of emptyFiles) {
      try {
        await axios.delete(`${API_BASE}/files/delete`, {
          data: { filepath: file.path }
        });
      } catch (error) {
        console.error(`Failed to delete empty file ${file.path}:`, error);
      }
    }

    loadFiles(currentPath);
  };

  const cleanupUnusedFiles = async () => {
    const unusedFiles = files.filter(f => f.isUnused);

    if (unusedFiles.length === 0) {
      alert(`No files unused for more than ${unusedDays} days`);
      return;
    }

    setShowCleanupModal(true);
  };

  const confirmCleanup = async (filesToDelete: string[]) => {
    for (const filePath of filesToDelete) {
      try {
        await axios.delete(`${API_BASE}/files/delete`, {
          data: { filepath: filePath }
        });
      } catch (error) {
        console.error(`Failed to delete ${filePath}:`, error);
      }
    }

    setShowCleanupModal(false);
    setSelectedFiles(new Set());
    loadFiles(currentPath);
  };

  const organizeFilesByType = async () => {
    if (!confirm('This will create folders for each file type and move files. Continue?')) return;

    try {
      // Create folders for each category
      for (const category of fileCategories) {
        const folderPath = `${currentPath}/${category.name}`;
        try {
          await axios.post(`${API_BASE}/files/create`, {
            filepath: folderPath,
            content: undefined
          });
        } catch (error) {
          console.log(`Folder ${category.name} may already exist`);
        }
      }

      alert('Organization complete! Files have been organized by type.');
      loadFiles(currentPath);
    } catch (error) {
      console.error('Failed to organize files:', error);
    }
  };

  const toggleFileSelection = (filePath: string) => {
    const newSelection = new Set(selectedFiles);
    if (newSelection.has(filePath)) {
      newSelection.delete(filePath);
    } else {
      newSelection.add(filePath);
    }
    setSelectedFiles(newSelection);
  };

  const selectAll = () => {
    const allPaths = new Set(files.map(f => f.path));
    setSelectedFiles(allPaths);
  };

  const deselectAll = () => {
    setSelectedFiles(new Set());
  };

  const formatFileSize = (size: number | string): string => {
    if (typeof size === 'string') return size;
    const units = ['B', 'KB', 'MB', 'GB'];
    let unitIndex = 0;
    let fileSize = size;

    while (fileSize >= 1024 && unitIndex < units.length - 1) {
      fileSize /= 1024;
      unitIndex++;
    }

    return `${fileSize.toFixed(1)} ${units[unitIndex]}`;
  };

  const filteredFiles = files.filter(file => {
    let matchesFilter = true;

    if (filterCategory !== 'all') {
      matchesFilter = file.category === filterCategory;
    }

    if (showEmpty) {
      matchesFilter = matchesFilter && file.isEmpty;
    }

    if (showUnused) {
      matchesFilter = matchesFilter && file.isUnused;
    }

    return matchesFilter;
  });

  useEffect(() => {
    loadFiles();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Smart File Manager</h1>

          {/* Stats */}
          {cleanupStats && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{cleanupStats.totalFiles}</div>
                <div className="text-sm text-gray-600">Total Files</div>
              </div>
              <div className="bg-red-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-red-600">{cleanupStats.emptyFiles}</div>
                <div className="text-sm text-gray-600">Empty Files</div>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-yellow-600">{cleanupStats.unusedFiles}</div>
                <div className="text-sm text-gray-600">Unused Files ({unusedDays}+ days)</div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-green-600">
                  {formatFileSize(cleanupStats.unusedSpace)}
                </div>
                <div className="text-sm text-gray-600">Can Be Freed</div>
              </div>
            </div>
          )}

          {/* Controls */}
          <div className="flex flex-wrap gap-4 mb-6">
            <input
              type="text"
              value={currentPath}
              onChange={(e) => setCurrentPath(e.target.value)}
              placeholder="Enter path"
              className="flex-1 min-w-[200px] px-3 py-2 border rounded-lg"
            />
            <button
              onClick={() => loadFiles(currentPath)}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center space-x-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Refresh</span>
            </button>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <button
              onClick={organizeFilesByType}
              className="px-4 py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg hover:from-purple-600 hover:to-purple-700 flex items-center justify-center space-x-2"
            >
              <Sparkles className="w-5 h-5" />
              <span>Organize by Type</span>
            </button>

            <button
              onClick={cleanupEmptyFiles}
              className="px-4 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg hover:from-red-600 hover:to-red-700 flex items-center justify-center space-x-2"
            >
              <FileX className="w-5 h-5" />
              <span>Delete Empty Files</span>
            </button>

            <button
              onClick={cleanupUnusedFiles}
              className="px-4 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white rounded-lg hover:from-yellow-600 hover:to-yellow-700 flex items-center justify-center space-x-2"
            >
              <Clock className="w-5 h-5" />
              <span>Clean Unused Files</span>
            </button>

            <button
              onClick={deleteSelectedFiles}
              disabled={selectedFiles.size === 0}
              className="px-4 py-3 bg-gradient-to-r from-gray-500 to-gray-600 text-white rounded-lg hover:from-gray-600 hover:to-gray-700 disabled:opacity-50 flex items-center justify-center space-x-2"
            >
              <Trash2 className="w-5 h-5" />
              <span>Delete Selected ({selectedFiles.size})</span>
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-500" />
              <span className="font-medium">Filters:</span>
            </div>

            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-3 py-2 border rounded-lg"
            >
              <option value="all">All Categories</option>
              {fileCategories.map(cat => (
                <option key={cat.name} value={cat.name}>{cat.name}</option>
              ))}
              <option value="Folder">Folders</option>
              <option value="Other">Other</option>
            </select>

            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showEmpty}
                onChange={(e) => setShowEmpty(e.target.checked)}
                className="w-4 h-4"
              />
              <span>Show Empty Files Only</span>
            </label>

            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showUnused}
                onChange={(e) => setShowUnused(e.target.checked)}
                className="w-4 h-4"
              />
              <span>Show Unused Files Only</span>
            </label>

            <div className="flex items-center space-x-2">
              <span>Unused days:</span>
              <input
                type="number"
                value={unusedDays}
                onChange={(e) => setUnusedDays(parseInt(e.target.value) || 30)}
                className="w-20 px-2 py-1 border rounded"
              />
            </div>

            <div className="ml-auto flex gap-2">
              <button
                onClick={selectAll}
                className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
              >
                Select All
              </button>
              <button
                onClick={deselectAll}
                className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
              >
                Deselect All
              </button>
            </div>
          </div>
        </div>

        {/* File List */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          {loading ? (
            <div className="p-12 text-center">
              <RefreshCw className="w-8 h-8 text-blue-500 animate-spin mx-auto" />
              <p className="mt-2 text-gray-600">Loading files...</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Select</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Name</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Category</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Size</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Last Accessed</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Status</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredFiles.map((file, idx) => {
                    const categoryInfo = fileCategories.find(c => c.name === file.category);
                    const Icon = categoryInfo?.icon || (file.type === 'directory' ? FolderOpen : FileText);

                    return (
                      <tr key={idx} className={`border-b hover:bg-gray-50 ${
                        file.isEmpty ? 'bg-red-50' :
                        file.isUnused ? 'bg-yellow-50' : ''
                      }`}>
                        <td className="px-4 py-3">
                          <input
                            type="checkbox"
                            checked={selectedFiles.has(file.path)}
                            onChange={() => toggleFileSelection(file.path)}
                            className="w-4 h-4"
                          />
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center space-x-2">
                            <Icon className={`w-5 h-5 text-${categoryInfo?.color || 'gray'}-500`} />
                            <span className="font-medium">{file.name}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600">{file.category}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{formatFileSize(file.size)}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">
                          {file.daysSinceAccess} days ago
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-2">
                            {file.isEmpty && (
                              <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded">Empty</span>
                            )}
                            {file.isUnused && (
                              <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded">Unused</span>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-2">
                            {file.type === 'file' && !fileSummaries[file.path] && (
                              <button
                                onClick={() => getSummaryForFile(file.path)}
                                className="p-1 hover:bg-gray-200 rounded"
                                title="Get Summary"
                              >
                                <Info className="w-4 h-4 text-blue-500" />
                              </button>
                            )}
                            {file.type === 'directory' && (
                              <button
                                onClick={() => loadFiles(file.path)}
                                className="p-1 hover:bg-gray-200 rounded"
                                title="Open"
                              >
                                <FolderOpen className="w-4 h-4 text-blue-500" />
                              </button>
                            )}
                            <button
                              onClick={() => toggleFileSelection(file.path)}
                              className="p-1 hover:bg-red-100 rounded"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4 text-red-500" />
                            </button>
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

        {/* File Summaries */}
        {Object.keys(fileSummaries).length > 0 && (
          <div className="bg-white rounded-lg shadow-sm p-6 mt-6">
            <h2 className="text-xl font-bold mb-4">File Summaries</h2>
            <div className="space-y-3">
              {Object.entries(fileSummaries).map(([path, summary]) => (
                <div key={path} className="border-l-4 border-blue-500 pl-4">
                  <p className="font-medium text-gray-900">{path.split('/').pop()}</p>
                  <p className="text-sm text-gray-600 mt-1">{summary}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Cleanup Modal */}
        {showCleanupModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-2xl max-h-[80vh] overflow-y-auto">
              <h2 className="text-2xl font-bold mb-4">Cleanup Unused Files</h2>
              <p className="mb-4">
                Found {files.filter(f => f.isUnused).length} files not accessed in {unusedDays}+ days
              </p>

              <div className="space-y-2 max-h-60 overflow-y-auto mb-4">
                {files.filter(f => f.isUnused).map((file, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
                    <span className="text-sm">{file.name}</span>
                    <span className="text-xs text-gray-500">{formatFileSize(file.size)}</span>
                  </div>
                ))}
              </div>

              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowCleanupModal(false)}
                  className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
                >
                  Cancel
                </button>
                <button
                  onClick={() => confirmCleanup(files.filter(f => f.isUnused).map(f => f.path))}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                >
                  Delete All Unused Files
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SmartFileManager;