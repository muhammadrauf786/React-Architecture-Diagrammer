# Product Requirements Document (PRD)

**Project Title:** React Architecture Diagrammer
**Category:** React/Next.js - Web Applications
**Target Audience:** Cloud Architects, DevOps Engineers.

## 1. Executive Summary & Objective
Drawing AWS diagrams in Lucidchart takes hours. The "React Architecture Diagrammer" lets a user describe their infrastructure in plain English ("I have an API Gateway routing to 3 Lambda functions, backed by a DynamoDB table"). The AI translates this into Mermaid.js syntax, and the React frontend renders a beautiful, interactive SVG diagram dynamically.

## 2. Core Features & Capabilities
- **Text-to-Mermaid:** The LLM is highly tuned to output strict Mermaid.js graph definition syntax.
- **Dynamic Mermaid Rendering:** Uses the `mermaid` npm package to parse the AI's string and render the SVG into a React component.
- **Pan & Zoom Viewer:** Implements a custom interactive viewer so users can explore massive, complex architecture graphs.

## 3. Technical Specifications & Architecture
- **Language/Framework:** TypeScript, React, Next.js.
- **Paradigm:** Text-to-Diagram Tooling.
- **Dependencies:** `openai`, `mermaid`, `react-zoom-pan-pinch`.

### 3.1 Required Directory Structure
```text
React_Architecture_Diagrammer/
├── React_Architecture_Diagrammer_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── app/
│   ├── page.tsx
│   ├── api/mermaid/route.ts
├── components/
│   ├── PromptInput.tsx
│   ├── MermaidRenderer.tsx
│   └── DiagramControls.tsx
└── public/
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "DevOps Visualization" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Init React Architecture Diagrammer`.
  - **Commit 2:** Message: `Integrate Mermaid.js and react-zoom-pan-pinch for SVG rendering`.
  - **Commit 3:** Message: `Add LLM Text-to-Mermaid syntax translation`.

## 5. Security & Edge Cases
- **Syntax Errors:** LLMs frequently make tiny syntax errors in Mermaid code (like unescaped quotes), causing the Mermaid parser to crash the entire React page. The `MermaidRenderer` MUST be wrapped in a React Error Boundary (`<ErrorBoundary>`), catching parsing errors gracefully and asking the AI to try generating the code again.
