import React from 'react';
import { AnalysisResult } from '../types';
import OverallSentiment from './OverallSentiment';
import WordCloud from './WordCloud';
import CommentList from './CommentList';
import SentimentOverTime from './SentimentOverTime';
import { DocumentTextIcon, ArrowDownTrayIcon } from './icons';

interface AnalysisResultsProps {
  results: AnalysisResult;
  selectedKeyword: string | null;
  onKeywordSelect: (keyword: string | null) => void;
}

const AnalysisResults: React.FC<AnalysisResultsProps> = ({ results, selectedKeyword, onKeywordSelect }) => {
  const filteredComments = React.useMemo(() => {
    if (!selectedKeyword) {
      return results.commentAnalyses;
    }
    // Use case-insensitive regex with word boundaries to match whole words in both original comment and summary
    const regex = new RegExp(`\\b${selectedKeyword}\\b`, 'i');
    return results.commentAnalyses.filter(comment =>
      regex.test(comment.originalComment) || regex.test(comment.summary)
    );
  }, [selectedKeyword, results.commentAnalyses]);

  const handleExportCSV = () => {
    const { overallSummary, overallSentiment, commentAnalyses } = results;
  
    // Helper to escape fields for CSV format
    const escapeCSV = (str: string | undefined | null): string => {
      if (str === undefined || str === null) return '';
      const result = String(str).replace(/"/g, '""');
      if (result.search(/("|,|\n)/g) >= 0) {
        return `"${result}"`;
      }
      return result;
    };
  
    const rows: string[][] = [];
  
    // Add Overall Summary
    rows.push(['Overall Summary', overallSummary]);
    rows.push([]); // Blank row
  
    // Add Sentiment Data
    rows.push(['Sentiment', 'Count']);
    rows.push(['Positive', String(overallSentiment.positive)]);
    rows.push(['Negative', String(overallSentiment.negative)]);
    rows.push(['Neutral', String(overallSentiment.neutral)]);
    rows.push([]); // Blank row
  
    // Add Individual Comments Header
    rows.push(["Comment Number", "Sentiment", "Summary", "Timestamp", "Original Comment"]);
  
    // Add Individual Comments Rows
    commentAnalyses.forEach((comment, index) => {
      rows.push([
        String(index + 1),
        comment.sentiment,
        comment.summary,
        comment.timestamp || 'N/A',
        comment.originalComment,
      ].map(escapeCSV)); // Escape each cell
    });
  
    const csvContent = rows.map(e => e.join(",")).join("\n");
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "sentiment_analysis_export.csv");
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      {/* Overall Summary */}
      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center">
            <DocumentTextIcon className="h-6 w-6 text-blue-500 mr-3"/>
            <h2 className="text-xl font-bold text-gray-800">Overall Summary</h2>
          </div>
          <button
            onClick={handleExportCSV}
            className="flex items-center px-4 py-2 text-sm font-medium text-blue-600 bg-blue-100 rounded-md hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            aria-label="Export results to CSV"
          >
            <ArrowDownTrayIcon className="h-4 w-4 mr-2" />
            Export CSV
          </button>
        </div>
        <p className="text-gray-600 leading-relaxed">{results.overallSummary}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Sentiment, Word Cloud, and Trend */}
        <div className="lg:col-span-2 space-y-8">
           <OverallSentiment data={results.overallSentiment} />
           <WordCloud
             data={results.wordCloud}
             selectedKeyword={selectedKeyword}
             onKeywordSelect={onKeywordSelect}
           />
           <SentimentOverTime comments={results.commentAnalyses} />
        </div>

        {/* Individual Comments */}
        <div className="lg:col-span-3">
           <CommentList
            comments={filteredComments}
            filteredBy={selectedKeyword}
            totalComments={results.commentAnalyses.length}
           />
        </div>
      </div>
    </div>
  );
};

export default AnalysisResults;