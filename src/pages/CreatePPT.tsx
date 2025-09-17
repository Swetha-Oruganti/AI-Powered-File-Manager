import React from 'react';
import PPTGenerator from '../components/PPTGenerator';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const CreatePPT: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <Link
              to="/"
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">Create Presentation</h1>
          </div>
          <p className="text-gray-600 ml-11">
            Design professional presentations with AI assistance
          </p>
        </div>
      </div>

      {/* PPT Generator */}
      <PPTGenerator />
    </div>
  );
};

export default CreatePPT;