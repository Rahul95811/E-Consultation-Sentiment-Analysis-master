
import React from 'react';
import { CommentAnalysis } from '../types';
import { ChatBubbleLeftRightIcon, CheckCircleIcon, XCircleIcon, MinusCircleIcon } from './icons';

interface CommentListProps {
  comments: CommentAnalysis[];
  filteredBy?: string | null;
  totalComments: number;
}

const SentimentBadge: React.FC<{ sentiment: 'Positive' | 'Negative' | 'Neutral' }> = ({ sentiment }) => {
  const baseClasses = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium';
  
  switch (sentiment) {
    case 'Positive':
      return <span className={`${baseClasses} bg-green-100 text-green-800`}><CheckCircleIcon className="h-4 w-4 mr-1"/>Positive</span>;
    case 'Negative':
      return <span className={`${baseClasses} bg-red-100 text-red-800`}><XCircleIcon className="h-4 w-4 mr-1"/>Negative</span>;
    case 'Neutral':
      return <span className={`${baseClasses} bg-slate-100 text-slate-800`}><MinusCircleIcon className="h-4 w-4 mr-1"/>Neutral</span>;
    default:
      return null;
  }
};


const CommentList: React.FC<CommentListProps> = ({ comments, filteredBy, totalComments }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
      <div className="flex items-center mb-4">
          <ChatBubbleLeftRightIcon className="h-6 w-6 text-blue-500 mr-3"/>
          <div>
            <h2 className="text-xl font-bold text-gray-800">Individual Comment Analysis</h2>
            {filteredBy && (
              <p className="text-sm text-gray-500" aria-live="polite">
                Showing <strong>{comments.length}</strong> of <strong>{totalComments}</strong> comments containing "<strong>{filteredBy}</strong>"
              </p>
            )}
          </div>
      </div>
      
      {comments.length === 0 && filteredBy && (
         <div className="text-center py-10 border-2 border-dashed border-gray-200 rounded-lg">
            <p className="text-gray-600 font-semibold">No Matching Comments Found</p>
            <p className="text-sm text-gray-500 mt-1">Try selecting another keyword.</p>
         </div>
      )}
      
      {comments.length > 0 && (<div className="max-h-[800px] overflow-y-auto pr-2 space-y-4">
        {comments.map((comment, index) => (
          <div key={index} className="border-b border-gray-200 pb-4 last:border-b-0">
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center text-sm font-semibold text-gray-700">
                <span>Comment #{index + 1}</span>
                {comment.timestamp && (
                  <>
                    <span className="mx-2 text-gray-300 font-light">|</span>
                    <span className="font-normal text-gray-500">{comment.timestamp}</span>
                  </>
                )}
              </div>
              <SentimentBadge sentiment={comment.sentiment} />
            </div>
            <p className="text-sm text-gray-800 font-medium italic mb-2">"{comment.summary}"</p>
            <p className="text-xs text-gray-500 leading-relaxed">{comment.originalComment}</p>
          </div>
        ))}
      </div>)}
    </div>
  );
};

export default CommentList;