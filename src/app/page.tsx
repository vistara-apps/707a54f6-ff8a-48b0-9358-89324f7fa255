'use client';

import React, { useState } from 'react';
import { AppShell } from '@/components/righteous/AppShell';
import { SearchBar } from '@/components/righteous/SearchBar';
import { RighteousCard } from '@/components/righteous/RighteousCard';
import { AgentChat } from '@/components/righteous/AgentChat';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Scale, Shield, Users, Gavel, ArrowRight } from 'lucide-react';

// Sample data - in real app, this would come from Supabase
const sampleTopics = [
  {
    id: '1',
    title: 'Miranda Rights',
    description: 'Understanding your rights when arrested or questioned by police',
    isPremium: false,
  },
  {
    id: '2',
    title: 'Tenant Rights',
    description: 'Know your rights as a renter and how to handle landlord disputes',
    isPremium: false,
  },
  {
    id: '3',
    title: 'Workplace Discrimination',
    description: 'Comprehensive guide to employment rights and reporting violations',
    isPremium: true,
    price: 2.99,
  },
  {
    id: '4',
    title: 'Consumer Protection',
    description: 'Your rights when making purchases and dealing with fraud',
    isPremium: true,
    price: 1.99,
  },
];

const sampleScenarios = [
  {
    id: '1',
    title: 'Traffic Stop Interaction',
    description: 'Step-by-step guidance for police traffic stops',
    isPremium: false,
  },
  {
    id: '2',
    title: 'Eviction Notice Response',
    description: 'What to do when you receive an eviction notice',
    isPremium: true,
    price: 4.99,
  },
  {
    id: '3',
    title: 'Workplace Harassment',
    description: 'How to document and report workplace harassment',
    isPremium: true,
    price: 3.99,
  },
];

export default function HomePage() {
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [selectedContent, setSelectedContent] = useState<any>(null);

  const handleSearch = async (query: string) => {
    setIsSearching(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Filter sample data based on query
      const filteredTopics = sampleTopics.filter(topic =>
        topic.title.toLowerCase().includes(query.toLowerCase()) ||
        topic.description.toLowerCase().includes(query.toLowerCase())
      );
      
      const filteredScenarios = sampleScenarios.filter(scenario =>
        scenario.title.toLowerCase().includes(query.toLowerCase()) ||
        scenario.description.toLowerCase().includes(query.toLowerCase())
      );
      
      setSearchResults([...filteredTopics, ...filteredScenarios]);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setIsSearching(false);
    }
  };

  const handleContentClick = (content: any) => {
    setSelectedContent(content);
    if (content.isPremium) {
      // Handle premium content purchase
      console.log('Purchase required for:', content.title);
    } else {
      // Show free content
      setShowChat(true);
    }
  };

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Hero Section */}
        <section className="text-center py-8">
          <div className="flex items-center justify-center mb-4">
            <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-righteous-primary">
              <Scale className="h-8 w-8 text-white" />
            </div>
          </div>
          
          <h1 className="righteous-text-display mb-4">
            Your Pocket Guide to Legal Rights
          </h1>
          
          <p className="righteous-text-body text-text-secondary max-w-2xl mx-auto mb-8">
            Get instant, simplified access to legal rights information and scenario-specific guidance 
            when you need it most. Powered by AI and designed for real-world situations.
          </p>

          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="flex items-center gap-2 text-sm text-text-secondary">
              <Shield className="h-4 w-4 text-righteous-accent" />
              <span>Simplified Language</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-text-secondary">
              <Users className="h-4 w-4 text-righteous-accent" />
              <span>Scenario-Specific</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-text-secondary">
              <Gavel className="h-4 w-4 text-righteous-accent" />
              <span>AI-Powered</span>
            </div>
          </div>
        </section>

        {/* Search Section */}
        <section>
          <SearchBar 
            onSearch={handleSearch}
            isLoading={isSearching}
            className="mb-6"
          />
          
          {searchResults.length > 0 && (
            <div className="space-y-4">
              <h2 className="righteous-text-heading">Search Results</h2>
              <div className="grid gap-4">
                {searchResults.map((result) => (
                  <RighteousCard
                    key={result.id}
                    title={result.title}
                    description={result.description}
                    isPremium={result.isPremium}
                    price={result.price}
                    onClick={() => handleContentClick(result)}
                  />
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Popular Topics */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="righteous-text-heading">Popular Rights Topics</h2>
            <Button variant="ghost" className="text-righteous-accent">
              View All <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
          
          <div className="grid gap-4 md:grid-cols-2">
            {sampleTopics.slice(0, 4).map((topic) => (
              <RighteousCard
                key={topic.id}
                title={topic.title}
                description={topic.description}
                isPremium={topic.isPremium}
                price={topic.price}
                onClick={() => handleContentClick(topic)}
              />
            ))}
          </div>
        </section>

        {/* Common Scenarios */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="righteous-text-heading">Common Scenarios</h2>
            <Button variant="ghost" className="text-righteous-accent">
              View All <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
          
          <div className="grid gap-4">
            {sampleScenarios.map((scenario) => (
              <RighteousCard
                key={scenario.id}
                title={scenario.title}
                description={scenario.description}
                isPremium={scenario.isPremium}
                price={scenario.price}
                onClick={() => handleContentClick(scenario)}
              />
            ))}
          </div>
        </section>

        {/* AI Chat Section */}
        {showChat && (
          <section>
            <h2 className="righteous-text-heading mb-4">Get Personalized Guidance</h2>
            <AgentChat
              variant="withContext"
              initialMessage="Hi! I'm here to help you understand your legal rights. What situation are you dealing with?"
              onResponse={(response) => {
                console.log('AI Response:', response);
              }}
            />
          </section>
        )}

        {/* CTA Section */}
        <section className="text-center py-8">
          <Card className="bg-gradient-to-r from-righteous-primary/10 to-righteous-accent/10 border-righteous-primary/20">
            <CardHeader>
              <CardTitle className="righteous-text-heading">
                Need Immediate Help?
              </CardTitle>
              <CardDescription>
                Start a conversation with our AI assistant for personalized legal guidance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                variant="primary" 
                size="lg"
                onClick={() => setShowChat(true)}
                className="w-full sm:w-auto"
              >
                Get Help Now
              </Button>
            </CardContent>
          </Card>
        </section>
      </div>
    </AppShell>
  );
}
