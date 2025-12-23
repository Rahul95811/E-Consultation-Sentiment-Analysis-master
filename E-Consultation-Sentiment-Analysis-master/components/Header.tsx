
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4">
        <h1 className="text-2xl font-bold text-gray-800 tracking-tight">E-Consultation Sentiment Analysis</h1>
        <p className="text-sm text-gray-500">AI-Powered Insights for Stakeholder Feedback</p>
      </div>
    </header>
  );
};

export default Header;
