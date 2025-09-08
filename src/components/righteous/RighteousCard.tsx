'use client';

import React from 'react';
import { Lock, DollarSign } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn, formatPrice } from '@/lib/utils';
import { CardProps } from '@/types';

export function RighteousCard({
  title,
  description,
  isPremium = false,
  price,
  onClick,
  className
}: CardProps) {
  return (
    <Card 
      className={cn(
        "cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-[1.02]",
        "border-border hover:border-righteous-primary/50",
        isPremium && "border-righteous-accent/30 bg-gradient-to-br from-surface to-surface/50",
        className
      )}
      onClick={onClick}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <CardTitle className="flex-1 pr-2">
            {title}
          </CardTitle>
          
          {isPremium && (
            <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-righteous-accent/20 text-righteous-accent">
              <Lock className="h-3 w-3" />
              <span className="text-xs font-medium">Premium</span>
            </div>
          )}
        </div>
        
        <CardDescription className="text-sm leading-relaxed">
          {description}
        </CardDescription>
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {isPremium && price && (
              <div className="flex items-center gap-1 text-righteous-accent">
                <DollarSign className="h-4 w-4" />
                <span className="font-semibold">{formatPrice(price)}</span>
              </div>
            )}
            
            {!isPremium && (
              <span className="text-sm text-righteous-accent font-medium">
                Free
              </span>
            )}
          </div>
          
          <Button
            variant="primary"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onClick?.();
            }}
            className="ml-auto"
          >
            {isPremium ? 'Unlock' : 'View'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
