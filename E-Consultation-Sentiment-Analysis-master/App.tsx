import React, { useState } from 'react';
import { AnalysisResult } from './types';
import { analyzeComments } from './services/geminiService';
import Header from './components/Header';
import Footer from './components/Footer';
import CommentInput from './components/CommentInput';
import AnalysisResults from './components/AnalysisResults';
import Loader from './components/Loader';

const App: React.FC = () => {
  const [commentsInput, setCommentsInput] = useState<string>('');
  const [selectedKeyword, setSelectedKeyword] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyzeClick = async () => {
    if (!commentsInput.trim()) {
      setError('Please enter some comments to analyze.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);
    setSelectedKeyword(null); // Reset keyword filter on new analysis

    try {
      const result = await analyzeComments(commentsInput);
      setAnalysisResult(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const sampleComments = `
Comment 1: The proposed changes to Section 42 are a significant step forward for corporate governance. I fully support this initiative as it increases transparency.
Comment 2: I have serious concerns about the new compliance requirements. They seem overly burdensome for small and medium-sized enterprises and will stifle innovation. This is a bad move.
Comment 3: The draft legislation is generally acceptable, but the timeline for implementation is too aggressive. A phased approach would be more practical for businesses to adapt.
Comment 4: This is a fantastic amendment! It clarifies a lot of the ambiguity in the previous version of the law. Great job by the ministry.
Comment 5: I am completely against the proposal in Clause 12. It grants too much discretionary power and could be misused. This needs to be reconsidered urgently.
Comment 6: The document is well-drafted and a clear improvement. I support these changes.
  `;
  
  const handleUseSample = () => {
    setCommentsInput(sampleComments.trim());
    setError(null);
  }

  const handleKeywordSelect = (keyword: string | null) => {
    setSelectedKeyword(keyword);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <CommentInput
            value={commentsInput}
            onChange={(e) => setCommentsInput(e.target.value)}
            onSubmit={handleAnalyzeClick}
            onUseSample={handleUseSample}
            isLoading={isLoading}
          />
          
          {isLoading && <Loader />}

          {error && (
            <div className="mt-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg" role="alert">
              <strong className="font-bold">Error:</strong>
              <span className="block sm:inline ml-2">{error}</span>
            </div>
          )}

          {analysisResult && !isLoading && (
            <div className="mt-8 animate-fade-in">
              <AnalysisResults
                results={analysisResult}
                selectedKeyword={selectedKeyword}
                onKeywordSelect={handleKeywordSelect}
              />
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;