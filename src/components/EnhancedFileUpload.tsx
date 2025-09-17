import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import {
  Upload,
  FileText,
  Image,
  Video,
  Music,
  Archive,
  File,
  X,
  CheckCircle,
  AlertCircle,
  Loader,
  FileSpreadsheet,
  FileCode,
  Presentation,
  FolderPlus,
  Clock
} from 'lucide-react';
import axios from 'axios';
import { useApp } from '../contexts/AppContext';
import toast from 'react-hot-toast';

interface UploadFile {
  file: File;
  id: string;
  progress: number;
  status: 'pending' | 'uploading' | 'success' | 'error';
  error?: string;
}

const EnhancedFileUpload: React.FC = () => {
  const [files, setFiles] = useState<UploadFile[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const { dispatch } = useApp();

  const getFileIcon = (fileName: string) => {
    const extension = fileName.split('.').pop()?.toLowerCase();

    const iconMap: { [key: string]: React.ComponentType<any> } = {
      // Documents
      pdf: FileText,
      doc: FileText,
      docx: FileText,
      txt: FileText,
      rtf: FileText,

      // Presentations
      ppt: Presentation,
      pptx: Presentation,
      odp: Presentation,

      // Spreadsheets
      xls: FileSpreadsheet,
      xlsx: FileSpreadsheet,
      csv: FileSpreadsheet,

      // Images
      jpg: Image,
      jpeg: Image,
      png: Image,
      gif: Image,
      svg: Image,
      webp: Image,

      // Videos
      mp4: Video,
      avi: Video,
      mov: Video,
      wmv: Video,
      mkv: Video,

      // Audio
      mp3: Music,
      wav: Music,
      flac: Music,
      aac: Music,

      // Archives
      zip: Archive,
      rar: Archive,
      '7z': Archive,
      tar: Archive,
      gz: Archive,

      // Code
      js: FileCode,
      ts: FileCode,
      jsx: FileCode,
      tsx: FileCode,
      py: FileCode,
      java: FileCode,
      cpp: FileCode,
      c: FileCode,
      html: FileCode,
      css: FileCode,
      json: FileCode,
    };

    const Icon = iconMap[extension || ''] || File;
    return Icon;
  };

  const getFileCategory = (fileName: string): string => {
    const extension = fileName.split('.').pop()?.toLowerCase();

    const categoryMap: { [key: string]: string } = {
      // Documents
      pdf: 'Documents',
      doc: 'Documents',
      docx: 'Documents',
      txt: 'Documents',
      rtf: 'Documents',

      // Presentations
      ppt: 'Presentations',
      pptx: 'Presentations',
      odp: 'Presentations',

      // Spreadsheets
      xls: 'Spreadsheets',
      xlsx: 'Spreadsheets',
      csv: 'Spreadsheets',

      // Images
      jpg: 'Images',
      jpeg: 'Images',
      png: 'Images',
      gif: 'Images',
      svg: 'Images',
      webp: 'Images',

      // Videos
      mp4: 'Videos',
      avi: 'Videos',
      mov: 'Videos',
      wmv: 'Videos',
      mkv: 'Videos',

      // Audio
      mp3: 'Audio',
      wav: 'Audio',
      flac: 'Audio',
      aac: 'Audio',

      // Archives
      zip: 'Archives',
      rar: 'Archives',
      '7z': 'Archives',
      tar: 'Archives',
      gz: 'Archives',
    };

    return categoryMap[extension || ''] || 'Other';
  };

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const newFiles: UploadFile[] = acceptedFiles.map(file => ({
      file,
      id: Math.random().toString(36).substring(7),
      progress: 0,
      status: 'pending' as const,
    }));

    setFiles(prev => [...prev, ...newFiles]);
    setShowUploadModal(true);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/*': ['.pdf', '.doc', '.docx', '.ppt', '.pptx', '.xls', '.xlsx'],
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.svg'],
      'video/*': ['.mp4', '.avi', '.mov'],
      'audio/*': ['.mp3', '.wav', '.flac'],
      'text/*': ['.txt', '.csv'],
    }
  });

  const uploadFile = async (uploadFile: UploadFile) => {
    const formData = new FormData();
    formData.append('file', uploadFile.file);
    formData.append('category', getFileCategory(uploadFile.file.name));

    try {
      setFiles(prev => prev.map(f =>
        f.id === uploadFile.id
          ? { ...f, status: 'uploading', progress: 10 }
          : f
      ));

      const response = await axios.post('http://localhost:5000/api/files/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (progressEvent) => {
          if (progressEvent.total) {
            const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
            setFiles(prev => prev.map(f =>
              f.id === uploadFile.id
                ? { ...f, progress }
                : f
            ));
          }
        },
      });

      setFiles(prev => prev.map(f =>
        f.id === uploadFile.id
          ? { ...f, status: 'success', progress: 100 }
          : f
      ));

      // Add file to app state
      const newFile = {
        id: response.data.id || Math.random().toString(),
        name: uploadFile.file.name,
        size: uploadFile.file.size,
        type: uploadFile.file.type,
        category: getFileCategory(uploadFile.file.name),
        tags: [],
        starred: false,
        lastModified: new Date(),
        path: response.data.path || '/',
      };

      dispatch({ type: 'ADD_FILE', payload: newFile });
      toast.success(`${uploadFile.file.name} uploaded successfully!`);

    } catch (error: any) {
      console.error('Upload error:', error);
      setFiles(prev => prev.map(f =>
        f.id === uploadFile.id
          ? { ...f, status: 'error', error: error.response?.data?.error || 'Upload failed' }
          : f
      ));
      toast.error(`Failed to upload ${uploadFile.file.name}`);
    }
  };

  const uploadAll = async () => {
    setIsUploading(true);
    const pendingFiles = files.filter(f => f.status === 'pending');

    for (const file of pendingFiles) {
      await uploadFile(file);
    }

    setIsUploading(false);
  };

  const removeFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  };

  const clearCompleted = () => {
    setFiles(prev => prev.filter(f => f.status !== 'success'));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <>
      {/* Upload Area */}
      <div
        {...getRootProps()}
        className={`relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
          isDragActive
            ? 'border-blue-500 bg-blue-50'
            : 'border-gray-300 hover:border-gray-400 bg-gray-50 hover:bg-gray-100'
        }`}
      >
        <input {...getInputProps()} />

        <div className="flex flex-col items-center">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
            isDragActive ? 'bg-blue-100' : 'bg-gray-200'
          }`}>
            <Upload className={`w-8 h-8 ${isDragActive ? 'text-blue-500' : 'text-gray-500'}`} />
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {isDragActive ? 'Drop files here' : 'Drag & drop files here'}
          </h3>

          <p className="text-sm text-gray-600 mb-4">
            or click to browse from your computer
          </p>

          <div className="flex flex-wrap gap-2 justify-center">
            <span className="px-3 py-1 bg-white rounded-full text-xs text-gray-600 border">
              Documents
            </span>
            <span className="px-3 py-1 bg-white rounded-full text-xs text-gray-600 border">
              PPT/PPTX
            </span>
            <span className="px-3 py-1 bg-white rounded-full text-xs text-gray-600 border">
              Images
            </span>
            <span className="px-3 py-1 bg-white rounded-full text-xs text-gray-600 border">
              Videos
            </span>
            <span className="px-3 py-1 bg-white rounded-full text-xs text-gray-600 border">
              Spreadsheets
            </span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4 mt-4">
        <button
          onClick={() => setShowUploadModal(true)}
          className="flex items-center justify-center space-x-2 px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          <FolderPlus className="w-5 h-5" />
          <span>Upload Multiple Files</span>
        </button>

        <button
          onClick={() => {
            // Create PPT functionality
            window.location.href = '/create-ppt';
          }}
          className="flex items-center justify-center space-x-2 px-4 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
        >
          <Presentation className="w-5 h-5" />
          <span>Create Presentation</span>
        </button>
      </div>

      {/* Upload Modal */}
      {showUploadModal && files.length > 0 && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[80vh] overflow-hidden">
            <div className="p-6 border-b">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Upload Files</h2>
                <button
                  onClick={() => setShowUploadModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6 max-h-[50vh] overflow-y-auto">
              <div className="space-y-3">
                {files.map((file) => {
                  const Icon = getFileIcon(file.file.name);

                  return (
                    <div key={file.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                        <Icon className="w-6 h-6 text-gray-600" />
                      </div>

                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{file.file.name}</p>
                        <p className="text-xs text-gray-500">{formatFileSize(file.file.size)}</p>

                        {file.status === 'uploading' && (
                          <div className="mt-2">
                            <div className="w-full bg-gray-200 rounded-full h-1.5">
                              <div
                                className="bg-blue-500 h-1.5 rounded-full transition-all"
                                style={{ width: `${file.progress}%` }}
                              />
                            </div>
                          </div>
                        )}

                        {file.error && (
                          <p className="text-xs text-red-500 mt-1">{file.error}</p>
                        )}
                      </div>

                      <div className="flex items-center space-x-2">
                        {file.status === 'pending' && (
                          <span className="text-gray-400">
                            <Clock className="w-5 h-5" />
                          </span>
                        )}
                        {file.status === 'uploading' && (
                          <Loader className="w-5 h-5 text-blue-500 animate-spin" />
                        )}
                        {file.status === 'success' && (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        )}
                        {file.status === 'error' && (
                          <AlertCircle className="w-5 h-5 text-red-500" />
                        )}

                        {file.status !== 'uploading' && (
                          <button
                            onClick={() => removeFile(file.id)}
                            className="p-1 hover:bg-gray-200 rounded transition-colors"
                          >
                            <X className="w-4 h-4 text-gray-500" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="p-6 border-t bg-gray-50">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  {files.filter(f => f.status === 'success').length} of {files.length} files uploaded
                </div>

                <div className="flex items-center space-x-3">
                  {files.some(f => f.status === 'success') && (
                    <button
                      onClick={clearCompleted}
                      className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                    >
                      Clear Completed
                    </button>
                  )}

                  <button
                    onClick={uploadAll}
                    disabled={isUploading || files.every(f => f.status === 'success' || f.status === 'error')}
                    className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                  >
                    {isUploading ? 'Uploading...' : 'Upload All'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default EnhancedFileUpload;