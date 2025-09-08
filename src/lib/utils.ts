import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: currency === 'USD' ? 2 : 4,
  }).format(amount)
}

export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(d)
}

export function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36)
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength).trim() + '...'
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null
  
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function isValidWalletAddress(address: string): boolean {
  // Basic Ethereum address validation
  const ethRegex = /^0x[a-fA-F0-9]{40}$/
  return ethRegex.test(address)
}

export function calculateRelevanceScore(
  query: string,
  title: string,
  description: string,
  keywords: string[]
): number {
  const queryLower = query.toLowerCase()
  const titleLower = title.toLowerCase()
  const descriptionLower = description.toLowerCase()
  const keywordsLower = keywords.map(k => k.toLowerCase())
  
  let score = 0
  
  // Exact title match gets highest score
  if (titleLower.includes(queryLower)) {
    score += 100
  }
  
  // Partial title matches
  const queryWords = queryLower.split(/\s+/)
  queryWords.forEach(word => {
    if (titleLower.includes(word)) {
      score += 50
    }
  })
  
  // Description matches
  queryWords.forEach(word => {
    if (descriptionLower.includes(word)) {
      score += 25
    }
  })
  
  // Keyword matches
  queryWords.forEach(word => {
    keywordsLower.forEach(keyword => {
      if (keyword.includes(word) || word.includes(keyword)) {
        score += 30
      }
    })
  })
  
  return Math.min(score, 100) // Cap at 100
}

export function extractFrameData(html: string): {
  title?: string
  description?: string
  image?: string
} {
  const titleMatch = html.match(/<meta property="fc:frame:title" content="([^"]*)"/)
  const descriptionMatch = html.match(/<meta property="fc:frame:description" content="([^"]*)"/)
  const imageMatch = html.match(/<meta property="fc:frame:image" content="([^"]*)"/)
  
  return {
    title: titleMatch?.[1],
    description: descriptionMatch?.[1],
    image: imageMatch?.[1],
  }
}

export function generateFrameHtml(data: {
  title: string
  description: string
  image: string
  buttons: Array<{ text: string; action?: string; target?: string }>
  input?: { placeholder: string }
}): string {
  const buttonTags = data.buttons
    .map((button, index) => {
      const action = button.action || 'post'
      const target = button.target ? ` target="${button.target}"` : ''
      return `<meta property="fc:frame:button:${index + 1}" content="${button.text}" />
<meta property="fc:frame:button:${index + 1}:action" content="${action}"${target} />`
    })
    .join('\n')
  
  const inputTag = data.input
    ? `<meta property="fc:frame:input:text" content="${data.input.placeholder}" />`
    : ''
  
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${data.title}</title>
  
  <!-- Frame metadata -->
  <meta property="fc:frame" content="vNext" />
  <meta property="fc:frame:title" content="${data.title}" />
  <meta property="fc:frame:description" content="${data.description}" />
  <meta property="fc:frame:image" content="${data.image}" />
  ${buttonTags}
  ${inputTag}
  
  <!-- Open Graph -->
  <meta property="og:title" content="${data.title}" />
  <meta property="og:description" content="${data.description}" />
  <meta property="og:image" content="${data.image}" />
</head>
<body>
  <h1>${data.title}</h1>
  <p>${data.description}</p>
  <img src="${data.image}" alt="${data.title}" style="max-width: 100%; height: auto;" />
</body>
</html>`
}

export function parseFrameRequest(body: any): {
  buttonIndex?: number
  inputText?: string
  fid?: number
  castHash?: string
} {
  try {
    const trustedData = body.trustedData
    const untrustedData = body.untrustedData
    
    return {
      buttonIndex: untrustedData?.buttonIndex,
      inputText: untrustedData?.inputText,
      fid: untrustedData?.fid,
      castHash: untrustedData?.castHash,
    }
  } catch (error) {
    console.error('Error parsing frame request:', error)
    return {}
  }
}

export function validateFrameSignature(trustedData: any): boolean {
  // This would implement proper signature validation
  // For now, return true for development
  return true
}

export function sanitizeHtml(html: string): string {
  // Basic HTML sanitization - in production, use a proper library like DOMPurify
  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '')
    .replace(/javascript:/gi, '')
    .replace(/on\w+\s*=/gi, '')
}

export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message
  }
  if (typeof error === 'string') {
    return error
  }
  return 'An unknown error occurred'
}

export function retry<T>(
  fn: () => Promise<T>,
  maxAttempts: number = 3,
  delay: number = 1000
): Promise<T> {
  return new Promise((resolve, reject) => {
    let attempts = 0
    
    const attempt = async () => {
      try {
        attempts++
        const result = await fn()
        resolve(result)
      } catch (error) {
        if (attempts >= maxAttempts) {
          reject(error)
        } else {
          setTimeout(attempt, delay * attempts)
        }
      }
    }
    
    attempt()
  })
}
