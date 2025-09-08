import { NextRequest, NextResponse } from 'next/server';
import { FrameRequest } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body: FrameRequest = await request.json();
    const { untrustedData } = body;
    
    // Handle different button interactions
    switch (untrustedData.buttonIndex) {
      case 1: // "Get Help" button
        return NextResponse.json({
          image: `${process.env.NEXT_PUBLIC_APP_URL}/api/frame/image/search`,
          buttons: [
            { label: 'Search Rights', action: 'post' },
            { label: 'Common Scenarios', action: 'post' },
            { label: 'AI Chat', action: 'post' },
            { label: 'Open App', action: 'link', target: process.env.NEXT_PUBLIC_APP_URL }
          ],
          input: { text: 'Search legal rights or describe your situation...' },
          postUrl: `${process.env.NEXT_PUBLIC_APP_URL}/api/frame/search`,
        });
        
      case 2: // "Search Rights" button
        return NextResponse.json({
          image: `${process.env.NEXT_PUBLIC_APP_URL}/api/frame/image/topics`,
          buttons: [
            { label: 'Miranda Rights', action: 'post' },
            { label: 'Tenant Rights', action: 'post' },
            { label: 'Back', action: 'post' },
            { label: 'Open App', action: 'link', target: process.env.NEXT_PUBLIC_APP_URL }
          ],
          postUrl: `${process.env.NEXT_PUBLIC_APP_URL}/api/frame/topic`,
        });
        
      case 3: // "Common Scenarios" button
        return NextResponse.json({
          image: `${process.env.NEXT_PUBLIC_APP_URL}/api/frame/image/scenarios`,
          buttons: [
            { label: 'Police Stop', action: 'post' },
            { label: 'Landlord Issue', action: 'post' },
            { label: 'Back', action: 'post' },
            { label: 'Open App', action: 'link', target: process.env.NEXT_PUBLIC_APP_URL }
          ],
          postUrl: `${process.env.NEXT_PUBLIC_APP_URL}/api/frame/scenario`,
        });
        
      case 4: // "AI Chat" button
        return NextResponse.json({
          image: `${process.env.NEXT_PUBLIC_APP_URL}/api/frame/image/chat`,
          buttons: [
            { label: 'Ask Question', action: 'post' },
            { label: 'Get Guidance', action: 'post' },
            { label: 'Back', action: 'post' },
            { label: 'Open App', action: 'link', target: process.env.NEXT_PUBLIC_APP_URL }
          ],
          input: { text: 'Describe your legal situation...' },
          postUrl: `${process.env.NEXT_PUBLIC_APP_URL}/api/frame/chat`,
        });
        
      default:
        // Default frame (initial state)
        return NextResponse.json({
          image: `${process.env.NEXT_PUBLIC_APP_URL}/api/frame/image`,
          buttons: [
            { label: 'Get Help', action: 'post' }
          ],
          postUrl: `${process.env.NEXT_PUBLIC_APP_URL}/api/frame`,
        });
    }
  } catch (error) {
    console.error('Frame error:', error);
    
    return NextResponse.json({
      image: `${process.env.NEXT_PUBLIC_APP_URL}/api/frame/image/error`,
      buttons: [
        { label: 'Try Again', action: 'post' },
        { label: 'Open App', action: 'link', target: process.env.NEXT_PUBLIC_APP_URL }
      ],
      postUrl: `${process.env.NEXT_PUBLIC_APP_URL}/api/frame`,
    });
  }
}

export async function GET() {
  // Return initial frame
  return NextResponse.json({
    image: `${process.env.NEXT_PUBLIC_APP_URL}/api/frame/image`,
    buttons: [
      { label: 'Get Help', action: 'post' }
    ],
    postUrl: `${process.env.NEXT_PUBLIC_APP_URL}/api/frame`,
  });
}
