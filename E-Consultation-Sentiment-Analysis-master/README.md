# E-Consultation Sentiment Analysis

This project provides a sentiment analysis tool for e-consultation comments. It allows users to input comments, analyze their sentiment, and visualize the results, including overall sentiment, sentiment over time, and a word cloud of frequently used terms.

## Features

- **Comment Input**: Users can submit individual comments for analysis.
- **Sentiment Analysis**: Processes comments to determine sentiment (positive, negative, neutral).
- **Overall Sentiment Display**: Shows a summary of the sentiment across all analyzed comments.
- **Sentiment Over Time**: Visualizes sentiment trends for multiple comments submitted over a period.
- **Word Cloud Generation**: Generates a word cloud from the analyzed comments to highlight common themes.
- **Interactive UI**: A user-friendly interface to interact with the analysis tools.

## Technologies Used

- **React**: For building the user interface.
- **TypeScript**: For type-safe JavaScript development.
- **Vite**: A fast build tool for modern web projects.
- **CSS Modules**: For scoped styling.

## Getting Started

### Prerequisites

Make sure you have Node.js and npm (or yarn) installed.

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd E-Consultation-Sentiment-Analysis-main
   ```
2. Install dependencies:
   ```bash
   npm install
   # or yarn install
   ```

### Running the Application

```bash
npm run dev
# or yarn dev
```

This will start the development server, and you can view the application in your browser at `http://localhost:5173` (or another port if 5173 is in use).

## Project Structure

```
. # Project root
├── public/
│   └── vite.svg
├── components/       # UI components (e.g., Header, Footer, CommentInput)
├── services/         # API service integrations
├── App.tsx           # Main application component
├── index.html            # Main HTML file
├── index.tsx         # Entry point
├── metadata.json
├── package.json          # Project dependencies and scripts
├── README.md             # Project README
├── tsconfig.json         # TypeScript configuration
├── types.ts          # TypeScript type definitions
└── vite.config.ts        # Vite configuration
```

## License

This project is open-source and available under the MIT License.
