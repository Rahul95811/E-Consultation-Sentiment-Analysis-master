import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { CommentAnalysis } from '../types';
import { ChartBarIcon } from './icons';

interface SentimentOverTimeProps {
  comments: CommentAnalysis[];
}

const COLORS = {
  Positive: '#22c55e', // green-500
  Negative: '#ef4444', // red-500
  Neutral: '#64748b', // slate-500
};

const SentimentOverTime: React.FC<SentimentOverTimeProps> = ({ comments }) => {
  const chartData = React.useMemo(() => {
    const commentsWithTimestamps = comments.filter(c => c.timestamp && !isNaN(new Date(c.timestamp).getTime()));

    if (commentsWithTimestamps.length < 1) {
      return [];
    }
    
    const aggregatedData: { [key: string]: { Positive: number, Negative: number, Neutral: number } } = {};

    commentsWithTimestamps.forEach(comment => {
      const date = new Date(comment.timestamp!);
      const day = date.toISOString().split('T')[0]; // Group by day

      if (!aggregatedData[day]) {
        aggregatedData[day] = { Positive: 0, Negative: 0, Neutral: 0 };
      }
      aggregatedData[day][comment.sentiment]++;
    });
    
    return Object.keys(aggregatedData)
      .map(date => ({
        date,
        ...aggregatedData[date],
      }))
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
      
  }, [comments]);

  // A line chart is only useful with 2 or more data points
  const hasEnoughData = chartData.length > 1;

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
      <div className="flex items-center mb-3">
        <ChartBarIcon className="h-6 w-6 text-blue-500 mr-3"/>
        <h2 className="text-xl font-bold text-gray-800">Sentiment Trend</h2>
      </div>
      <p className="text-sm text-gray-500 mb-4">Sentiment changes over the consultation period.</p>
      
      {hasEnoughData ? (
        <div style={{ width: '100%', height: 250 }}>
          <ResponsiveContainer>
            <LineChart
              data={chartData}
              margin={{
                top: 5,
                right: 20,
                left: -10,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="Positive" stroke={COLORS.Positive} strokeWidth={2} />
              <Line type="monotone" dataKey="Negative" stroke={COLORS.Negative} strokeWidth={2} />
              <Line type="monotone" dataKey="Neutral" stroke={COLORS.Neutral} strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="mt-4 h-48 flex flex-col items-center justify-center bg-slate-50 rounded-lg p-4 border-2 border-dashed border-slate-200 text-center">
          <ChartBarIcon className="w-12 h-12 text-slate-300" />
          <p className="mt-3 text-sm font-semibold text-slate-600">Timestamp Data Required</p>
          <p className="text-xs text-slate-500 mt-1">
            A trend chart appears when comments include enough timestamp data.
          </p>
        </div>
      )}
    </div>
  );
};

export default SentimentOverTime;