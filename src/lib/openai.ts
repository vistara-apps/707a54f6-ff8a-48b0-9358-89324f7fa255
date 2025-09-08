import OpenAI from 'openai';
import { RighteousError } from '@/types';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export interface AIResponse {
  content: string;
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
}

export class OpenAIService {
  private static instance: OpenAIService;

  public static getInstance(): OpenAIService {
    if (!OpenAIService.instance) {
      OpenAIService.instance = new OpenAIService();
    }
    return OpenAIService.instance;
  }

  /**
   * Simplify complex legal text into plain language
   */
  async simplifyLegalText(legalText: string): Promise<AIResponse> {
    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: `You are a legal expert who specializes in translating complex legal language into simple, actionable terms that anyone can understand. 
            
            Your task is to:
            1. Break down complex legal jargon into plain English
            2. Explain what rights mean in practical terms
            3. Provide actionable steps when applicable
            4. Use clear, concise language
            5. Maintain accuracy while improving accessibility
            
            Format your response in a clear, structured way with bullet points or numbered lists when helpful.`
          },
          {
            role: 'user',
            content: `Please simplify this legal text: ${legalText}`
          }
        ],
        temperature: 0.3,
        max_tokens: 1000,
      });

      const content = response.choices[0]?.message?.content;
      if (!content) {
        throw new RighteousError('No response from OpenAI', 'AI_ERROR');
      }

      return {
        content,
        usage: {
          promptTokens: response.usage?.prompt_tokens || 0,
          completionTokens: response.usage?.completion_tokens || 0,
          totalTokens: response.usage?.total_tokens || 0,
        }
      };
    } catch (error) {
      console.error('OpenAI simplification error:', error);
      throw new RighteousError(
        'Failed to simplify legal text',
        'AI_SIMPLIFICATION_ERROR'
      );
    }
  }

  /**
   * Generate scenario-specific guidance
   */
  async generateScenarioGuidance(
    scenarioTemplate: string,
    userQuery: string,
    context?: string
  ): Promise<AIResponse> {
    try {
      const systemPrompt = `You are a legal rights advisor helping people understand their rights in specific situations. 
      
      Your responses should:
      1. Be practical and actionable
      2. Focus on immediate steps the person can take
      3. Explain relevant rights clearly
      4. Provide specific guidance for the situation
      5. Include important warnings or considerations
      6. Be empathetic and supportive
      
      Always remind users that this is general information and they should consult with a qualified attorney for specific legal advice.
      
      Scenario Template: ${scenarioTemplate}
      ${context ? `Additional Context: ${context}` : ''}`;

      const response = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: systemPrompt
          },
          {
            role: 'user',
            content: userQuery
          }
        ],
        temperature: 0.4,
        max_tokens: 1500,
      });

      const content = response.choices[0]?.message?.content;
      if (!content) {
        throw new RighteousError('No response from OpenAI', 'AI_ERROR');
      }

      return {
        content,
        usage: {
          promptTokens: response.usage?.prompt_tokens || 0,
          completionTokens: response.usage?.completion_tokens || 0,
          totalTokens: response.usage?.total_tokens || 0,
        }
      };
    } catch (error) {
      console.error('OpenAI scenario guidance error:', error);
      throw new RighteousError(
        'Failed to generate scenario guidance',
        'AI_GUIDANCE_ERROR'
      );
    }
  }

  /**
   * Generate search keywords from user query
   */
  async generateSearchKeywords(userQuery: string): Promise<string[]> {
    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: `You are a legal search expert. Given a user's query about legal rights, generate relevant search keywords that would help find the most appropriate legal information.
            
            Return only a JSON array of keywords, no other text. Focus on:
            1. Legal terms and concepts
            2. Relevant areas of law
            3. Common synonyms and variations
            4. Specific situations or contexts
            
            Example: ["employment", "workplace rights", "discrimination", "harassment"]`
          },
          {
            role: 'user',
            content: userQuery
          }
        ],
        temperature: 0.2,
        max_tokens: 200,
      });

      const content = response.choices[0]?.message?.content;
      if (!content) {
        throw new RighteousError('No response from OpenAI', 'AI_ERROR');
      }

      try {
        return JSON.parse(content);
      } catch {
        // Fallback: extract keywords manually
        return content
          .replace(/[^\w\s,]/g, '')
          .split(',')
          .map(k => k.trim())
          .filter(k => k.length > 0);
      }
    } catch (error) {
      console.error('OpenAI keyword generation error:', error);
      // Fallback: basic keyword extraction
      return userQuery
        .toLowerCase()
        .split(/\s+/)
        .filter(word => word.length > 3);
    }
  }

  /**
   * Analyze user query to determine intent and category
   */
  async analyzeUserIntent(userQuery: string): Promise<{
    intent: 'search' | 'scenario' | 'general';
    category: string;
    confidence: number;
    suggestedActions: string[];
  }> {
    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: `Analyze the user's query to determine their intent and categorize their legal question.
            
            Return a JSON object with:
            - intent: "search" (looking for specific rights info), "scenario" (need guidance for situation), or "general" (broad question)
            - category: one of "employment", "housing", "consumer", "criminal", "civil", "family", "immigration", "disability", "general"
            - confidence: number between 0-1
            - suggestedActions: array of 2-3 suggested next steps
            
            Example:
            {
              "intent": "scenario",
              "category": "employment",
              "confidence": 0.9,
              "suggestedActions": ["Review workplace harassment policies", "Document incidents", "Contact HR department"]
            }`
          },
          {
            role: 'user',
            content: userQuery
          }
        ],
        temperature: 0.1,
        max_tokens: 300,
      });

      const content = response.choices[0]?.message?.content;
      if (!content) {
        throw new RighteousError('No response from OpenAI', 'AI_ERROR');
      }

      return JSON.parse(content);
    } catch (error) {
      console.error('OpenAI intent analysis error:', error);
      // Fallback analysis
      return {
        intent: 'general',
        category: 'general',
        confidence: 0.5,
        suggestedActions: ['Search for relevant rights information', 'Explore common scenarios']
      };
    }
  }

  /**
   * Stream response for real-time chat
   */
  async *streamScenarioGuidance(
    scenarioTemplate: string,
    userQuery: string,
    context?: string
  ): AsyncGenerator<string, void, unknown> {
    try {
      const systemPrompt = `You are a legal rights advisor helping people understand their rights in specific situations. 
      
      Your responses should:
      1. Be practical and actionable
      2. Focus on immediate steps the person can take
      3. Explain relevant rights clearly
      4. Provide specific guidance for the situation
      5. Include important warnings or considerations
      6. Be empathetic and supportive
      
      Always remind users that this is general information and they should consult with a qualified attorney for specific legal advice.
      
      Scenario Template: ${scenarioTemplate}
      ${context ? `Additional Context: ${context}` : ''}`;

      const stream = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: systemPrompt
          },
          {
            role: 'user',
            content: userQuery
          }
        ],
        temperature: 0.4,
        max_tokens: 1500,
        stream: true,
      });

      for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content;
        if (content) {
          yield content;
        }
      }
    } catch (error) {
      console.error('OpenAI streaming error:', error);
      throw new RighteousError(
        'Failed to stream scenario guidance',
        'AI_STREAMING_ERROR'
      );
    }
  }
}

export const aiService = OpenAIService.getInstance();
