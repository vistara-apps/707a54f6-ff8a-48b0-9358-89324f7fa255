'use client';

import React from 'react';
import { Scale, Menu, User, Wallet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface AppShellProps {
  children: React.ReactNode;
  className?: string;
  showHeader?: boolean;
  showWalletConnect?: boolean;
  onWalletConnect?: () => void;
  isWalletConnected?: boolean;
  userAddress?: string;
}

export function AppShell({
  children,
  className,
  showHeader = true,
  showWalletConnect = true,
  onWalletConnect,
  isWalletConnected = false,
  userAddress
}: AppShellProps) {
  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <div className={cn("frame-container", className)}>
      {showHeader && (
        <header className="border-b border-border bg-surface/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="righteous-container">
            <div className="flex items-center justify-between py-4">
              {/* Logo and Title */}
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-righteous-primary">
                  <Scale className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="righteous-text-heading text-lg">Righteous</h1>
                  <p className="text-xs text-text-secondary">Your pocket guide to legal rights</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2">
                {showWalletConnect && (
                  <>
                    {isWalletConnected && userAddress ? (
                      <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-righteous-accent/10 border border-righteous-accent/20">
                        <Wallet className="h-4 w-4 text-righteous-accent" />
                        <span className="text-sm font-medium text-righteous-accent">
                          {formatAddress(userAddress)}
                        </span>
                      </div>
                    ) : (
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={onWalletConnect}
                        className="flex items-center gap-2"
                      >
                        <Wallet className="h-4 w-4" />
                        Connect Wallet
                      </Button>
                    )}
                  </>
                )}
                
                <Button variant="icon" size="icon">
                  <Menu className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </header>
      )}

      {/* Main Content */}
      <main className="frame-content flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-surface/30 mt-auto">
        <div className="righteous-container py-4">
          <div className="flex items-center justify-between text-sm text-text-secondary">
            <div className="flex items-center gap-4">
              <span>© 2024 Righteous</span>
              <span>•</span>
              <a href="#" className="hover:text-text-primary transition-colors">
                Privacy
              </a>
              <span>•</span>
              <a href="#" className="hover:text-text-primary transition-colors">
                Terms
              </a>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-xs">Powered by</span>
              <div className="flex items-center gap-1">
                <span className="text-xs font-medium text-righteous-accent">Farcaster</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
