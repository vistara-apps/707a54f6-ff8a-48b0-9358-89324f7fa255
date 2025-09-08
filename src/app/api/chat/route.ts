import { NextRequest, NextResponse } from 'next/server'
import { aiService } from '@/lib/openai'
import { sampleScenarios } from '@/data/sample-data'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { 
      message, 
      scenarioId, 
      context, 
      stream = false,
      userId 
    } = body

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      )
    }

    // Find scenario if provided
    let scenario = null
    if (scenarioId) {
      scenario = sampleScenarios.find(s => s.scenarioId === scenarioId)
      if (!scenario) {
        return NextResponse.json(
          { error: 'Scenario not found' },
          { status: 404 }
        )
      }
    }

    // Handle streaming response
    if (stream) {
      const encoder = new TextEncoder()
      
      const stream = new ReadableStream({
        async start(controller) {
          try {
            if (scenario) {
              // Use scenario-specific guidance
              const aiStream = aiService.streamScenarioGuidance(
                scenario.aiPromptTemplate,
                message,
                context
              )

              for await (const chunk of aiStream) {
                const data = `data: ${JSON.stringify({ content: chunk })}\n\n`
                controller.enqueue(encoder.encode(data))
              }
            } else {
              // General legal guidance
              const aiStream = aiService.streamScenarioGuidance(
                'You are a legal rights advisor. Provide helpful, accurate information about legal rights in plain language. Always remind users to consult with a qualified attorney for specific legal advice.',
                message,
                context
              )

              for await (const chunk of aiStream) {
                const data = `data: ${JSON.stringify({ content: chunk })}\n\n`
                controller.enqueue(encoder.encode(data))
              }
            }

            // Send completion signal
            const doneData = `data: ${JSON.stringify({ done: true })}\n\n`
            controller.enqueue(encoder.encode(doneData))
            controller.close()

          } catch (error) {
            console.error('Streaming error:', error)
            const errorData = `data: ${JSON.stringify({ 
              error: 'Failed to generate response' 
            })}\n\n`
            controller.enqueue(encoder.encode(errorData))
            controller.close()
          }
        }
      })

      return new Response(stream, {
        headers: {
          'Content-Type': 'text/event-stream',
          'Cache-Control': 'no-cache',
          'Connection': 'keep-alive',
        },
      })
    }

    // Handle non-streaming response
    let response
    if (scenario) {
      response = await aiService.generateScenarioGuidance(
        scenario.aiPromptTemplate,
        message,
        context
      )
    } else {
      response = await aiService.generateScenarioGuidance(
        'You are a legal rights advisor. Provide helpful, accurate information about legal rights in plain language. Always remind users to consult with a qualified attorney for specific legal advice.',
        message,
        context
      )
    }

    // TODO: Save conversation to database if userId provided
    if (userId) {
      console.log('TODO: Save conversation for user:', userId)
    }

    return NextResponse.json({
      message: response.content,
      usage: response.usage,
      scenarioId,
      timestamp: new Date().toISOString()
    })

  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { error: 'Failed to generate response' },
      { status: 500 }
    )
  }
}

// Get chat history for a user
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')
    const scenarioId = searchParams.get('scenarioId')
    const limit = parseInt(searchParams.get('limit') || '50')

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      )
    }

    // TODO: Implement actual database query
    // For now, return empty history
    const chatHistory = []

    return NextResponse.json({
      userId,
      scenarioId,
      messages: chatHistory,
      total: chatHistory.length
    })

  } catch (error) {
    console.error('Chat history API error:', error)
    return NextResponse.json(
      { error: 'Failed to retrieve chat history' },
      { status: 500 }
    )
  }
}
