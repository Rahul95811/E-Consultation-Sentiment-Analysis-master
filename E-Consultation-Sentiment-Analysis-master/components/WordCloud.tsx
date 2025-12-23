import React from 'react';
import { WordCloudItem } from '../types';
import { TagIcon } from './icons';

interface WordCloudProps {
  data: WordCloudItem[];
  selectedKeyword: string | null;
  onKeywordSelect: (keyword: string | null) => void;
}

const WordCloud: React.FC<WordCloudProps> = ({ data, selectedKeyword, onKeywordSelect }) => {
  // Normalize font sizes for the cloud display
  const values = data.map(item => item.value);
  const minVal = values.length > 0 ? Math.min(...values) : 0;
  const maxVal = values.length > 0 ? Math.max(...values) : 0;

  const getFontSize = (value: number) => {
    if (maxVal === minVal || data.length < 2) {
      return 'text-base'; // 1rem for single or same-value items
    }
    // Normalize value from 0 to 1
    const normalized = (value - minVal) / (maxVal - minVal);
    // Scale to a font size range, e.g., from text-xs to text-xl
    if (normalized > 0.8) return 'text-xl font-bold';
    if (normalized > 0.6) return 'text-lg font-semibold';
    if (normalized > 0.4) return 'text-base font-medium';
    if (normalized > 0.2) return 'text-sm';
    return 'text-xs';
  };
  
  const handleKeywordClick = (keyword: string) => {
    if (selectedKeyword === keyword) {
      onKeywordSelect(null); // Deselect if clicked again
    } else {
      onKeywordSelect(keyword);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
      <div className="flex items-center mb-4">
        <TagIcon className="h-6 w-6 text-blue-500 mr-3"/>
        <h2 className="text-xl font-bold text-gray-800">Keyword Cloud</h2>
      </div>
      <p className="text-sm text-gray-500 mb-4">Click a keyword to filter comments. Click again to clear.</p>
      
      {data.length === 0 ? (
        <div className="text-center py-5 text-sm text-gray-500">No keywords to display.</div>
      ) : (
        <div className="flex flex-wrap gap-3 justify-center items-center">
          {data.map((item) => (
            <button
              key={item.text}
              onClick={() => handleKeywordClick(item.text)}
              className={`
                px-3 py-1.5 rounded-full transition-all duration-200 ease-in-out transform hover:scale-105
                ${getFontSize(item.value)}
                ${selectedKeyword === item.text
                  ? 'bg-blue-600 text-white shadow-md ring-2 ring-offset-2 ring-blue-500'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }
              `}
              aria-pressed={selectedKeyword === item.text}
            >
              {item.text}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default WordCloud;
