import { NextRequest, NextResponse } from 'next/server'
import { sampleRightsTopics } from '@/data/sample-data'
import { calculateRelevanceScore } from '@/lib/utils'
import { aiService } from '@/lib/openai'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get('q')
    const category = searchParams.get('category')
    const limit = parseInt(searchParams.get('limit') || '10')
    const includeAI = searchParams.get('ai') === 'true'

    if (!query) {
      return NextResponse.json(
        { error: 'Query parameter is required' },
        { status: 400 }
      )
    }

    // Filter by category if specified
    let topics = sampleRightsTopics
    if (category) {
      topics = topics.filter(topic => topic.category === category)
    }

    // Calculate relevance scores
    const scoredTopics = topics.map(topic => ({
      ...topic,
      relevanceScore: calculateRelevanceScore(
        query,
        topic.title,
        topic.shortDescription,
        topic.keywords
      )
    }))

    // Sort by relevance and limit results
    const results = scoredTopics
      .filter(topic => topic.relevanceScore > 0)
      .sort((a, b) => b.relevanceScore - a.relevanceScore)
      .slice(0, limit)

    // Generate AI-enhanced keywords if requested
    let aiKeywords: string[] = []
    if (includeAI) {
      try {
        aiKeywords = await aiService.generateSearchKeywords(query)
      } catch (error) {
        console.error('AI keyword generation failed:', error)
      }
    }

    return NextResponse.json({
      query,
      results: results.map(({ relevanceScore, ...topic }) => ({
        ...topic,
        relevanceScore
      })),
      aiKeywords,
      total: results.length,
      hasMore: scoredTopics.length > limit
    })

  } catch (error) {
    console.error('Search API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { query, filters = {}, includeAI = false } = body

    if (!query) {
      return NextResponse.json(
        { error: 'Query is required' },
        { status: 400 }
      )
    }

    // Apply filters
    let topics = sampleRightsTopics

    if (filters.category) {
      topics = topics.filter(topic => topic.category === filters.category)
    }

    if (filters.isPremium !== undefined) {
      topics = topics.filter(topic => topic.isPremium === filters.isPremium)
    }

    if (filters.maxPrice) {
      topics = topics.filter(topic => 
        !topic.isPremium || (topic.price && topic.price <= filters.maxPrice)
      )
    }

    // Calculate relevance scores
    const scoredTopics = topics.map(topic => ({
      ...topic,
      relevanceScore: calculateRelevanceScore(
        query,
        topic.title,
        topic.shortDescription,
        topic.keywords
      )
    }))

    // Sort by relevance
    const results = scoredTopics
      .filter(topic => topic.relevanceScore > 0)
      .sort((a, b) => b.relevanceScore - a.relevanceScore)
      .slice(0, filters.limit || 10)

    // AI analysis if requested
    let aiAnalysis = null
    if (includeAI) {
      try {
        aiAnalysis = await aiService.analyzeUserIntent(query)
      } catch (error) {
        console.error('AI analysis failed:', error)
      }
    }

    return NextResponse.json({
      query,
      filters,
      results: results.map(({ relevanceScore, ...topic }) => ({
        ...topic,
        relevanceScore
      })),
      aiAnalysis,
      total: results.length,
      appliedFilters: {
        category: filters.category || null,
        isPremium: filters.isPremium,
        maxPrice: filters.maxPrice || null
      }
    })

  } catch (error) {
    console.error('Search POST API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
