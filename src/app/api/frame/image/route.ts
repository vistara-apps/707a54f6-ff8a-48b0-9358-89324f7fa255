import { NextRequest, NextResponse } from 'next/server'
import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type') || 'default'
    const query = searchParams.get('q')

    // Generate different images based on type
    switch (type) {
      case 'help':
        return generateHelpImage()
      case 'search':
        return generateSearchImage()
      case 'scenarios':
        return generateScenariosImage()
      case 'results':
        return generateResultsImage(query)
      default:
        return generateDefaultImage()
    }

  } catch (error) {
    console.error('Frame image generation error:', error)
    return new Response('Failed to generate image', { status: 500 })
  }
}

function generateDefaultImage() {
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
          color: '#f1f5f9',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '32px',
          }}
        >
          <div
            style={{
              width: '80px',
              height: '80px',
              backgroundColor: '#4f46e5',
              borderRadius: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '24px',
            }}
          >
            ⚖️
          </div>
          <div
            style={{
              fontSize: '64px',
              fontWeight: 'bold',
              color: '#f1f5f9',
            }}
          >
            Righteous
          </div>
        </div>
        <div
          style={{
            fontSize: '32px',
            color: '#94a3b8',
            textAlign: 'center',
            maxWidth: '600px',
          }}
        >
          Your pocket guide to legal rights, simplified.
        </div>
        <div
          style={{
            fontSize: '24px',
            color: '#64748b',
            marginTop: '24px',
            textAlign: 'center',
          }}
        >
          Get instant access to legal information and AI-powered guidance
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  )
}

function generateHelpImage() {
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
          color: '#f1f5f9',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div
          style={{
            fontSize: '48px',
            fontWeight: 'bold',
            marginBottom: '32px',
            color: '#4f46e5',
          }}
        >
          How can we help you?
        </div>
        <div
          style={{
            display: 'flex',
            gap: '32px',
            marginBottom: '32px',
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '48px', marginBottom: '8px' }}>💼</div>
            <div style={{ fontSize: '20px' }}>Employment</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '48px', marginBottom: '8px' }}>🏠</div>
            <div style={{ fontSize: '20px' }}>Housing</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '48px', marginBottom: '8px' }}>🛒</div>
            <div style={{ fontSize: '20px' }}>Consumer</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '48px', marginBottom: '8px' }}>⚖️</div>
            <div style={{ fontSize: '20px' }}>Criminal</div>
          </div>
        </div>
        <div
          style={{
            fontSize: '24px',
            color: '#94a3b8',
            textAlign: 'center',
          }}
        >
          Choose your legal area for personalized guidance
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  )
}

function generateSearchImage() {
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
          color: '#f1f5f9',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div
          style={{
            fontSize: '64px',
            marginBottom: '32px',
          }}
        >
          🔍
        </div>
        <div
          style={{
            fontSize: '48px',
            fontWeight: 'bold',
            marginBottom: '24px',
            color: '#4f46e5',
          }}
        >
          Search Legal Rights
        </div>
        <div
          style={{
            fontSize: '24px',
            color: '#94a3b8',
            textAlign: 'center',
            maxWidth: '600px',
          }}
        >
          Enter your legal question or situation to get instant answers
        </div>
        <div
          style={{
            fontSize: '20px',
            color: '#64748b',
            marginTop: '24px',
            textAlign: 'center',
          }}
        >
          Examples: "fired from job", "eviction notice", "debt collector calls"
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  )
}

function generateScenariosImage() {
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
          color: '#f1f5f9',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div
          style={{
            fontSize: '48px',
            fontWeight: 'bold',
            marginBottom: '32px',
            color: '#4f46e5',
          }}
        >
          Common Legal Scenarios
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '24px',
            marginBottom: '32px',
          }}
        >
          <div style={{ textAlign: 'center', padding: '16px' }}>
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>💼</div>
            <div style={{ fontSize: '18px' }}>Job Termination</div>
          </div>
          <div style={{ textAlign: 'center', padding: '16px' }}>
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>🏠</div>
            <div style={{ fontSize: '18px' }}>Eviction Notice</div>
          </div>
          <div style={{ textAlign: 'center', padding: '16px' }}>
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>📞</div>
            <div style={{ fontSize: '18px' }}>Debt Collectors</div>
          </div>
          <div style={{ textAlign: 'center', padding: '16px' }}>
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>🚗</div>
            <div style={{ fontSize: '18px' }}>Traffic Stop</div>
          </div>
        </div>
        <div
          style={{
            fontSize: '24px',
            color: '#94a3b8',
            textAlign: 'center',
          }}
        >
          Quick help for frequent legal situations
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  )
}

function generateResultsImage(query?: string | null) {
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
          color: '#f1f5f9',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div
          style={{
            fontSize: '64px',
            marginBottom: '32px',
          }}
        >
          ✅
        </div>
        <div
          style={{
            fontSize: '48px',
            fontWeight: 'bold',
            marginBottom: '24px',
            color: '#4f46e5',
          }}
        >
          Search Results
        </div>
        {query && (
          <div
            style={{
              fontSize: '24px',
              color: '#94a3b8',
              textAlign: 'center',
              marginBottom: '24px',
              maxWidth: '800px',
            }}
          >
            Found legal information about: "{query}"
          </div>
        )}
        <div
          style={{
            fontSize: '20px',
            color: '#64748b',
            textAlign: 'center',
          }}
        >
          Click "View Details" to see your rights and next steps
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  )
}
