import { createClient } from '@supabase/supabase-js';
import { User, RightsTopic, Scenario, Transaction } from '@/types';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database schema types for Supabase
export interface Database {
  public: {
    Tables: {
      users: {
        Row: User;
        Insert: Omit<User, 'createdAt' | 'updatedAt'>;
        Update: Partial<Omit<User, 'userId' | 'createdAt' | 'updatedAt'>>;
      };
      rights_topics: {
        Row: RightsTopic;
        Insert: Omit<RightsTopic, 'createdAt' | 'updatedAt'>;
        Update: Partial<Omit<RightsTopic, 'topicId' | 'createdAt' | 'updatedAt'>>;
      };
      scenarios: {
        Row: Scenario;
        Insert: Omit<Scenario, 'createdAt' | 'updatedAt'>;
        Update: Partial<Omit<Scenario, 'scenarioId' | 'createdAt' | 'updatedAt'>>;
      };
      transactions: {
        Row: Transaction;
        Insert: Omit<Transaction, 'timestamp'>;
        Update: Partial<Omit<Transaction, 'transactionId' | 'timestamp'>>;
      };
    };
  };
}

// User operations
export const userService = {
  async createUser(userData: Database['public']['Tables']['users']['Insert']) {
    const { data, error } = await supabase
      .from('users')
      .insert(userData)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async getUserById(userId: string) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('userId', userId)
      .single();
    
    if (error) throw error;
    return data;
  },

  async getUserByFarcasterProfile(farcasterProfileId: string) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('farcasterProfileId', farcasterProfileId)
      .single();
    
    if (error && error.code !== 'PGRST116') throw error;
    return data;
  },

  async updateUser(userId: string, updates: Database['public']['Tables']['users']['Update']) {
    const { data, error } = await supabase
      .from('users')
      .update(updates)
      .eq('userId', userId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async addPurchasedContent(userId: string, contentId: string) {
    const user = await this.getUserById(userId);
    const updatedContentIds = [...user.purchasedContentIds, contentId];
    
    return this.updateUser(userId, { purchasedContentIds: updatedContentIds });
  }
};

// Rights topics operations
export const rightsTopicService = {
  async getAllTopics() {
    const { data, error } = await supabase
      .from('rights_topics')
      .select('*')
      .order('title');
    
    if (error) throw error;
    return data;
  },

  async getTopicById(topicId: string) {
    const { data, error } = await supabase
      .from('rights_topics')
      .select('*')
      .eq('topicId', topicId)
      .single();
    
    if (error) throw error;
    return data;
  },

  async searchTopics(query: string) {
    const { data, error } = await supabase
      .from('rights_topics')
      .select('*')
      .or(`title.ilike.%${query}%,shortDescription.ilike.%${query}%,keywords.cs.{${query}}`)
      .order('title');
    
    if (error) throw error;
    return data;
  },

  async getFreeTopics() {
    const { data, error } = await supabase
      .from('rights_topics')
      .select('*')
      .eq('isPremium', false)
      .order('title');
    
    if (error) throw error;
    return data;
  },

  async getPremiumTopics() {
    const { data, error } = await supabase
      .from('rights_topics')
      .select('*')
      .eq('isPremium', true)
      .order('title');
    
    if (error) throw error;
    return data;
  }
};

// Scenarios operations
export const scenarioService = {
  async getAllScenarios() {
    const { data, error } = await supabase
      .from('scenarios')
      .select('*')
      .order('title');
    
    if (error) throw error;
    return data;
  },

  async getScenarioById(scenarioId: string) {
    const { data, error } = await supabase
      .from('scenarios')
      .select('*')
      .eq('scenarioId', scenarioId)
      .single();
    
    if (error) throw error;
    return data;
  },

  async searchScenarios(query: string) {
    const { data, error } = await supabase
      .from('scenarios')
      .select('*')
      .or(`title.ilike.%${query}%,triggerKeywords.cs.{${query}}`)
      .order('title');
    
    if (error) throw error;
    return data;
  },

  async getFreeScenarios() {
    const { data, error } = await supabase
      .from('scenarios')
      .select('*')
      .eq('isPremium', false)
      .order('title');
    
    if (error) throw error;
    return data;
  },

  async getPremiumScenarios() {
    const { data, error } = await supabase
      .from('scenarios')
      .select('*')
      .eq('isPremium', true)
      .order('title');
    
    if (error) throw error;
    return data;
  }
};

// Transaction operations
export const transactionService = {
  async createTransaction(transactionData: Database['public']['Tables']['transactions']['Insert']) {
    const { data, error } = await supabase
      .from('transactions')
      .insert(transactionData)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async getTransactionById(transactionId: string) {
    const { data, error } = await supabase
      .from('transactions')
      .select('*')
      .eq('transactionId', transactionId)
      .single();
    
    if (error) throw error;
    return data;
  },

  async getUserTransactions(userId: string) {
    const { data, error } = await supabase
      .from('transactions')
      .select('*')
      .eq('userId', userId)
      .order('timestamp', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  async updateTransactionStatus(transactionId: string, status: Transaction['status']) {
    const { data, error } = await supabase
      .from('transactions')
      .update({ status })
      .eq('transactionId', transactionId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }
};

// Helper function to check if user has access to premium content
export async function hasAccessToContent(userId: string, contentId: string): Promise<boolean> {
  try {
    const user = await userService.getUserById(userId);
    return user.purchasedContentIds.includes(contentId);
  } catch (error) {
    console.error('Error checking content access:', error);
    return false;
  }
}
