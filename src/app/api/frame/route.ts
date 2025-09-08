import { NextRequest, NextResponse } from 'next/server'
import { generateFrameHtml, parseFrameRequest, validateFrameSignature } from '@/lib/utils'

export async function GET() {
  // Return the initial frame
  const frameHtml = generateFrameHtml({
    title: 'Righteous - Legal Rights Guide',
    description: 'Your pocket guide to legal rights, simplified.',
    image: `${process.env.NEXT_PUBLIC_APP_URL}/api/frame/image`,
    buttons: [
      { text: 'Get Help', action: 'post' },
      { text: 'Search Rights', action: 'post' },
      { text: 'Common Scenarios', action: 'post' },
      { text: 'Open App', action: 'link', target: process.env.NEXT_PUBLIC_APP_URL }
    ]
  })

  return new Response(frameHtml, {
    headers: {
      'Content-Type': 'text/html',
    },
  })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const frameData = parseFrameRequest(body)
    
    // Validate frame signature (in production)
    if (process.env.NODE_ENV === 'production') {
      const isValid = validateFrameSignature(body.trustedData)
      if (!isValid) {
        return NextResponse.json(
          { error: 'Invalid frame signature' },
          { status: 401 }
        )
      }
    }

    const { buttonIndex, inputText, fid } = frameData

    // Handle different button actions
    switch (buttonIndex) {
      case 1: // Get Help
        return handleGetHelp(fid)
      
      case 2: // Search Rights
        return handleSearchRights(inputText)
      
      case 3: // Common Scenarios
        return handleCommonScenarios()
      
      default:
        return handleGetHelp(fid)
    }

  } catch (error) {
    console.error('Frame API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

function handleGetHelp(fid?: number) {
  const frameHtml = generateFrameHtml({
    title: 'How can we help you?',
    description: 'Choose what type of legal help you need',
    image: `${process.env.NEXT_PUBLIC_APP_URL}/api/frame/image?type=help`,
    buttons: [
      { text: 'Employment Issues', action: 'post' },
      { text: 'Housing Problems', action: 'post' },
      { text: 'Consumer Rights', action: 'post' },
      { text: 'Police Encounters', action: 'post' }
    ]
  })

  return new Response(frameHtml, {
    headers: {
      'Content-Type': 'text/html',
    },
  })
}

function handleSearchRights(query?: string) {
  if (!query) {
    // Show search input frame
    const frameHtml = generateFrameHtml({
      title: 'Search Legal Rights',
      description: 'Enter your legal question or situation',
      image: `${process.env.NEXT_PUBLIC_APP_URL}/api/frame/image?type=search`,
      buttons: [
        { text: 'Search', action: 'post' }
      ],
      input: { placeholder: 'e.g., fired from job, eviction notice...' }
    })

    return new Response(frameHtml, {
      headers: {
        'Content-Type': 'text/html',
      },
    })
  }

  // TODO: Implement actual search and return results
  const frameHtml = generateFrameHtml({
    title: 'Search Results',
    description: `Found information about: ${query}`,
    image: `${process.env.NEXT_PUBLIC_APP_URL}/api/frame/image?type=results&q=${encodeURIComponent(query)}`,
    buttons: [
      { text: 'View Details', action: 'link', target: `${process.env.NEXT_PUBLIC_APP_URL}/search?q=${encodeURIComponent(query)}` },
      { text: 'New Search', action: 'post' },
      { text: 'Get AI Help', action: 'post' }
    ]
  })

  return new Response(frameHtml, {
    headers: {
      'Content-Type': 'text/html',
    },
  })
}

function handleCommonScenarios() {
  const frameHtml = generateFrameHtml({
    title: 'Common Legal Scenarios',
    description: 'Quick help for frequent situations',
    image: `${process.env.NEXT_PUBLIC_APP_URL}/api/frame/image?type=scenarios`,
    buttons: [
      { text: 'Job Termination', action: 'post' },
      { text: 'Eviction Notice', action: 'post' },
      { text: 'Debt Collectors', action: 'post' },
      { text: 'Traffic Stop', action: 'post' }
    ]
  })

  return new Response(frameHtml, {
    headers: {
      'Content-Type': 'text/html',
    },
  })
}
