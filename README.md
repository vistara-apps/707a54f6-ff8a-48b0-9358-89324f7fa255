# Righteous - Legal Rights MiniApp

Your pocket guide to legal rights, simplified. A Farcaster MiniApp that provides instant, simplified access to legal rights information and scenario-specific guidance for users in stressful situations.

## 🚀 Features

### Core Features
- **On-Demand Rights Reference**: Search and instantly retrieve plain-language explanations of legal rights
- **Simplified Legal Language**: Complex legal jargon translated into easy-to-understand, actionable language
- **Scenario-Specific Guidance**: Tailored advice and actionable checklists for common stressful situations
- **AI-Powered Assistant**: Personalized legal guidance using OpenAI GPT-4
- **Micro-transactions**: Tiered access to premium content and advanced features

### Technical Features
- **Farcaster Frame Integration**: Native frame interactions within the Farcaster ecosystem
- **Wallet Integration**: Seamless authentication and payments via Privy
- **Real-time Database**: Powered by Supabase with Row Level Security
- **Responsive Design**: Optimized for mobile and frame interactions
- **Edge Runtime**: Fast frame image generation

## 🛠 Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Edge Runtime
- **Database**: Supabase (PostgreSQL)
- **AI**: OpenAI GPT-4
- **Authentication**: Privy
- **Payments**: Stripe integration
- **Frame**: Farcaster Frame API
- **Styling**: Custom design system with Tailwind

## 📋 Prerequisites

- Node.js 18+ and npm/yarn
- Supabase account and project
- OpenAI API key
- Privy account (for wallet integration)
- Stripe account (for payments)

## 🚀 Getting Started

### 1. Clone and Install

```bash
git clone <repository-url>
cd righteous-legal-miniapp
npm install
```

### 2. Environment Setup

Create a `.env.local` file:

```env
# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# OpenAI
OPENAI_API_KEY=your_openai_api_key

# Privy (Wallet Integration)
NEXT_PUBLIC_PRIVY_APP_ID=your_privy_app_id
PRIVY_APP_SECRET=your_privy_app_secret

# Stripe (Payments)
STRIPE_SECRET_KEY=your_stripe_secret_key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret

# Farcaster (Optional - for enhanced features)
NEYNAR_API_KEY=your_neynar_api_key
```

### 3. Database Setup

Run the database schema and seed data:

```bash
# Connect to your Supabase project and run:
psql -h your-supabase-host -U postgres -d postgres -f database/schema.sql
psql -h your-supabase-host -U postgres -d postgres -f database/seed.sql
```

### 4. Development

```bash
npm run dev
```

Visit `http://localhost:3000` to see the app.

## 📁 Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── ai/           # AI guidance endpoints
│   │   ├── frame/        # Farcaster frame endpoints
│   │   └── payment/      # Payment processing
│   ├── frame/            # Frame-specific pages
│   └── globals.css       # Global styles
├── components/            # React components
│   ├── ui/               # Base UI components
│   └── righteous/        # App-specific components
├── lib/                  # Utility libraries
│   ├── openai.ts        # OpenAI service
│   ├── supabase.ts      # Database service
│   └── utils.ts         # Helper functions
├── types/               # TypeScript type definitions
└── styles/              # Additional styles

database/
├── schema.sql           # Database schema
└── seed.sql            # Sample data
```

## 🎨 Design System

The app uses a custom design system based on the PRD specifications:

### Colors
- **Background**: `hsl(230 15% 10%)`
- **Surface**: `hsl(230 15% 15%)`
- **Primary**: `hsl(220 50% 50%)`
- **Accent**: `hsl(180 60% 50%)`
- **Text Primary**: `hsl(0 0% 95%)`
- **Text Secondary**: `hsl(0 0% 75%)`

### Components
- **AppShell**: Main layout with header and footer
- **SearchBar**: Search interface with suggestions
- **RighteousCard**: Content cards with premium indicators
- **AgentChat**: AI-powered chat interface
- **Button**: Primary, secondary, and icon variants

## 🔧 API Endpoints

### AI Guidance
- `POST /api/ai/guidance` - Generate scenario-specific legal guidance

### Farcaster Frame
- `GET/POST /api/frame` - Main frame interactions
- `GET /api/frame/image` - Dynamic frame image generation

### Search
- `GET /api/search` - Search rights topics and scenarios

### Payments
- `POST /api/payment/create` - Create payment intent
- `POST /api/payment/webhook` - Stripe webhook handler

## 🗄 Database Schema

### Tables
- **users**: User accounts linked to Farcaster profiles
- **rights_topics**: Legal rights topics with simplified explanations
- **scenarios**: Common legal scenarios with AI guidance templates
- **transactions**: Payment transactions for premium content

### Key Features
- Row Level Security (RLS) for data protection
- Full-text search indexes for content discovery
- Automatic timestamp updates
- Premium content access control

## 🚀 Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Manual Deployment

```bash
npm run build
npm start
```

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## 📝 Usage Examples

### Basic Search
```typescript
import { SearchBar } from '@/components/righteous/SearchBar';

<SearchBar 
  onSearch={(query) => handleSearch(query)}
  placeholder="Search legal rights..."
/>
```

### AI Chat Integration
```typescript
import { AgentChat } from '@/components/righteous/AgentChat';

<AgentChat
  variant="withContext"
  initialMessage="How can I help with your legal situation?"
  onResponse={(response) => console.log(response)}
/>
```

### Premium Content
```typescript
import { RighteousCard } from '@/components/righteous/RighteousCard';

<RighteousCard
  title="Workplace Discrimination"
  description="Comprehensive employment rights guide"
  isPremium={true}
  price={2.99}
  onClick={() => handlePurchase()}
/>
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support, email support@righteous.app or join our Discord community.

## 🙏 Acknowledgments

- OpenAI for AI-powered legal guidance
- Supabase for database infrastructure
- Farcaster for the decentralized social protocol
- Privy for wallet integration
- The legal aid community for inspiration

---

Built with ❤️ for the Farcaster ecosystem
