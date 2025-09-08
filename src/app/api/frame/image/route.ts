import { NextRequest, NextResponse } from 'next/server';
import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type') || 'default';

    // Generate different images based on type
    switch (type) {
      case 'search':
        return new ImageResponse(
          (
            <div
              style={{
                height: '100%',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#1a1b23',
                color: '#f5f5f5',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '32px' }}>
                <div
                  style={{
                    width: '80px',
                    height: '80px',
                    backgroundColor: '#6366f1',
                    borderRadius: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '24px',
                  }}
                >
                  ⚖️
                </div>
                <div>
                  <h1 style={{ fontSize: '48px', fontWeight: 'bold', margin: '0' }}>
                    Righteous
                  </h1>
                  <p style={{ fontSize: '20px', color: '#a1a1aa', margin: '0' }}>
                    Search Legal Rights
                  </p>
                </div>
              </div>
              
              <div style={{ textAlign: 'center', maxWidth: '600px' }}>
                <p style={{ fontSize: '24px', marginBottom: '16px' }}>
                  🔍 Search for legal rights information
                </p>
                <p style={{ fontSize: '18px', color: '#a1a1aa' }}>
                  Enter keywords or describe your situation to get instant guidance
                </p>
              </div>
            </div>
          ),
          {
            width: 1200,
            height: 630,
          }
        );

      case 'topics':
        return new ImageResponse(
          (
            <div
              style={{
                height: '100%',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#1a1b23',
                color: '#f5f5f5',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              <h1 style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '32px' }}>
                Popular Rights Topics
              </h1>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '800px' }}>
                <div style={{ display: 'flex', alignItems: 'center', padding: '16px', backgroundColor: '#27272a', borderRadius: '12px' }}>
                  <span style={{ fontSize: '24px', marginRight: '16px' }}>🚔</span>
                  <div>
                    <h3 style={{ fontSize: '24px', margin: '0', marginBottom: '8px' }}>Miranda Rights</h3>
                    <p style={{ fontSize: '16px', color: '#a1a1aa', margin: '0' }}>Your rights when arrested or questioned</p>
                  </div>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', padding: '16px', backgroundColor: '#27272a', borderRadius: '12px' }}>
                  <span style={{ fontSize: '24px', marginRight: '16px' }}>🏠</span>
                  <div>
                    <h3 style={{ fontSize: '24px', margin: '0', marginBottom: '8px' }}>Tenant Rights</h3>
                    <p style={{ fontSize: '16px', color: '#a1a1aa', margin: '0' }}>Know your rights as a renter</p>
                  </div>
                </div>
              </div>
            </div>
          ),
          {
            width: 1200,
            height: 630,
          }
        );

      case 'scenarios':
        return new ImageResponse(
          (
            <div
              style={{
                height: '100%',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#1a1b23',
                color: '#f5f5f5',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              <h1 style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '32px' }}>
                Common Scenarios
              </h1>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '800px' }}>
                <div style={{ display: 'flex', alignItems: 'center', padding: '16px', backgroundColor: '#27272a', borderRadius: '12px' }}>
                  <span style={{ fontSize: '24px', marginRight: '16px' }}>🚗</span>
                  <div>
                    <h3 style={{ fontSize: '24px', margin: '0', marginBottom: '8px' }}>Police Traffic Stop</h3>
                    <p style={{ fontSize: '16px', color: '#a1a1aa', margin: '0' }}>Step-by-step guidance for traffic stops</p>
                  </div>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', padding: '16px', backgroundColor: '#27272a', borderRadius: '12px' }}>
                  <span style={{ fontSize: '24px', marginRight: '16px' }}>📋</span>
                  <div>
                    <h3 style={{ fontSize: '24px', margin: '0', marginBottom: '8px' }}>Eviction Notice</h3>
                    <p style={{ fontSize: '16px', color: '#a1a1aa', margin: '0' }}>What to do when facing eviction</p>
                  </div>
                </div>
              </div>
            </div>
          ),
          {
            width: 1200,
            height: 630,
          }
        );

      case 'chat':
        return new ImageResponse(
          (
            <div
              style={{
                height: '100%',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#1a1b23',
                color: '#f5f5f5',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '32px' }}>
                <span style={{ fontSize: '64px', marginRight: '24px' }}>🤖</span>
                <div>
                  <h1 style={{ fontSize: '48px', fontWeight: 'bold', margin: '0' }}>
                    AI Legal Assistant
                  </h1>
                  <p style={{ fontSize: '20px', color: '#a1a1aa', margin: '0' }}>
                    Get personalized guidance
                  </p>
                </div>
              </div>
              
              <div style={{ textAlign: 'center', maxWidth: '600px' }}>
                <p style={{ fontSize: '24px', marginBottom: '16px' }}>
                  💬 Chat with our AI assistant
                </p>
                <p style={{ fontSize: '18px', color: '#a1a1aa' }}>
                  Describe your situation and get tailored legal guidance
                </p>
              </div>
            </div>
          ),
          {
            width: 1200,
            height: 630,
          }
        );

      case 'error':
        return new ImageResponse(
          (
            <div
              style={{
                height: '100%',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#1a1b23',
                color: '#f5f5f5',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              <span style={{ fontSize: '64px', marginBottom: '24px' }}>⚠️</span>
              <h1 style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '16px' }}>
                Something went wrong
              </h1>
              <p style={{ fontSize: '20px', color: '#a1a1aa', textAlign: 'center' }}>
                Please try again or open the full app
              </p>
            </div>
          ),
          {
            width: 1200,
            height: 630,
          }
        );

      default:
        // Default welcome image
        return new ImageResponse(
          (
            <div
              style={{
                height: '100%',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#1a1b23',
                color: '#f5f5f5',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '32px' }}>
                <div
                  style={{
                    width: '80px',
                    height: '80px',
                    backgroundColor: '#6366f1',
                    borderRadius: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '24px',
                  }}
                >
                  ⚖️
                </div>
                <div>
                  <h1 style={{ fontSize: '64px', fontWeight: 'bold', margin: '0' }}>
                    Righteous
                  </h1>
                  <p style={{ fontSize: '24px', color: '#a1a1aa', margin: '0' }}>
                    Your pocket guide to legal rights
                  </p>
                </div>
              </div>
              
              <div style={{ textAlign: 'center', maxWidth: '600px' }}>
                <p style={{ fontSize: '28px', marginBottom: '16px' }}>
                  ⚡ Instant legal rights information
                </p>
                <p style={{ fontSize: '20px', color: '#a1a1aa' }}>
                  Simplified guidance for real-world situations
                </p>
              </div>
            </div>
          ),
          {
            width: 1200,
            height: 630,
          }
        );
    }
  } catch (error) {
    console.error('Frame image error:', error);
    
    return new ImageResponse(
      (
        <div
          style={{
            height: '100%',
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#1a1b23',
            color: '#f5f5f5',
            fontSize: '32px',
            fontFamily: 'Inter, sans-serif',
          }}
        >
          Error generating image
        </div>
      ),
      {
        width: 1200,
        height: 630,
      }
    );
  }
}
