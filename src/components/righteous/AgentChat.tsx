'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { AgentChatProps, AIGuidanceResponse } from '@/types';

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  actionItems?: string[];
  relatedRights?: string[];
}

export function AgentChat({ 
  variant = 'withContext', 
  initialMessage,
  onResponse 
}: AgentChatProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (initialMessage) {
      setMessages([{
        id: Date.now().toString(),
        type: 'bot',
        content: initialMessage,
        timestamp: new Date()
      }]);
    }
  }, [initialMessage]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: input.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Call AI guidance API
      const response = await fetch('/api/ai/guidance', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          scenario: input.trim(),
          userId: 'anonymous' // In real app, get from auth context
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get guidance');
      }

      const aiResponse: AIGuidanceResponse = await response.json();
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: aiResponse.guidance,
        timestamp: new Date(),
        actionItems: aiResponse.actionItems,
        relatedRights: aiResponse.relatedRights
      };

      setMessages(prev => [...prev, botMessage]);
      onResponse?.(aiResponse);
    } catch (error) {
      console.error('Error getting AI guidance:', error);
      
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: "I'm sorry, I'm having trouble processing your request right now. Please try again or contact support if the issue persists.",
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const isCompact = variant === 'compact';

  return (
    <Card className={cn(
      "flex flex-col",
      isCompact ? "h-96" : "h-[500px]",
      "bg-surface border-border"
    )}>
      <CardHeader className={cn("pb-3", isCompact && "py-3")}>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Bot className="h-5 w-5 text-righteous-accent" />
          Legal Rights Assistant
        </CardTitle>
      </CardHeader>
      
      <CardContent className="flex-1 flex flex-col p-0">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 space-y-4">
          {messages.length === 0 && (
            <div className="flex items-center justify-center h-full text-text-secondary">
              <div className="text-center">
                <Bot className="h-12 w-12 mx-auto mb-2 text-righteous-accent/50" />
                <p>Ask me about your legal rights or describe your situation</p>
              </div>
            </div>
          )}
          
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "flex gap-3",
                message.type === 'user' ? "justify-end" : "justify-start"
              )}
            >
              {message.type === 'bot' && (
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 rounded-full bg-righteous-accent/20 flex items-center justify-center">
                    <Bot className="h-4 w-4 text-righteous-accent" />
                  </div>
                </div>
              )}
              
              <div className={cn(
                "max-w-[80%] rounded-lg px-3 py-2",
                message.type === 'user' 
                  ? "bg-righteous-primary text-white ml-auto" 
                  : "bg-background border border-border"
              )}>
                <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                
                {/* Action items */}
                {message.actionItems && message.actionItems.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-border/50">
                    <p className="text-xs font-medium text-righteous-accent mb-2">Action Items:</p>
                    <ul className="space-y-1">
                      {message.actionItems.map((item, index) => (
                        <li key={index} className="text-xs flex items-start gap-2">
                          <span className="text-righteous-accent">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
                {/* Related rights */}
                {message.relatedRights && message.relatedRights.length > 0 && (
                  <div className="mt-2 pt-2 border-t border-border/50">
                    <p className="text-xs font-medium text-righteous-accent mb-1">Related Rights:</p>
                    <div className="flex flex-wrap gap-1">
                      {message.relatedRights.map((right, index) => (
                        <span 
                          key={index}
                          className="text-xs px-2 py-1 bg-righteous-accent/10 text-righteous-accent rounded-full"
                        >
                          {right}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              {message.type === 'user' && (
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 rounded-full bg-righteous-primary/20 flex items-center justify-center">
                    <User className="h-4 w-4 text-righteous-primary" />
                  </div>
                </div>
              )}
            </div>
          ))}
          
          {isLoading && (
            <div className="flex gap-3 justify-start">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 rounded-full bg-righteous-accent/20 flex items-center justify-center">
                  <Bot className="h-4 w-4 text-righteous-accent" />
                </div>
              </div>
              <div className="bg-background border border-border rounded-lg px-3 py-2">
                <div className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin text-righteous-accent" />
                  <span className="text-sm text-text-secondary">Thinking...</span>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
        
        {/* Input */}
        <div className="border-t border-border p-4">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Describe your situation or ask about your rights..."
              disabled={isLoading}
              className="flex-1 righteous-input py-2"
            />
            <Button
              type="submit"
              variant="primary"
              size="icon"
              disabled={!input.trim() || isLoading}
            >
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </CardContent>
    </Card>
  );
}
