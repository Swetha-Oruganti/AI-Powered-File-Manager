import React, { useState } from 'react';
import { FileText, Loader, AlertCircle } from 'lucide-react';
import axios from 'axios';

interface FileSummarizerProps {
  fileId?: string;
  fileName?: string;
}

const FileSummarizer: React.FC<FileSummarizerProps> = ({ fileId, fileName }) => {
  const [file, setFile] = useState<File | null>(null);
  const [summary, setSummary] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setError('');
      setSummary('');
    }
  };

  const summarizeFile = async () => {
    if (!file) {
      setError('Please select a file first');
      return;
    }

    setIsLoading(true);
    setError('');

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post('http://localhost:5000/api/summarize', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setSummary(response.data.summary);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to summarize file');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center mb-4">
        <FileText className="w-6 h-6 text-blue-500 mr-2" />
        <h3 className="text-lg font-semibold">File Summarizer</h3>
      </div>

      {!fileName && (
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select a file to summarize
          </label>
          <input
            type="file"
            onChange={handleFileSelect}
            accept=".txt,.pdf,.doc,.docx"
            className="block w-full text-sm text-gray-500
              file:mr-4 file:py-2 file:px-4
              file:rounded-md file:border-0
              file:text-sm file:font-semibold
              file:bg-blue-50 file:text-blue-700
              hover:file:bg-blue-100
              cursor-pointer"
          />
        </div>
      )}

      {(file || fileName) && (
        <div className="mb-4 p-3 bg-gray-50 rounded-md">
          <p className="text-sm text-gray-600">
            <span className="font-medium">Selected file:</span> {file?.name || fileName}
          </p>
        </div>
      )}

      <button
        onClick={summarizeFile}
        disabled={!file || isLoading}
        className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
      >
        {isLoading ? (
          <>
            <Loader className="w-4 h-4 mr-2 animate-spin" />
            Summarizing...
          </>
        ) : (
          'Summarize File'
        )}
      </button>

      {error && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md flex items-start">
          <AlertCircle className="w-5 h-5 text-red-500 mr-2 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {summary && (
        <div className="mt-4">
          <h4 className="text-sm font-semibold text-gray-700 mb-2">Summary:</h4>
          <div className="p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-800 whitespace-pre-wrap">{summary}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default FileSummarizer;