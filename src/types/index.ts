// Database Types based on PRD Data Model
export interface User {
  userId: string;
  farcasterProfileId: string;
  walletAddress?: string;
  purchasedContentIds: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface RightsTopic {
  topicId: string;
  title: string;
  shortDescription: string;
  detailedContent: string;
  keywords: string[];
  isPremium: boolean;
  price?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Scenario {
  scenarioId: string;
  title: string;
  triggerKeywords: string[];
  aiPromptTemplate: string;
  checklists: ChecklistItem[];
  rightsReferenced: string[];
  isPremium: boolean;
  price?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ChecklistItem {
  id: string;
  text: string;
  isCompleted?: boolean;
  priority: 'low' | 'medium' | 'high';
}

export interface Transaction {
  transactionId: string;
  userId: string;
  contentId: string;
  contentType: 'topic' | 'scenario' | 'ai_guidance';
  amount: number;
  currency: 'USD' | 'USDC';
  paymentMethod: 'stripe' | 'crypto';
  status: 'pending' | 'completed' | 'failed';
  timestamp: Date;
}

// Farcaster Frame Types
export interface FrameRequest {
  untrustedData: {
    fid: number;
    url: string;
    messageHash: string;
    timestamp: number;
    network: number;
    buttonIndex: number;
    inputText?: string;
    castId: {
      fid: number;
      hash: string;
    };
  };
  trustedData: {
    messageBytes: string;
  };
}

export interface FrameResponse {
  image: string;
  buttons?: FrameButton[];
  input?: FrameInput;
  postUrl?: string;
  aspectRatio?: '1.91:1' | '1:1';
}

export interface FrameButton {
  label: string;
  action?: 'post' | 'post_redirect' | 'link' | 'mint';
  target?: string;
}

export interface FrameInput {
  text: string;
}

// AI and Search Types
export interface SearchQuery {
  query: string;
  type: 'keyword' | 'scenario' | 'general';
  userId?: string;
}

export interface SearchResult {
  type: 'topic' | 'scenario';
  id: string;
  title: string;
  description: string;
  relevanceScore: number;
  isPremium: boolean;
  price?: number;
}

export interface AIGuidanceRequest {
  scenario: string;
  userContext?: string;
  userId: string;
}

export interface AIGuidanceResponse {
  guidance: string;
  actionItems: string[];
  relatedRights: string[];
  confidence: number;
  sources?: string[];
}

// Payment Types
export interface PaymentIntent {
  id: string;
  amount: number;
  currency: string;
  status: string;
  clientSecret?: string;
}

export interface PurchaseRequest {
  userId: string;
  contentId: string;
  contentType: 'topic' | 'scenario' | 'ai_guidance';
  paymentMethod: 'stripe' | 'crypto';
}

// Component Props Types
export interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  isLoading?: boolean;
}

export interface CardProps {
  title: string;
  description: string;
  isPremium?: boolean;
  price?: number;
  onClick?: () => void;
  className?: string;
}

export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'icon';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
}

export interface AgentChatProps {
  variant?: 'withContext' | 'compact';
  initialMessage?: string;
  onResponse?: (response: AIGuidanceResponse) => void;
}

// Error Types
export interface APIError {
  code: string;
  message: string;
  details?: any;
}

// Utility Types
export type ContentType = 'topic' | 'scenario' | 'ai_guidance';
export type PaymentMethod = 'stripe' | 'crypto';
export type UserRole = 'free' | 'premium';
export type Priority = 'low' | 'medium' | 'high';
