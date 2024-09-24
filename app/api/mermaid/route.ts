import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'mock',
});

export async function POST(req: Request) {
    try {
        const { prompt } = await req.json();

        if (!prompt) {
            return NextResponse.json({ error: 'Prompt is required.' }, { status: 400 });
        }

        if (process.env.OPENAI_API_KEY === 'mock' || !process.env.OPENAI_API_KEY) {
            // Mock Mermaid syntax for demo purposes
            const mockMermaid = \`graph TD
    Client[Client Browser] -->|HTTPS| CF[CloudFront]
    CF -->|Static Assets| S3[S3 Bucket]
    CF -->|API Requests| API[API Gateway]
    API --> L1[Lambda 1: Auth]
    API --> L2[Lambda 2: Users]
    API --> L3[Lambda 3: Data]
    L1 --> DB[(DynamoDB)]
    L2 --> DB
    L3 --> DB\`;
            return NextResponse.json({ mermaid: mockMermaid });
        }

        const systemPrompt = \`You are an expert DevOps engineer and system architect.
        The user will describe their infrastructure or flow in plain English.
        Your job is to translate this into STRICT Mermaid.js syntax.
        
        CRITICAL RULES:
        1. Output ONLY valid Mermaid.js code.
        2. DO NOT wrap the output in markdown code blocks like \`\`\`mermaid.
        3. DO NOT include any conversational text before or after the code.
        4. Use standard shapes like [] for processes, [()] for databases.
        5. Avoid special characters inside labels that might break mermaid parsing, keep labels simple.
        
        Example output:
        graph TD
            A[Web Server] --> B[(Database)]\`;

        const response = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: prompt }
            ],
            temperature: 0.1, // Keep it highly deterministic for syntax
        });

        let mermaidCode = response.choices[0].message.content || '';
        
        // Strip markdown if AI hallucinates it
        if (mermaidCode.startsWith('\`\`\`')) {
             mermaidCode = mermaidCode.replace(/\`\`\`(mermaid)?\\n/g, '').replace(/\\n\`\`\`/g, '');
        }

        return NextResponse.json({ mermaid: mermaidCode.trim() });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
