import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { OverallSentimentData } from '../types';
import { ChartPieIcon } from './icons';

interface OverallSentimentProps {
  data: OverallSentimentData;
}

const COLORS = {
  positive: '#22c55e', // green-500
  negative: '#ef4444', // red-500
  neutral: '#64748b', // slate-500
};

const OverallSentiment: React.FC<OverallSentimentProps> = ({ data }) => {
  const chartData = [
    { name: 'Positive', value: data.positive },
    { name: 'Negative', value: data.negative },
    { name: 'Neutral', value: data.neutral },
  ].filter(item => item.value > 0);
  
  const totalComments = data.positive + data.negative + data.neutral;

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 h-full">
        <div className="flex items-center mb-3">
            <ChartPieIcon className="h-6 w-6 text-blue-500 mr-3"/>
            <h2 className="text-xl font-bold text-gray-800">Overall Sentiment</h2>
        </div>
        <p className="text-sm text-gray-500 mb-4">Distribution of feedback across {totalComments} comments.</p>
        <div style={{ width: '100%', height: 250 }}>
            <ResponsiveContainer>
            <PieChart>
                <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    // FIX: The 'percent' prop from recharts can be a non-number type (e.g., undefined), which causes a type error during multiplication.
                    // Coercing the value to a number ensures the arithmetic operation is safe.
                    label={({ name, percent }) => `${name} ${((Number(percent) || 0) * 100).toFixed(0)}%`}
                >
                {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[entry.name.toLowerCase() as keyof typeof COLORS]} />
                ))}
                </Pie>
                <Tooltip
                  formatter={(value: number, name: string) => {
                    const commentText = value === 1 ? 'comment' : 'comments';
                    return [`${value} ${commentText}`, name];
                  }}
                />
                <Legend />
            </PieChart>
            </ResponsiveContainer>
        </div>
    </div>
  );
};

export default OverallSentiment;