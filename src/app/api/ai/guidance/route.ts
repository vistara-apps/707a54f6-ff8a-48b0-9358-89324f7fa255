import { NextRequest, NextResponse } from 'next/server';
import { legalAI } from '@/lib/openai';
import { AIGuidanceRequest } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body: AIGuidanceRequest = await request.json();
    
    // Validate request
    if (!body.scenario || !body.userId) {
      return NextResponse.json(
        { error: 'Missing required fields: scenario and userId' },
        { status: 400 }
      );
    }

    // Generate AI guidance
    const guidance = await legalAI.generateScenarioGuidance(body);
    
    return NextResponse.json(guidance);
  } catch (error) {
    console.error('AI guidance error:', error);
    
    return NextResponse.json(
      { 
        error: 'Failed to generate guidance',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { message: 'AI Guidance API - Use POST to get guidance' },
    { status: 200 }
  );
}
