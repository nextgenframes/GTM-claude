import Link from 'next/link';
import { Menu, Logo, LayoutDashboard, TrendingUp, Calendar, Briefcase, Settings, MessageCircle, Users } from 'lucide-react';

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 border-r border-gray-800/50 bg-gray-900/50 backdrop-blur-md z-50">
      <div className="flex h-full flex-col p-6 space-y-4">
        <div className="flex items-center space-x-3">
          <Logo className="h-8 w-8 text-indigo-400" />
          <h1 className="text-xl font-bold text-white">LaunchPilot AI</h1>
        </div>

        <nav className="mt-6 space-y-2 flex-1">
          <Link href="/" className="flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-gray-800/50 hover:text-white">
            <LayoutDashboard className="h-4 w-4 mr-3" />
            <span>Dashboard</span>
          </Link>

          <Link href="/campaigns" className="flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-gray-800/50 hover:text-white">
            <Briefcase className="h-4 w-4 mr-3" />
            <span>Campaigns</span>
          </Link>

          <Link href="/content" className="flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-gray-800/50 hover:text-white">
            <MessageCircle className="h-4 w-4 mr-3" />
            <span>Content Generator</span>
          </Link>

          <Link href="/analytics" className="flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-gray-800/50 hover:text-white">
            <TrendingUp className="h-4 w-4 mr-3" />
            <span>Analytics</span>
          </Link>

          <Link href="/settings" className="flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-gray-800/50 hover:text-white">
            <Settings className="h-4 w-4 mr-3" />
            <span>Settings</span>
          </Link>
        </nav>

        <div className="mt-auto border-t border-gray-800/50 pt-4">
          <Link href="/onboarding" className="flex items-center px-3 py-2 rounded-md text-sm font-medium text-indigo-300 hover:text-indigo-200">
            <Users className="h-4 w-4 mr-3" />
            <span>Onboarding</span>
          </Link>
        </div>
      </div>
    </aside>
  );
}