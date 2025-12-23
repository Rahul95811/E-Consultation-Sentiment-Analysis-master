
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t mt-auto">
      <div className="container mx-auto px-4 py-4 text-center text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} Ministry of Corporate Affairs. AI Analysis Tool.</p>
      </div>
    </footer>
  );
};

export default Footer;
