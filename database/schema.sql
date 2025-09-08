-- Righteous Legal Rights MiniApp Database Schema
-- Based on PRD Data Model specifications

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE users (
    user_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    farcaster_profile_id VARCHAR(255) UNIQUE NOT NULL,
    wallet_address VARCHAR(255),
    purchased_content_ids TEXT[] DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Rights Topics table
CREATE TABLE rights_topics (
    topic_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    short_description TEXT NOT NULL,
    detailed_content TEXT NOT NULL,
    keywords TEXT[] DEFAULT '{}',
    is_premium BOOLEAN DEFAULT FALSE,
    price DECIMAL(10,2),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Scenarios table
CREATE TABLE scenarios (
    scenario_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    trigger_keywords TEXT[] DEFAULT '{}',
    ai_prompt_template TEXT NOT NULL,
    checklists JSONB DEFAULT '[]',
    rights_referenced TEXT[] DEFAULT '{}',
    is_premium BOOLEAN DEFAULT FALSE,
    price DECIMAL(10,2),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Transactions table
CREATE TABLE transactions (
    transaction_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    content_id UUID NOT NULL,
    content_type VARCHAR(50) NOT NULL CHECK (content_type IN ('topic', 'scenario', 'ai_guidance')),
    amount DECIMAL(10,2) NOT NULL,
    currency VARCHAR(10) DEFAULT 'USD',
    payment_method VARCHAR(50) NOT NULL CHECK (payment_method IN ('stripe', 'crypto')),
    status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed')),
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for better performance
CREATE INDEX idx_users_farcaster_profile ON users(farcaster_profile_id);
CREATE INDEX idx_users_wallet_address ON users(wallet_address);
CREATE INDEX idx_rights_topics_keywords ON rights_topics USING GIN(keywords);
CREATE INDEX idx_rights_topics_premium ON rights_topics(is_premium);
CREATE INDEX idx_scenarios_keywords ON scenarios USING GIN(trigger_keywords);
CREATE INDEX idx_scenarios_premium ON scenarios(is_premium);
CREATE INDEX idx_transactions_user_id ON transactions(user_id);
CREATE INDEX idx_transactions_status ON transactions(status);
CREATE INDEX idx_transactions_content ON transactions(content_id, content_type);

-- Full-text search indexes
CREATE INDEX idx_rights_topics_search ON rights_topics USING GIN(to_tsvector('english', title || ' ' || short_description));
CREATE INDEX idx_scenarios_search ON scenarios USING GIN(to_tsvector('english', title));

-- Update timestamp triggers
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_rights_topics_updated_at BEFORE UPDATE ON rights_topics
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_scenarios_updated_at BEFORE UPDATE ON scenarios
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security (RLS) policies
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE rights_topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE scenarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

-- Users can only access their own data
CREATE POLICY "Users can view own data" ON users
    FOR SELECT USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users can update own data" ON users
    FOR UPDATE USING (auth.uid()::text = user_id::text);

-- Everyone can read free content
CREATE POLICY "Anyone can view free rights topics" ON rights_topics
    FOR SELECT USING (is_premium = FALSE);

CREATE POLICY "Anyone can view free scenarios" ON scenarios
    FOR SELECT USING (is_premium = FALSE);

-- Premium content requires purchase verification (handled in application logic)
CREATE POLICY "Premium content access" ON rights_topics
    FOR SELECT USING (
        is_premium = FALSE OR 
        EXISTS (
            SELECT 1 FROM users 
            WHERE user_id = auth.uid()::uuid 
            AND rights_topics.topic_id::text = ANY(purchased_content_ids)
        )
    );

CREATE POLICY "Premium scenario access" ON scenarios
    FOR SELECT USING (
        is_premium = FALSE OR 
        EXISTS (
            SELECT 1 FROM users 
            WHERE user_id = auth.uid()::uuid 
            AND scenarios.scenario_id::text = ANY(purchased_content_ids)
        )
    );

-- Users can only view their own transactions
CREATE POLICY "Users can view own transactions" ON transactions
    FOR SELECT USING (user_id = auth.uid()::uuid);

-- Comments for documentation
COMMENT ON TABLE users IS 'User accounts linked to Farcaster profiles';
COMMENT ON TABLE rights_topics IS 'Legal rights topics with simplified explanations';
COMMENT ON TABLE scenarios IS 'Common legal scenarios with AI-powered guidance templates';
COMMENT ON TABLE transactions IS 'Payment transactions for premium content';

COMMENT ON COLUMN users.farcaster_profile_id IS 'Unique Farcaster profile identifier';
COMMENT ON COLUMN users.purchased_content_ids IS 'Array of content IDs user has purchased';
COMMENT ON COLUMN rights_topics.keywords IS 'Search keywords for content discovery';
COMMENT ON COLUMN scenarios.trigger_keywords IS 'Keywords that trigger this scenario';
COMMENT ON COLUMN scenarios.ai_prompt_template IS 'Template for AI guidance generation';
COMMENT ON COLUMN scenarios.checklists IS 'JSON array of checklist items for the scenario';
COMMENT ON COLUMN transactions.content_type IS 'Type of content purchased: topic, scenario, or ai_guidance';
