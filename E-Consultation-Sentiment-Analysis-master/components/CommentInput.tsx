
import React from 'react';
import { SparklesIcon } from './icons';

interface CommentInputProps {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onSubmit: () => void;
  onUseSample: () => void;
  isLoading: boolean;
}

const CommentInput: React.FC<CommentInputProps> = ({ value, onChange, onSubmit, onUseSample, isLoading }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
      <label htmlFor="comments-input" className="block text-lg font-semibold text-gray-700 mb-2">
        Paste Comments Here
      </label>
      <p className="text-sm text-gray-500 mb-4">
        Enter all the comments received from the e-consultation. The AI will process them to generate insights.
      </p>
      <textarea
        id="comments-input"
        value={value}
        onChange={onChange}
        placeholder="e.g., 'The new proposal is excellent...' or paste a large block of text with multiple comments."
        className="w-full h-48 p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out text-sm"
        disabled={isLoading}
      />
      <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <button
          onClick={onUseSample}
          disabled={isLoading}
          className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-blue-600 bg-blue-100 rounded-md hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Use Sample Data
        </button>
        <button
          onClick={onSubmit}
          disabled={isLoading}
          className="w-full sm:w-auto flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-300 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Analyzing...' : (
            <>
              <SparklesIcon className="h-5 w-5 mr-2" />
              Analyze Comments
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default CommentInput;
