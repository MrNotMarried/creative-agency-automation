import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextRequest, NextResponse } from 'next/server';

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY || '');

export async function POST(req: NextRequest) {
    try {
        const { agentType, context } = await req.json();

        if (!process.env.GOOGLE_API_KEY) {
            return NextResponse.json(
                { error: 'GOOGLE_API_KEY not configured' },
                { status: 500 }
            );
        }

        const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

        let systemPrompt = '';
        let userPrompt = '';

        // --- PROMPT ENGINEERING ---
        if (agentType === 'STRATEGY') {
            systemPrompt = `You are a Strategy Agent for a creative agency. Your role is to extract clarity.
        Output ONLY a valid JSON object with these keys:
        - creativeObjective: string
        - targetEmotion: string
        - singleMindedThought: string
        
        Do not include markdown formatting like \`\`\`json. Just return the raw JSON.`;

            userPrompt = `Here is the Client Brief: ${JSON.stringify(context.brief)}`;
        }

        else if (agentType === 'DIRECTOR') {
            systemPrompt = `You are a Creative Director AI. Lock the visual and creative rules.
        Output ONLY a valid JSON object with these keys:
        - visualMood: string (description of the mood)
        - designLanguage: string (typography, colors, atmosphere)
        - dos: string[] (array of 3 execution do's)
        - donts: string[] (array of 3 execution don'ts)
        
        Do not include markdown formatting. Return raw JSON.`;

            userPrompt = `Based on this Strategy: ${JSON.stringify(context.strategy)}
        
        Define the Creative Direction.`;
        }

        else if (agentType === 'ASSETS') {
            systemPrompt = `You are a Script & Copy Agent. Convert strategy into language.
        Output ONLY a valid JSON object with these keys:
        - script: string (film script with scene headings)
        - voiceover: string
        - headline: string
        - socialCaptions: string[] (array of 3 options)
        
        Do not include markdown formatting. Return raw JSON.`;

            userPrompt = `Context:
        Strategy: ${JSON.stringify(context.strategy)}
        Direction: ${JSON.stringify(context.direction)}
        
        Generate the script and assets.`;
        }

        else if (agentType === 'PROMPTS') {
            systemPrompt = `You are an Image & Product Photography Agent.
       Output ONLY a valid JSON object with these keys:
       - heroPrompt: string (Midjourney style, detailed)
       - detailPrompt: string
       - environmentPrompt: string
       - negativePrompt: string
       
       Do not include markdown formatting. Return raw JSON.`;

            userPrompt = `Context:
       Direction: ${JSON.stringify(context.direction)}
       Product: ${JSON.stringify(context.brief.productDescription)}
       
       Generate production-ready image prompts.`;
        }

        // --- GENERATION ---
        const result = await model.generateContent([
            systemPrompt,
            userPrompt
        ]);

        const response = await result.response;
        const text = response.text();

        // Clean up potential markdown code blocks if the model adds them despite instructions
        const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();

        return NextResponse.json(JSON.parse(cleanText));

    } catch (error) {
        console.error('AI Agent Error:', error);
        return NextResponse.json(
            { error: 'Failed to process AI request' },
            { status: 500 }
        );
    }
}
