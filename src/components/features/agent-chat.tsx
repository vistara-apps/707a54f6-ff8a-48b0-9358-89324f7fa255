'use client'

import React, { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, Loader2, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn, formatDate } from '@/lib/utils'
import { ChatMessage } from '@/types'

interface AgentChatProps {
  messages: ChatMessage[]
  onSendMessage: (message: string) => void
  isLoading?: boolean
  isStreaming?: boolean
  variant?: 'withContext' | 'compact'
  className?: string
  placeholder?: string
  title?: string
  scenarioContext?: string
}

export function AgentChat({
  messages,
  onSendMessage,
  isLoading = false,
  isStreaming = false,
  variant = 'withContext',
  className,
  placeholder = "Ask about your legal rights...",
  title = "Legal Rights Assistant",
  scenarioContext
}: AgentChatProps) {
  const [input, setInput] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim() && !isLoading) {
      onSendMessage(input.trim())
      setInput('')
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  if (variant === 'compact') {
    return (
      <div className={cn("flex flex-col h-full max-h-96", className)}>
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 ? (
            <div className="text-center text-text-secondary py-8">
              <Bot className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p>Ask me about your legal rights</p>
            </div>
          ) : (
            messages.map((message) => (
              <MessageBubble key={message.id} message={message} compact />
            ))
          )}
          {isStreaming && (
            <div className="flex items-center space-x-2 text-text-secondary">
              <Bot className="h-4 w-4" />
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        
        <form onSubmit={handleSubmit} className="p-4 border-t border-primary/20">
          <div className="flex space-x-2">
            <Input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              disabled={isLoading}
              className="flex-1"
            />
            <Button
              type="submit"
              size="icon"
              disabled={!input.trim() || isLoading}
              variant="primary"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </Button>
          </div>
        </form>
      </div>
    )
  }

  return (
    <Card className={cn("flex flex-col h-full max-h-[600px]", className)}>
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center space-x-2">
          <Bot className="h-5 w-5 text-primary" />
          <span>{title}</span>
        </CardTitle>
        {scenarioContext && (
          <div className="text-sm text-text-secondary bg-primary/10 p-3 rounded-md-custom">
            <AlertCircle className="h-4 w-4 inline mr-2" />
            Context: {scenarioContext}
          </div>
        )}
      </CardHeader>
      
      <CardContent className="flex-1 flex flex-col p-0">
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.length === 0 ? (
            <div className="text-center text-text-secondary py-12">
              <Bot className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-semibold mb-2">Legal Rights Assistant</h3>
              <p>I'm here to help you understand your legal rights in plain language.</p>
              <p className="text-sm mt-2">Ask me about employment, housing, consumer rights, and more.</p>
            </div>
          ) : (
            messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))
          )}
          {isStreaming && (
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                <Bot className="h-4 w-4 text-primary" />
              </div>
              <div className="flex items-center space-x-2 text-text-secondary">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                </div>
                <span className="text-sm">Thinking...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 border-t border-primary/20">
          <div className="flex space-x-3">
            <Input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              disabled={isLoading}
              className="flex-1 h-12"
            />
            <Button
              type="submit"
              size="lg"
              disabled={!input.trim() || isLoading}
              variant="primary"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </Button>
          </div>
          <p className="text-xs text-text-secondary mt-2">
            This is general information. Consult a qualified attorney for specific legal advice.
          </p>
        </form>
      </CardContent>
    </Card>
  )
}

interface MessageBubbleProps {
  message: ChatMessage
  compact?: boolean
}

function MessageBubble({ message, compact = false }: MessageBubbleProps) {
  const isUser = message.role === 'user'
  
  if (compact) {
    return (
      <div className={cn(
        "flex items-start space-x-2",
        isUser ? "flex-row-reverse space-x-reverse" : ""
      )}>
        <div className={cn(
          "flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center",
          isUser ? "bg-accent/20" : "bg-primary/20"
        )}>
          {isUser ? (
            <User className="h-3 w-3 text-accent" />
          ) : (
            <Bot className="h-3 w-3 text-primary" />
          )}
        </div>
        <div className={cn(
          "max-w-[80%] p-3 rounded-lg-custom text-sm",
          isUser 
            ? "bg-accent text-accent-foreground ml-auto" 
            : "bg-surface border border-primary/20"
        )}>
          <p className="whitespace-pre-wrap">{message.content}</p>
        </div>
      </div>
    )
  }

  return (
    <div className={cn(
      "flex items-start space-x-3",
      isUser ? "flex-row-reverse space-x-reverse" : ""
    )}>
      <div className={cn(
        "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center",
        isUser ? "bg-accent/20" : "bg-primary/20"
      )}>
        {isUser ? (
          <User className="h-4 w-4 text-accent" />
        ) : (
          <Bot className="h-4 w-4 text-primary" />
        )}
      </div>
      <div className={cn(
        "flex-1 max-w-[80%]",
        isUser ? "text-right" : ""
      )}>
        <div className={cn(
          "p-4 rounded-lg-custom",
          isUser 
            ? "bg-accent text-accent-foreground ml-auto inline-block" 
            : "bg-surface border border-primary/20"
        )}>
          <p className="whitespace-pre-wrap text-base leading-7">{message.content}</p>
        </div>
        <p className="text-xs text-text-secondary mt-1 px-1">
          {formatDate(message.timestamp)}
        </p>
      </div>
    </div>
  )
}
