'use client';

import React, { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { SearchBarProps } from '@/types';

export function SearchBar({ 
  onSearch, 
  placeholder = "Search legal rights or describe your situation...", 
  isLoading = false,
  className 
}: SearchBarProps & { className?: string }) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() && !isLoading) {
      onSearch(query.trim());
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  return (
    <form onSubmit={handleSubmit} className={cn("w-full", className)}>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          {isLoading ? (
            <Loader2 className="h-5 w-5 text-text-secondary animate-spin" />
          ) : (
            <Search className="h-5 w-5 text-text-secondary" />
          )}
        </div>
        
        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          placeholder={placeholder}
          disabled={isLoading}
          className={cn(
            "righteous-input w-full pl-10 pr-4 py-3",
            "focus:ring-2 focus:ring-righteous-primary focus:border-transparent",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            "placeholder:text-text-secondary/70"
          )}
        />
        
        {query && (
          <button
            type="submit"
            disabled={isLoading}
            className={cn(
              "absolute inset-y-0 right-0 pr-3 flex items-center",
              "text-righteous-primary hover:text-righteous-primary/80",
              "disabled:opacity-50 disabled:cursor-not-allowed",
              "transition-colors duration-200"
            )}
          >
            <span className="text-sm font-medium">Search</span>
          </button>
        )}
      </div>
      
      {/* Quick suggestions */}
      <div className="mt-2 flex flex-wrap gap-2">
        {[
          "Police interaction",
          "Landlord dispute", 
          "Workplace rights",
          "Consumer protection"
        ].map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => {
              setQuery(suggestion);
              onSearch(suggestion);
            }}
            disabled={isLoading}
            className={cn(
              "px-3 py-1 text-xs rounded-full",
              "bg-surface hover:bg-surface/80",
              "text-text-secondary hover:text-text-primary",
              "border border-border hover:border-righteous-primary/50",
              "transition-all duration-200",
              "disabled:opacity-50 disabled:cursor-not-allowed"
            )}
          >
            {suggestion}
          </button>
        ))}
      </div>
    </form>
  );
}
