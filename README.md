# Righteous - Legal Rights Guide

> Your pocket guide to legal rights, simplified.

Righteous is a Farcaster MiniApp that provides instant, simplified access to legal rights information and scenario-specific guidance for users in stressful situations. Built with Next.js, TypeScript, and AI-powered assistance.

## 🚀 Features

### Core Features
- **On-Demand Rights Reference**: Instant access to plain-language legal rights information
- **Simplified Legal Language**: Complex legal jargon translated into actionable guidance
- **Scenario-Specific Guidance**: Tailored advice for common legal situations with AI assistance
- **Farcaster Frame Integration**: Seamless interaction within the Farcaster ecosystem
- **Micro-transaction Support**: Tiered access to premium content and personalized guidance

### Technical Features
- **AI-Powered Chat**: OpenAI integration for personalized legal guidance
- **Search Functionality**: Intelligent search with relevance scoring
- **Responsive Design**: Mobile-first approach with dark mode
- **Frame Support**: Full Farcaster Frame implementation
- **Wallet Integration**: Privy for seamless Web3 authentication
- **Payment Processing**: Stripe integration for micro-transactions

## 🛠 Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Radix UI primitives
- **AI**: OpenAI GPT-4 for legal guidance
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Privy for wallet connection
- **Payments**: Stripe for fiat transactions
- **Farcaster**: Neynar API for Frame integration
- **Deployment**: Vercel-ready

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd righteous
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Fill in your API keys and configuration:
   - OpenAI API key for AI features
   - Supabase project URL and keys
   - Privy app ID for wallet authentication
   - Stripe keys for payments
   - Neynar API key for Farcaster integration

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── chat/          # AI chat endpoints
│   │   ├── frame/         # Farcaster Frame endpoints
│   │   └── search/        # Search functionality
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── features/          # Feature-specific components
│   ├── layout/            # Layout components
│   └── ui/                # Reusable UI components
├── data/                  # Sample data and constants
├── lib/                   # Utility libraries
│   ├── openai.ts          # OpenAI service
│   ├── supabase.ts        # Database client
│   └── utils.ts           # Helper functions
└── types/                 # TypeScript type definitions
```

## 🎨 Design System

The app uses a custom design system with:

- **Colors**: Dark theme with blue primary and cyan accent
- **Typography**: System fonts with semantic sizing
- **Spacing**: Consistent 8px grid system
- **Components**: Modular, accessible UI components
- **Animations**: Smooth transitions and micro-interactions

### Design Tokens
```css
/* Colors */
--primary: hsl(220 50% 50%)      /* Blue */
--accent: hsl(180 60% 50%)       /* Cyan */
--bg: hsl(230 15% 10%)           /* Dark background */
--surface: hsl(230 15% 15%)      /* Card background */
--text-primary: hsl(0 0% 95%)    /* Primary text */
--text-secondary: hsl(0 0% 75%)  /* Secondary text */

/* Spacing */
--spacing-sm: 8px
--spacing-md: 12px
--spacing-lg: 20px

/* Border Radius */
--radius-sm: 6px
--radius-md: 10px
--radius-lg: 16px
```

## 🔌 API Endpoints

### Search API
- `GET /api/search?q={query}` - Search legal rights topics
- `POST /api/search` - Advanced search with filters

### Chat API
- `POST /api/chat` - AI-powered legal guidance
- `GET /api/chat?userId={id}` - Get chat history

### Frame API
- `GET /api/frame` - Initial Farcaster Frame
- `POST /api/frame` - Handle Frame interactions
- `GET /api/frame/image` - Generate Frame images

## 🤖 AI Integration

The app uses OpenAI GPT-4 for:

1. **Legal Text Simplification**: Converting complex legal language to plain English
2. **Scenario Guidance**: Providing step-by-step advice for specific situations
3. **Search Enhancement**: Generating relevant keywords and analyzing user intent
4. **Real-time Chat**: Streaming responses for interactive guidance

### AI Service Features
- Prompt engineering for legal accuracy
- Token usage tracking
- Error handling and fallbacks
- Streaming responses for better UX

## 🔗 Farcaster Frame Integration

The app provides a full Farcaster Frame experience:

- **Interactive Buttons**: Navigate through legal categories
- **Search Input**: Direct search from Frame interface
- **Dynamic Images**: Generated images for different Frame states
- **Deep Linking**: Seamless transition to full app experience

### Frame Flow
1. Initial Frame with main options
2. Category selection (Employment, Housing, etc.)
3. Search input or scenario selection
4. Results display with action buttons
5. Deep link to full app for detailed guidance

## 💳 Payment Integration

Micro-transaction support for premium content:

- **Free Tier**: Basic rights lookup and general information
- **Premium Content**: Detailed scenario guides ($1-2 each)
- **AI Guidance**: Personalized assistance ($5 per session)
- **Stripe Integration**: Secure payment processing
- **Wallet Payments**: Future crypto payment support

## 🗄 Database Schema

### Core Entities

**Users**
- userId (UUID)
- farcasterProfileId
- walletAddress
- purchasedContentIds
- createdAt, updatedAt

**RightsTopics**
- topicId (UUID)
- title, shortDescription, detailedContent
- keywords (array)
- category, isPremium, price
- createdAt, updatedAt

**Scenarios**
- scenarioId (UUID)
- title, triggerKeywords
- aiPromptTemplate, checklists
- rightsReferenced (array)
- category, isPremium, price
- createdAt, updatedAt

**Transactions**
- transactionId (UUID)
- userId, contentId
- amount, paymentMethod
- timestamp

## 🚀 Deployment

### Vercel Deployment (Recommended)

1. **Connect your repository** to Vercel
2. **Set environment variables** in Vercel dashboard
3. **Deploy** - Vercel will automatically build and deploy

### Manual Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Start production server**
   ```bash
   npm start
   ```

### Environment Variables for Production

Ensure all required environment variables are set:
- `NEXT_PUBLIC_APP_URL` - Your production URL
- `OPENAI_API_KEY` - OpenAI API key
- `SUPABASE_*` - Supabase configuration
- `STRIPE_*` - Stripe payment keys
- `NEYNAR_API_KEY` - Farcaster integration

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## 📝 Development Guidelines

### Code Style
- Use TypeScript for type safety
- Follow ESLint and Prettier configurations
- Use semantic commit messages
- Write descriptive component and function names

### Component Guidelines
- Keep components small and focused
- Use composition over inheritance
- Implement proper error boundaries
- Follow accessibility best practices

### API Guidelines
- Use proper HTTP status codes
- Implement rate limiting for production
- Add request validation
- Include comprehensive error handling

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in this repository
- Contact the development team
- Check the documentation for common solutions

## 🔮 Roadmap

### Phase 1 (Current)
- ✅ Core search functionality
- ✅ AI-powered guidance
- ✅ Farcaster Frame integration
- ✅ Basic payment system

### Phase 2 (Next)
- [ ] Advanced user profiles
- [ ] Bookmark and save functionality
- [ ] Multi-language support
- [ ] Enhanced AI training

### Phase 3 (Future)
- [ ] Legal professional network
- [ ] Document generation
- [ ] Court filing assistance
- [ ] Mobile app

---

**Righteous** - Empowering everyone with accessible legal knowledge. 🏛️⚖️
