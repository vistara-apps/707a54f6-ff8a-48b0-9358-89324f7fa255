// Data Model Types based on specifications

export interface User {
  userId: string;
  farcasterProfileId?: string;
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
  category: string;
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
  category: string;
  isPremium: boolean;
  price?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ChecklistItem {
  id: string;
  text: string;
  isCompleted?: boolean;
  priority: 'high' | 'medium' | 'low';
}

export interface Transaction {
  transactionId: string;
  userId: string;
  contentId: string;
  contentType: 'topic' | 'scenario' | 'ai_guidance';
  amount: number;
  currency: string;
  paymentMethod: 'crypto' | 'stripe';
  status: 'pending' | 'completed' | 'failed';
  timestamp: Date;
  transactionHash?: string;
}

// UI Component Types
export interface SearchResult {
  id: string;
  title: string;
  description: string;
  type: 'topic' | 'scenario';
  isPremium: boolean;
  price?: number;
  relevanceScore: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  scenarioId?: string;
  isStreaming?: boolean;
}

export interface FrameData {
  title: string;
  description: string;
  image: string;
  buttons: FrameButton[];
  input?: {
    text: string;
    placeholder?: string;
  };
}

export interface FrameButton {
  text: string;
  action: 'post' | 'post_redirect' | 'link';
  target?: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface SearchResponse {
  results: SearchResult[];
  totalCount: number;
  hasMore: boolean;
}

export interface PaymentIntent {
  clientSecret: string;
  amount: number;
  currency: string;
  contentId: string;
}

// Farcaster Types
export interface FarcasterUser {
  fid: number;
  username: string;
  displayName: string;
  pfpUrl?: string;
  bio?: string;
  followerCount: number;
  followingCount: number;
  verifications: string[];
}

export interface FrameContext {
  user?: FarcasterUser;
  cast?: {
    hash: string;
    author: FarcasterUser;
    text: string;
  };
  buttonIndex?: number;
  inputText?: string;
}

// Privy Types
export interface PrivyUser {
  id: string;
  wallet?: {
    address: string;
    chainType: string;
  };
  farcaster?: {
    fid: number;
    username: string;
    displayName: string;
  };
}

// Error Types
export class RighteousError extends Error {
  constructor(
    message: string,
    public code: string,
    public statusCode: number = 500
  ) {
    super(message);
    this.name = 'RighteousError';
  }
}

export class PaymentError extends RighteousError {
  constructor(message: string, public paymentMethod: string) {
    super(message, 'PAYMENT_ERROR', 402);
    this.name = 'PaymentError';
  }
}

export class AuthenticationError extends RighteousError {
  constructor(message: string = 'Authentication required') {
    super(message, 'AUTH_ERROR', 401);
    this.name = 'AuthenticationError';
  }
}

export class ContentNotFoundError extends RighteousError {
  constructor(contentId: string) {
    super(`Content not found: ${contentId}`, 'CONTENT_NOT_FOUND', 404);
    this.name = 'ContentNotFoundError';
  }
}

// Utility Types
export type ContentType = 'topic' | 'scenario' | 'ai_guidance';
export type PaymentMethod = 'crypto' | 'stripe';
export type UserRole = 'user' | 'admin';
export type ContentCategory = 
  | 'employment'
  | 'housing'
  | 'consumer'
  | 'criminal'
  | 'civil'
  | 'family'
  | 'immigration'
  | 'disability'
  | 'general';

export type PriorityLevel = 'high' | 'medium' | 'low';
export type TransactionStatus = 'pending' | 'completed' | 'failed';
