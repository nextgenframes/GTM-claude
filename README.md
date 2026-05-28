# LaunchPilot AI

A modern SaaS web app that helps small businesses launch and grow using AI-powered go-to-market workflows.

## Features

- **Authentication**: Email/password login with Supabase Auth
- **Onboarding**: Multi-step wizard to collect business information
- **Dashboard**: AI-powered GTM strategy, daily tasks, content calendar, competitor insights, and KPIs
- **AI Features**: 
  - Customer persona generation
  - Competitor analysis
  - Launch plan creation
  - Social media post generation
  - Email campaign creation
  - Ad copy generation
  - SEO keyword suggestions
  - Landing page copy generation
- **Campaign Management**: Create and track marketing campaigns
- **Content Generator**: Create marketing content with AI assistance
- **Analytics**: Track key metrics and performance
- **Settings**: User profile and account management

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS with shadcn/ui components
- **Authentication**: Supabase Auth
- **Database**: Supabase PostgreSQL
- **AI**: OpenAI API (GPT-4 Turbo)
- **Deployment**: Vercel ready

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Supabase account
- OpenAI API key

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd launchpilot-ai
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env.local` file in the root directory with:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
   OPENAI_API_KEY=your_openai_api_key_here
   ```

4. Set up Supabase:
   - Create a new Supabase project
   - Run the migration script in `supabase/migrations/20260526000001_initial_schema.sql`
   - Enable email/password authentication in Supabase Auth settings

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── auth/           # Authentication pages (login/signup)
│   ├── dashboard/      # Main dashboard with layout protection
│   ├── onboarding/     # Multi-step onboarding wizard
│   ├── campaigns/      # Campaign management
│   ├── content/        # AI content generation
│   ├── analytics/      # Analytics and reporting
│   ├── settings/       # User settings and profile
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Landing page
├── components/         # Reusable UI components
├── lib/                # Utility functions and services
│   ├── ai/             # OpenAI integration services
│   ├── supabase.ts     # Supabase client setup
│   └── utils.ts        # Utility functions
├── supabase/           # Supabase migrations
└── public/             # Static assets
```

## Database Schema

The application uses the following tables:
- `profiles`: User profile information
- `businesses`: Business information collected during onboarding
- `campaigns`: Marketing campaigns
- `generated_content`: AI-generated marketing content
- `tasks`: User tasks and to-dos
- `analytics`: Performance metrics and analytics

## Environment Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key |
| `OPENAI_API_KEY` | OpenAI API key for AI features |

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run dev:turbo` - Start dev server with TurboPack (experimental)

## Deployment

The application is ready for deployment on Vercel:
1. Push the code to a GitHub repository
2. Import the project in Vercel
3. Add the environment variables in Vercel project settings
4. Vercel will automatically build and deploy the application

## License

This project is proprietary and confidential.

## Acknowledgments

- Built with Next.js 15, TailwindCSS, and shadcn/ui
- Powered by Supabase for authentication and database
- AI capabilities provided by OpenAI's GPT-4 Turbo# GTM-claude
