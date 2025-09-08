'use client'

import React, { useState, useCallback } from 'react'
import { Search, Loader2 } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { cn, debounce } from '@/lib/utils'

interface SearchBarProps {
  onSearch: (query: string) => void
  onInputChange?: (query: string) => void
  placeholder?: string
  isLoading?: boolean
  className?: string
  autoFocus?: boolean
}

export function SearchBar({
  onSearch,
  onInputChange,
  placeholder = "Search your legal rights...",
  isLoading = false,
  className,
  autoFocus = false
}: SearchBarProps) {
  const [query, setQuery] = useState('')

  // Debounced input change handler
  const debouncedInputChange = useCallback(
    debounce((value: string) => {
      onInputChange?.(value)
    }, 300),
    [onInputChange]
  )

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setQuery(value)
    debouncedInputChange(value)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      onSearch(query.trim())
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && query.trim()) {
      e.preventDefault()
      onSearch(query.trim())
    }
  }

  return (
    <form 
      onSubmit={handleSubmit}
      className={cn(
        "relative flex items-center w-full max-w-xl mx-auto",
        className
      )}
    >
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-secondary" />
        <Input
          type="text"
          value={query}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          autoFocus={autoFocus}
          disabled={isLoading}
          className="pl-10 pr-4 h-12 text-base bg-surface border-primary/20 focus:border-primary"
        />
      </div>
      
      <Button
        type="submit"
        disabled={!query.trim() || isLoading}
        className="ml-2 h-12 px-6"
        variant="primary"
      >
        {isLoading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin mr-2" />
            Searching...
          </>
        ) : (
          'Search'
        )}
      </Button>
    </form>
  )
}

// Variant for compact display
export function CompactSearchBar({
  onSearch,
  placeholder = "Search rights...",
  isLoading = false,
  className
}: Omit<SearchBarProps, 'onInputChange' | 'autoFocus'>) {
  const [query, setQuery] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      onSearch(query.trim())
    }
  }

  return (
    <form 
      onSubmit={handleSubmit}
      className={cn("relative flex items-center w-full", className)}
    >
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-secondary" />
        <Input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          disabled={isLoading}
          className="pl-10 pr-12 h-10 text-sm bg-surface border-primary/20"
        />
        <Button
          type="submit"
          size="sm"
          disabled={!query.trim() || isLoading}
          className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 px-3"
          variant="primary"
        >
          {isLoading ? (
            <Loader2 className="h-3 w-3 animate-spin" />
          ) : (
            <Search className="h-3 w-3" />
          )}
        </Button>
      </div>
    </form>
  )
}
