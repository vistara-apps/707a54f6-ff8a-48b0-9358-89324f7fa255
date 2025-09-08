'use client'

import React from 'react'
import { Scale, Menu, X, Wallet, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface AppShellProps {
  children: React.ReactNode
  className?: string
  showHeader?: boolean
  showNavigation?: boolean
  user?: {
    address?: string
    farcasterUsername?: string
  }
  onConnectWallet?: () => void
  onDisconnectWallet?: () => void
}

export function AppShell({
  children,
  className,
  showHeader = true,
  showNavigation = true,
  user,
  onConnectWallet,
  onDisconnectWallet
}: AppShellProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  return (
    <div className={cn(
      "min-h-screen bg-bg text-text-primary",
      className
    )}>
      {showHeader && (
        <Header
          user={user}
          onConnectWallet={onConnectWallet}
          onDisconnectWallet={onDisconnectWallet}
          showNavigation={showNavigation}
          isMobileMenuOpen={isMobileMenuOpen}
          onToggleMobileMenu={toggleMobileMenu}
        />
      )}
      
      <main className="container max-w-xl px-4 mx-auto">
        {children}
      </main>
      
      {showNavigation && (
        <Navigation 
          isMobileMenuOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  )
}

interface HeaderProps {
  user?: {
    address?: string
    farcasterUsername?: string
  }
  onConnectWallet?: () => void
  onDisconnectWallet?: () => void
  showNavigation: boolean
  isMobileMenuOpen: boolean
  onToggleMobileMenu: () => void
}

function Header({
  user,
  onConnectWallet,
  onDisconnectWallet,
  showNavigation,
  isMobileMenuOpen,
  onToggleMobileMenu
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/20 bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/60">
      <div className="container max-w-xl px-4 mx-auto">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Scale className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold text-text-primary">Righteous</span>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2 text-sm">
                  <User className="h-4 w-4 text-text-secondary" />
                  <span className="text-text-secondary">
                    {user.farcasterUsername || 
                     (user.address ? `${user.address.slice(0, 6)}...${user.address.slice(-4)}` : 'Connected')}
                  </span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onDisconnectWallet}
                >
                  Disconnect
                </Button>
              </div>
            ) : (
              <Button
                variant="primary"
                size="sm"
                onClick={onConnectWallet}
                className="flex items-center space-x-2"
              >
                <Wallet className="h-4 w-4" />
                <span>Connect Wallet</span>
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          {showNavigation && (
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={onToggleMobileMenu}
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}

interface NavigationProps {
  isMobileMenuOpen: boolean
  onClose: () => void
}

function Navigation({ isMobileMenuOpen, onClose }: NavigationProps) {
  const navigationItems = [
    { label: 'Search Rights', href: '/', icon: Scale },
    { label: 'Common Scenarios', href: '/scenarios', icon: Menu },
    { label: 'My Purchases', href: '/purchases', icon: User },
  ]

  return (
    <>
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Mobile Menu */}
      <nav className={cn(
        "fixed top-16 left-0 right-0 z-50 bg-surface border-b border-primary/20 md:hidden transform transition-transform duration-200 ease-in-out",
        isMobileMenuOpen ? "translate-y-0" : "-translate-y-full"
      )}>
        <div className="container max-w-xl px-4 mx-auto py-4">
          <div className="space-y-2">
            {navigationItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="flex items-center space-x-3 px-3 py-2 rounded-md-custom text-text-primary hover:bg-primary/10 transition-colors"
                onClick={onClose}
              >
                <item.icon className="h-5 w-5 text-text-secondary" />
                <span>{item.label}</span>
              </a>
            ))}
          </div>
          
          {/* Mobile Wallet Connection */}
          <div className="mt-6 pt-4 border-t border-primary/20">
            <Button
              variant="primary"
              className="w-full flex items-center justify-center space-x-2"
            >
              <Wallet className="h-4 w-4" />
              <span>Connect Wallet</span>
            </Button>
          </div>
        </div>
      </nav>
    </>
  )
}

// Simplified version for Frame usage
export function FrameShell({
  children,
  title = "Righteous",
  className
}: {
  children: React.ReactNode
  title?: string
  className?: string
}) {
  return (
    <div className={cn(
      "min-h-screen bg-bg text-text-primary",
      className
    )}>
      <div className="container max-w-xl px-4 mx-auto py-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <Scale className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold text-text-primary">{title}</h1>
          </div>
          <p className="text-text-secondary">Your pocket guide to legal rights, simplified.</p>
        </div>
        
        {children}
      </div>
    </div>
  )
}
