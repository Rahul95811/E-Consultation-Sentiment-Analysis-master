
import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center my-10">
      <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      <p className="mt-4 text-gray-600 font-semibold">AI is analyzing the comments...</p>
      <p className="mt-1 text-sm text-gray-500">This may take a moment.</p>
    </div>
  );
};

export default Loader;
