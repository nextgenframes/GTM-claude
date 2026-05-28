import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800">
      {/* Hero Section */}
      <section className="relative py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="mb-6 text-4xl font-bold text-white">
              Launch Your Business with AI-Powered Go-To-Market Strategies
            </h1>
            <p className="mb-8 text-xl text-gray-300 max-w-2xl mx-auto">
              LaunchPilot AI helps small businesses create, launch, and scale using intelligent workflows that generate customer personas, competitor analysis, launch plans, and marketing content in minutes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                href="/auth/signup"
                className="px-8 py-3 text-lg"
              >
                Get Started Free
              </Button>
              <Button
                variant="outline"
                asChild
                href="/dashboard"
                className="px-8 py-3 text-lg border-gray-600/50 hover:border-gray-400"
              >
                See Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold text-white">
            AI-Powered Features
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* Customer Personas */}
            <div className="flex flex-col items-center text-center p-6 bg-gray-800/50 rounded-lg hover:bg-gray-800 transition-colors">
              <div className="mb-4">
                <span className="text-indigo-400 text-3xl">👤</span>
              </div>
              <h3 className="mb-3 text-xl font-semibold text-white">Customer Personas</h3>
              <p className="text-gray-400">
                Generate detailed customer personas based on your business information to understand your ideal customers' needs, behaviors, and motivations.
              </p>
            </div>

            {/* Competitor Analysis */}
            <div className="flex flex-col items-center text-center p-6 bg-gray-800/50 rounded-lg hover:bg-gray-800 transition-colors">
              <div className="mb-4">
                <span className="text-indigo-400 text-3xl">🔍</span>
              </div>
              <h3 className="mb-3 text-xl font-semibold text-white">Competitor Analysis</h3>
              <p className="text-gray-400">
                Get insights into your competitors' strengths, weaknesses, and market positioning to identify opportunities for differentiation.
              </p>
            </div>

            {/* Launch Plans */}
            <div className="flex flex-col items-center text-center p-6 bg-gray-800/50 rounded-lg hover:bg-gray-800 transition-colors">
              <div className="mb-4">
                <span className="text-indigo-400 text-3xl">🚀</span>
              </div>
              <h3 className="mb-3 text-xl font-semibold text-white">Launch Plans</h3>
              <p className="text-gray-400">
                Receive step-by-step 30-day launch plans tailored to your business, budget, and goals for maximum impact.
              </p>
            </div>

            {/* Content Generation */}
            <div className="flex flex-col items-center text-center p-6 bg-gray-800/50 rounded-lg hover:bg-gray-800 transition-colors">
              <div className="mb-4">
                <span className="text-indigo-400 text-3xl">✍️</span>
              </div>
              <h3 className="mb-3 text-xl font-semibold text-white">Content Generation</h3>
              <p className="text-gray-400">
                Create social media posts, email campaigns, ad copy, SEO keywords, and landing page copy with AI-powered writing assistance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold text-gray-900">
            How It Works
          </h2>
          <div className="grid gap-8 sm:grid-cols-1 lg:grid-cols-3">
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center space-y-6">
              <div className="flex h-12 w-12 items-center justify-center bg-indigo-600 text-white rounded-full text-lg font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Sign Up & Onboard</h3>
              <p className="text-gray-600 max-w-md">
                Create your account and complete our onboarding wizard to tell us about your business, industry, and goals.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center space-y-6">
              <div className="flex h-12 w-12 items-center justify-center bg-indigo-600 text-white rounded-full text-lg font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Get AI Insights</h3>
              <p className="text-gray-600 max-w-md">
                Our AI analyzes your business and generates customer personas, competitor analysis, and a customized launch plan.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center space-y-6">
              <div className="flex h-12 w-12 items-center justify-center bg-indigo-600 text-white rounded-full text-lg font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Launch & Grow</h3>
              <p className="text-gray-600 max-w-md">
                Use AI-generated content and marketing strategies to launch your business and track your progress with built-in analytics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold text-gray-900">
            What Our Users Say
          </h2>
          <div className="grid gap-8 sm:grid-cols-1 lg:grid-cols-3">
            {/* Testimonial 1 */}
            <div className="p-6 bg-white rounded-lg shadow-md">
              <p className="mb-4 text-gray-700 italic">
                "LaunchPilot AI saved us weeks of market research. The customer personas were spot-on and helped us refine our messaging."
              </p>
              <div className="flex items-center space-x-3">
                <div className="flex h-10 w-10 items-center justify-center bg-indigo-600 text-white rounded-full">
                  JS
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Jessica S.</h4>
                  <p className="text-sm text-gray-500">Founder, TechStart Inc.</p>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="p-6 bg-white rounded-lg shadow-md">
              <p className="mb-4 text-gray-700 italic">
                "The competitor analysis revealed gaps in the market we hadn't noticed. We launched our campaign 2 weeks early thanks to the AI-generated plan."
              </p>
              <div className="flex items-center space-x-3">
                <div className="flex h-10 w-10 items-center justify-center bg-indigo-600 text-white rounded-full">
                  MK
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Michael K.</h4>
                  <p className="text-sm text-gray-500">Marketing Director, GrowthCo</p>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="p-6 bg-white rounded-lg shadow-md">
              <p className="mb-4 text-gray-700 italic">
                "The content generator creates amazing social media posts that actually engage our audience. Our engagement rate doubled in the first month."
              </p>
              <div className="flex items-center space-x-3">
                <div className="flex h-10 w-10 items-center justify-center bg-indigo-600 text-white rounded-full">
                  AC
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Alex C.</h4>
                  <p className="text-sm text-gray-500">Owner, Boutique Marketing Agency</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-indigo-600 to-indigo-400">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="mb-6 text-3xl font-bold text-white">
              Ready to Launch Your Business?
            </h2>
            <p className="mb-8 text-gray-200 max-w-md mx-auto">
              Join thousands of small businesses using LaunchPilot AI to accelerate their go-to-market strategy and grow faster.
            </p>
            <Button
              asChild
              href="/auth/signup"
              className="px-8 py-3 text-lg"
            >
              Start Free Trial
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:justify-between items-center">
            <div className="mb-4 sm:mb-0">
              <h3 className="text-xl font-bold text-white">LaunchPilot AI</h3>
              <p className="text-gray-400 mt-2">
                AI-powered go-to-market workflows for small businesses
              </p>
            </div>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Features
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Pricing
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                About
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Contact
              </a>
            </div>
          </div>
          <div className="mt-8 text-center text-gray-500 text-sm">
            &copy; {(new Date()).getFullYear()} LaunchPilot AI. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}