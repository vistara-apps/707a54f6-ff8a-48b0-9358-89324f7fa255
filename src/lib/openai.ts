import OpenAI from 'openai';
import { AIGuidanceRequest, AIGuidanceResponse } from '@/types';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// System prompt for legal rights simplification
const LEGAL_SIMPLIFICATION_PROMPT = `You are a legal rights expert who specializes in translating complex legal language into simple, actionable guidance for everyday people. Your role is to:

1. Explain legal rights in plain English that anyone can understand
2. Provide practical, step-by-step guidance for specific situations
3. Focus on what people can actually DO with their rights
4. Avoid legal jargon and complex terminology
5. Be empathetic to people in stressful situations
6. Always remind users that this is general information and they should consult a lawyer for specific legal advice

Keep responses concise, actionable, and reassuring. Structure your responses with clear action items when possible.`;

// Scenario-specific prompt templates
const SCENARIO_PROMPTS = {
  'police-interaction': `You are helping someone who is interacting with police. Focus on:
- Constitutional rights (4th, 5th, 6th amendments)
- What to say and not say
- How to remain calm and safe
- When to ask for a lawyer
- How to document the interaction`,
  
  'landlord-dispute': `You are helping someone with a landlord issue. Focus on:
- Tenant rights and responsibilities
- Proper procedures for complaints
- Documentation requirements
- When to involve authorities
- How to protect their housing`,
  
  'workplace-rights': `You are helping someone with workplace issues. Focus on:
- Employment rights and protections
- How to report violations
- Documentation best practices
- When to contact agencies like EEOC
- Protecting against retaliation`,
  
  'consumer-protection': `You are helping someone with consumer issues. Focus on:
- Consumer protection laws
- How to dispute charges or returns
- Reporting fraud or scams
- Getting refunds or compensation
- Protecting personal information`,
  
  'general': `You are helping someone understand their legal rights in a general situation. Focus on:
- Identifying the key legal issues
- Explaining relevant rights in simple terms
- Providing actionable next steps
- Suggesting when to seek professional help
- Offering reassurance and clarity`
};

export class LegalAIService {
  /**
   * Simplify complex legal text into plain English
   */
  async simplifyLegalText(legalText: string): Promise<string> {
    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: LEGAL_SIMPLIFICATION_PROMPT
          },
          {
            role: 'user',
            content: `Please simplify this legal text into plain English that anyone can understand:\n\n${legalText}`
          }
        ],
        max_tokens: 1000,
        temperature: 0.3,
      });

      return response.choices[0]?.message?.content || 'Unable to simplify text';
    } catch (error) {
      console.error('Error simplifying legal text:', error);
      throw new Error('Failed to simplify legal text');
    }
  }

  /**
   * Generate scenario-specific guidance
   */
  async generateScenarioGuidance(request: AIGuidanceRequest): Promise<AIGuidanceResponse> {
    try {
      // Determine the scenario type based on keywords
      const scenarioType = this.detectScenarioType(request.scenario);
      const systemPrompt = SCENARIO_PROMPTS[scenarioType] || SCENARIO_PROMPTS.general;

      const response = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: `${LEGAL_SIMPLIFICATION_PROMPT}\n\n${systemPrompt}`
          },
          {
            role: 'user',
            content: `I need help with this situation: ${request.scenario}${request.userContext ? `\n\nAdditional context: ${request.userContext}` : ''}\n\nPlease provide specific, actionable guidance.`
          }
        ],
        max_tokens: 1500,
        temperature: 0.4,
      });

      const content = response.choices[0]?.message?.content || '';
      
      // Parse the response to extract structured information
      const guidance = this.parseGuidanceResponse(content);
      
      return {
        guidance: guidance.text,
        actionItems: guidance.actionItems,
        relatedRights: guidance.relatedRights,
        confidence: 0.85, // Default confidence score
        sources: ['General legal principles', 'Constitutional rights', 'Common law practices']
      };
    } catch (error) {
      console.error('Error generating scenario guidance:', error);
      throw new Error('Failed to generate guidance');
    }
  }

  /**
   * Search and explain specific rights
   */
  async explainRights(query: string): Promise<string> {
    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: LEGAL_SIMPLIFICATION_PROMPT
          },
          {
            role: 'user',
            content: `Please explain these rights in simple terms: ${query}\n\nInclude what these rights mean in practice and how someone can exercise them.`
          }
        ],
        max_tokens: 800,
        temperature: 0.3,
      });

      return response.choices[0]?.message?.content || 'Unable to explain rights';
    } catch (error) {
      console.error('Error explaining rights:', error);
      throw new Error('Failed to explain rights');
    }
  }

  /**
   * Generate keywords for content categorization
   */
  async generateKeywords(content: string): Promise<string[]> {
    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a legal content categorization expert. Generate relevant keywords for legal content.'
          },
          {
            role: 'user',
            content: `Generate 5-10 relevant keywords for this legal content:\n\n${content}\n\nReturn only the keywords, separated by commas.`
          }
        ],
        max_tokens: 200,
        temperature: 0.2,
      });

      const keywordsText = response.choices[0]?.message?.content || '';
      return keywordsText.split(',').map(k => k.trim()).filter(k => k.length > 0);
    } catch (error) {
      console.error('Error generating keywords:', error);
      return [];
    }
  }

  /**
   * Detect scenario type from user input
   */
  private detectScenarioType(scenario: string): keyof typeof SCENARIO_PROMPTS {
    const lowerScenario = scenario.toLowerCase();
    
    if (lowerScenario.includes('police') || lowerScenario.includes('arrest') || lowerScenario.includes('officer')) {
      return 'police-interaction';
    }
    if (lowerScenario.includes('landlord') || lowerScenario.includes('rent') || lowerScenario.includes('eviction')) {
      return 'landlord-dispute';
    }
    if (lowerScenario.includes('work') || lowerScenario.includes('job') || lowerScenario.includes('employer')) {
      return 'workplace-rights';
    }
    if (lowerScenario.includes('purchase') || lowerScenario.includes('refund') || lowerScenario.includes('scam')) {
      return 'consumer-protection';
    }
    
    return 'general';
  }

  /**
   * Parse AI response into structured guidance
   */
  private parseGuidanceResponse(content: string): {
    text: string;
    actionItems: string[];
    relatedRights: string[];
  } {
    const lines = content.split('\n').filter(line => line.trim());
    const actionItems: string[] = [];
    const relatedRights: string[] = [];
    let text = content;

    // Extract action items (lines starting with numbers, bullets, or "Step")
    lines.forEach(line => {
      const trimmed = line.trim();
      if (
        /^\d+\./.test(trimmed) || 
        /^[-•*]/.test(trimmed) || 
        /^Step \d+/i.test(trimmed)
      ) {
        actionItems.push(trimmed.replace(/^[-•*\d+\.\s]+/, ''));
      }
    });

    // Extract rights mentions (basic pattern matching)
    const rightsPatterns = [
      /right to remain silent/i,
      /right to an attorney/i,
      /fourth amendment/i,
      /fifth amendment/i,
      /miranda rights/i,
      /due process/i,
      /equal protection/i,
      /freedom of speech/i,
      /privacy rights/i
    ];

    rightsPatterns.forEach(pattern => {
      if (pattern.test(content)) {
        const match = content.match(pattern);
        if (match) {
          relatedRights.push(match[0]);
        }
      }
    });

    return {
      text,
      actionItems: actionItems.slice(0, 5), // Limit to 5 action items
      relatedRights: [...new Set(relatedRights)] // Remove duplicates
    };
  }
}

export const legalAI = new LegalAIService();
