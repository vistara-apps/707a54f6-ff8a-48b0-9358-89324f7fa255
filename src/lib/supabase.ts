import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

// Client-side Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Server-side Supabase client with service role key
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

// Database schema types
export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          user_id: string;
          farcaster_profile_id: string | null;
          wallet_address: string | null;
          purchased_content_ids: string[];
          created_at: string;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          farcaster_profile_id?: string | null;
          wallet_address?: string | null;
          purchased_content_ids?: string[];
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          user_id?: string;
          farcaster_profile_id?: string | null;
          wallet_address?: string | null;
          purchased_content_ids?: string[];
          created_at?: string;
          updated_at?: string;
        };
      };
      rights_topics: {
        Row: {
          topic_id: string;
          title: string;
          short_description: string;
          detailed_content: string;
          keywords: string[];
          category: string;
          is_premium: boolean;
          price: number | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          topic_id: string;
          title: string;
          short_description: string;
          detailed_content: string;
          keywords: string[];
          category: string;
          is_premium?: boolean;
          price?: number | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          topic_id?: string;
          title?: string;
          short_description?: string;
          detailed_content?: string;
          keywords?: string[];
          category?: string;
          is_premium?: boolean;
          price?: number | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      scenarios: {
        Row: {
          scenario_id: string;
          title: string;
          trigger_keywords: string[];
          ai_prompt_template: string;
          checklists: any[];
          rights_referenced: string[];
          category: string;
          is_premium: boolean;
          price: number | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          scenario_id: string;
          title: string;
          trigger_keywords: string[];
          ai_prompt_template: string;
          checklists: any[];
          rights_referenced: string[];
          category: string;
          is_premium?: boolean;
          price?: number | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          scenario_id?: string;
          title?: string;
          trigger_keywords?: string[];
          ai_prompt_template?: string;
          checklists?: any[];
          rights_referenced?: string[];
          category?: string;
          is_premium?: boolean;
          price?: number | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      transactions: {
        Row: {
          transaction_id: string;
          user_id: string;
          content_id: string;
          content_type: string;
          amount: number;
          currency: string;
          payment_method: string;
          status: string;
          timestamp: string;
          transaction_hash: string | null;
        };
        Insert: {
          transaction_id: string;
          user_id: string;
          content_id: string;
          content_type: string;
          amount: number;
          currency: string;
          payment_method: string;
          status: string;
          timestamp?: string;
          transaction_hash?: string | null;
        };
        Update: {
          transaction_id?: string;
          user_id?: string;
          content_id?: string;
          content_type?: string;
          amount?: number;
          currency?: string;
          payment_method?: string;
          status?: string;
          timestamp?: string;
          transaction_hash?: string | null;
        };
      };
    };
  };
}

// Helper functions for database operations
export const dbHelpers = {
  // User operations
  async createUser(userData: Database['public']['Tables']['users']['Insert']) {
    const { data, error } = await supabaseAdmin
      .from('users')
      .insert(userData)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async getUserById(userId: string) {
    const { data, error } = await supabaseAdmin
      .from('users')
      .select('*')
      .eq('user_id', userId)
      .single();
    
    if (error && error.code !== 'PGRST116') throw error;
    return data;
  },

  async updateUserPurchases(userId: string, contentId: string) {
    const user = await this.getUserById(userId);
    if (!user) throw new Error('User not found');

    const updatedContentIds = [...user.purchased_content_ids, contentId];
    
    const { data, error } = await supabaseAdmin
      .from('users')
      .update({ 
        purchased_content_ids: updatedContentIds,
        updated_at: new Date().toISOString()
      })
      .eq('user_id', userId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Rights topics operations
  async getRightsTopic(topicId: string) {
    const { data, error } = await supabase
      .from('rights_topics')
      .select('*')
      .eq('topic_id', topicId)
      .single();
    
    if (error) throw error;
    return data;
  },

  async searchRightsTopics(query: string, limit: number = 10) {
    const { data, error } = await supabase
      .from('rights_topics')
      .select('*')
      .or(`title.ilike.%${query}%,short_description.ilike.%${query}%,keywords.cs.{${query}}`)
      .limit(limit);
    
    if (error) throw error;
    return data;
  },

  // Scenario operations
  async getScenario(scenarioId: string) {
    const { data, error } = await supabase
      .from('scenarios')
      .select('*')
      .eq('scenario_id', scenarioId)
      .single();
    
    if (error) throw error;
    return data;
  },

  async searchScenarios(query: string, limit: number = 10) {
    const { data, error } = await supabase
      .from('scenarios')
      .select('*')
      .or(`title.ilike.%${query}%,trigger_keywords.cs.{${query}}`)
      .limit(limit);
    
    if (error) throw error;
    return data;
  },

  // Transaction operations
  async createTransaction(transactionData: Database['public']['Tables']['transactions']['Insert']) {
    const { data, error } = await supabaseAdmin
      .from('transactions')
      .insert(transactionData)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async updateTransactionStatus(transactionId: string, status: string, transactionHash?: string) {
    const updateData: Database['public']['Tables']['transactions']['Update'] = {
      status,
      ...(transactionHash && { transaction_hash: transactionHash })
    };

    const { data, error } = await supabaseAdmin
      .from('transactions')
      .update(updateData)
      .eq('transaction_id', transactionId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async getUserTransactions(userId: string) {
    const { data, error } = await supabaseAdmin
      .from('transactions')
      .select('*')
      .eq('user_id', userId)
      .order('timestamp', { ascending: false });
    
    if (error) throw error;
    return data;
  }
};
