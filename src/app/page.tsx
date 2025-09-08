'use client'

import React, { useState } from 'react'
import { Scale, Search, MessageCircle, Shield, Zap, ArrowRight } from 'lucide-react'
import { AppShell } from '@/components/layout/app-shell'
import { SearchBar } from '@/components/features/search-bar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { legalCategories, quickScenarios } from '@/data/sample-data'
import { cn } from '@/lib/utils'

export default function HomePage() {
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [isSearching, setIsSearching] = useState(false)

  const handleSearch = async (query: string) => {
    setIsSearching(true)
    try {
      // TODO: Implement actual search API call
      console.log('Searching for:', query)
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      setSearchResults([])
    } catch (error) {
      console.error('Search error:', error)
    } finally {
      setIsSearching(false)
    }
  }

  const handleQuickScenario = (scenarioId: string) => {
    // TODO: Navigate to scenario page or open modal
    console.log('Selected scenario:', scenarioId)
  }

  const handleConnectWallet = () => {
    // TODO: Implement wallet connection
    console.log('Connect wallet')
  }

  return (
    <AppShell onConnectWallet={handleConnectWallet}>
      <div className="py-8 space-y-12">
        {/* Hero Section */}
        <section className="text-center space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-center space-x-3">
              <Scale className="h-12 w-12 text-primary" />
              <h1 className="text-3xl font-bold text-text-primary">Righteous</h1>
            </div>
            <p className="text-xl text-text-secondary max-w-md mx-auto">
              Your pocket guide to legal rights, simplified.
            </p>
          </div>

          {/* Main Search */}
          <div className="max-w-2xl mx-auto">
            <SearchBar
              onSearch={handleSearch}
              isLoading={isSearching}
              placeholder="What legal situation do you need help with?"
              autoFocus
            />
          </div>

          {/* Feature Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
            <FeatureCard
              icon={<Search className="h-6 w-6" />}
              title="Instant Search"
              description="Find your rights in seconds"
            />
            <FeatureCard
              icon={<MessageCircle className="h-6 w-6" />}
              title="AI Guidance"
              description="Get personalized advice"
            />
            <FeatureCard
              icon={<Shield className="h-6 w-6" />}
              title="Know Your Rights"
              description="Plain language explanations"
            />
          </div>
        </section>

        {/* Quick Scenarios */}
        <section className="space-y-6">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-text-primary mb-2">
              Common Situations
            </h2>
            <p className="text-text-secondary">
              Get immediate help with these frequent legal scenarios
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {quickScenarios.map((scenario) => (
              <QuickScenarioCard
                key={scenario.id}
                scenario={scenario}
                onClick={() => handleQuickScenario(scenario.scenarioId)}
              />
            ))}
          </div>
        </section>

        {/* Legal Categories */}
        <section className="space-y-6">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-text-primary mb-2">
              Browse by Category
            </h2>
            <p className="text-text-secondary">
              Explore legal rights by area of law
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {legalCategories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                onClick={() => console.log('Category:', category.id)}
              />
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center space-y-4 py-8">
          <div className="space-y-2">
            <h2 className="text-xl font-semibold text-text-primary">
              Ready to Know Your Rights?
            </h2>
            <p className="text-text-secondary">
              Connect your wallet to access premium content and personalized guidance
            </p>
          </div>
          
          <Button
            size="lg"
            onClick={handleConnectWallet}
            className="flex items-center space-x-2"
          >
            <Zap className="h-4 w-4" />
            <span>Get Started</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </section>
      </div>
    </AppShell>
  )
}

interface FeatureCardProps {
  icon: React.ReactNode
  title: string
  description: string
}

function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="text-center space-y-2">
      <div className="flex items-center justify-center w-12 h-12 bg-primary/20 rounded-lg-custom mx-auto">
        <div className="text-primary">{icon}</div>
      </div>
      <h3 className="font-semibold text-text-primary">{title}</h3>
      <p className="text-sm text-text-secondary">{description}</p>
    </div>
  )
}

interface QuickScenarioCardProps {
  scenario: {
    id: string
    title: string
    description: string
    category: string
  }
  onClick: () => void
}

function QuickScenarioCard({ scenario, onClick }: QuickScenarioCardProps) {
  const category = legalCategories.find(cat => cat.id === scenario.category)
  
  return (
    <Card 
      className="cursor-pointer hover:bg-surface/80 transition-colors"
      onClick={onClick}
    >
      <CardHeader className="pb-3">
        <div className="flex items-center space-x-2">
          <span className="text-lg">{category?.icon}</span>
          <CardTitle className="text-base">{scenario.title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <CardDescription className="text-sm">
          {scenario.description}
        </CardDescription>
        <div className="flex items-center justify-between mt-3">
          <span className="text-xs text-text-secondary capitalize">
            {scenario.category}
          </span>
          <ArrowRight className="h-4 w-4 text-text-secondary" />
        </div>
      </CardContent>
    </Card>
  )
}

interface CategoryCardProps {
  category: {
    id: string
    name: string
    description: string
    icon: string
  }
  onClick: () => void
}

function CategoryCard({ category, onClick }: CategoryCardProps) {
  return (
    <Card 
      className="cursor-pointer hover:bg-surface/80 transition-colors text-center"
      onClick={onClick}
    >
      <CardContent className="p-4">
        <div className="space-y-2">
          <div className="text-2xl">{category.icon}</div>
          <h3 className="font-semibold text-sm text-text-primary">
            {category.name}
          </h3>
          <p className="text-xs text-text-secondary">
            {category.description}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
