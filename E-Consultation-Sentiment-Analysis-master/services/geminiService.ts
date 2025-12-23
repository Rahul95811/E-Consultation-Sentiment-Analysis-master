
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    overallSummary: {
      type: Type.STRING,
      description: "A concise, neutral summary of the main themes and opinions expressed across all comments.",
    },
    overallSentiment: {
      type: Type.OBJECT,
      properties: {
        positive: { type: Type.INTEGER, description: "The total count of comments with a positive sentiment." },
        negative: { type: Type.INTEGER, description: "The total count of comments with a negative sentiment." },
        neutral: { type: Type.INTEGER, description: "The total count of comments with a neutral sentiment." },
      },
      required: ["positive", "negative", "neutral"],
    },
    wordCloud: {
      type: Type.ARRAY,
      description: "An array of the 20 most frequent and important keywords from the comments, with their weights.",
      items: {
        type: Type.OBJECT,
        properties: {
          text: { type: Type.STRING, description: "The keyword." },
          value: { type: Type.INTEGER, description: "A weight indicating the keyword's frequency and importance (from 1 to 100)." },
        },
        required: ["text", "value"],
      },
    },
    commentAnalyses: {
      type: Type.ARRAY,
      description: "An array containing an analysis for each individual comment.",
      items: {
        type: Type.OBJECT,
        properties: {
          originalComment: { type: Type.STRING, description: "The original, verbatim comment text." },
          sentiment: {
            type: Type.STRING,
            enum: ["Positive", "Negative", "Neutral"],
            description: "The sentiment of the comment.",
          },
          summary: { type: Type.STRING, description: "A one-sentence summary of the comment's main point." },
          timestamp: { 
            type: Type.STRING, 
            description: "The timestamp of when the comment was submitted, if available in the text (e.g., '2024-05-21 10:00 AM'). If not available, return an empty string or null."
          },
        },
        required: ["originalComment", "sentiment", "summary"],
      },
    },
  },
  required: ["overallSummary", "overallSentiment", "wordCloud", "commentAnalyses"],
};


export const analyzeComments = async (commentsText: string): Promise<AnalysisResult> => {
  const systemInstruction = `You are an expert AI assistant for the Ministry of Corporate Affairs, specialized in analyzing public consultation feedback. Your task is to process a batch of comments about draft legislation. For each comment, you must identify its sentiment (Positive, Negative, or Neutral), create a one-sentence summary, and extract a timestamp if it is present. You also need to provide an overall summary of all comments, a count of each sentiment type, and a list of keywords for a word cloud. Ensure comments are separated properly even if they are not clearly delimited. Provide the output in a structured JSON format as specified. The original comment must be returned exactly as provided.`;
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Please analyze the following comments:\n\n---\n${commentsText}\n---`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const jsonText = response.text.trim();
    const parsedResult = JSON.parse(jsonText) as AnalysisResult;

    // Basic validation to ensure the structure is correct
    if (
      !parsedResult.overallSummary ||
      !parsedResult.overallSentiment ||
      !Array.isArray(parsedResult.wordCloud) ||
      !Array.isArray(parsedResult.commentAnalyses)
    ) {
      throw new Error("API returned an invalid data structure.");
    }
    
    return parsedResult;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to analyze comments. The AI model might be overloaded or the input is invalid. Please try again later.");
  }
};