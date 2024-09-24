# React Architecture Diagrammer

A DevOps visualization tool. Stop spending hours manually dragging boxes in Lucidchart. Describe your infrastructure in plain English (e.g., "API Gateway to 3 Lambdas to DynamoDB"), and our AI instantly generates the Mermaid.js code, rendering it into an interactive, zoomable SVG architecture diagram.

## Features
- **Text-to-Mermaid:** Highly-tuned LLM prompt ensures strict Mermaid.js graph syntax generation.
- **Dynamic Rendering:** Uses the `mermaid` package to safely render the AI's output into SVG format on the fly.
- **Interactive Viewer:** Incorporates `react-zoom-pan-pinch` so you can explore massive, complex system architectures.
- **Error Boundaries:** Gracefully handles LLM syntax hallucinations (like unescaped quotes) without crashing the entire React application.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure `.env.local`:
   ```
   OPENAI_API_KEY=your_openai_api_key
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

**Author:** Muhammad Rauf
