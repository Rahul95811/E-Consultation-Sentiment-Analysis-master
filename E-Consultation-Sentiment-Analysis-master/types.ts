
export interface WordCloudItem {
  text: string;
  value: number;
}

export interface OverallSentimentData {
  positive: number;
  negative: number;
  neutral: number;
}

export interface CommentAnalysis {
  originalComment: string;
  sentiment: 'Positive' | 'Negative' | 'Neutral';
  summary: string;
  timestamp?: string;
}

export interface AnalysisResult {
  overallSummary: string;
  overallSentiment: OverallSentimentData;
  wordCloud: WordCloudItem[];
  commentAnalyses: CommentAnalysis[];
}