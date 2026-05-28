'use client';

import { createClient } from '../../lib/supabase';
import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Loader2, RefreshCw, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';

export default async function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [gtmStrategy, setGtmStrategy] = useState<string>('');
  const [tasks, setTasks] = useState<Array<any>>([]);
  const [contentCalendar, setContentCalendar] = useState<Array<any>>([]);
  const [competitorInsights, setCompetitorInsights] = useState<string>('');
  const [kpis, setKpis] = useState<Array<any>>([]);
  const [progress, setProgress] = useState({ completed: 0, total: 0 });

  const supabase = createClient();

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);

      // Get user's business info
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) return;

      // Fetch business data
      const { data: business, error: businessError } = await supabase
        .from('businesses')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (businessError && businessError.code !== 'PGRST116') throw businessError;

      // Fetch recent tasks
      const { data: tasksData, error: tasksError } = await supabase
        .from('tasks')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(5);

      if (tasksError) throw tasksError;

      // Fetch content calendar
      const { data: calendarData, error: calendarError } = await supabase
        .from('generated_content')
        .select('*')
        .eq('user_id', user.id)
        .eq('content_type', 'social_post')
        .order('created_at', { ascending: false })
        .limit(7);

      if (calendarError) throw calendarError;

      // Set data
      setTasks(tasksData || []);
      setContentCalendar(calendarData || []);

      // Generate mock GTM strategy (in real app, this would come from AI)
      setGtmStrategy(business ?
        `Based on your business in ${business.industry} targeting ${business.target_customer}, here's your AI-powered GTM strategy:\n\n1. **Positioning**: Focus on solving ${business.target_customer}'s biggest pain point with ${business.product_service}\n2. **Channel Strategy**: Start with ${business.current_marketing_channels || 'LinkedIn and content marketing'} as primary channels\n3. **Content Plan**: Create educational content that positions you as an industry expert\n4. **Launch Timeline**: 30-day sprint to validate product-market fit\n5. **Metrics to Track**: Customer acquisition cost, lifetime value, and conversion rates`
        : 'Complete your onboarding to see your personalized GTM strategy'
      );

      // Generate mock KPIs
      setKpis([
        { label: 'Monthly Revenue', value: '$0', change: '+0%', trend: 'neutral' },
        { label: 'Customer Acquisition Cost', value: '$0', change: '+0%', trend: 'neutral' },
        { label: 'Conversion Rate', value: '0%', change: '+0%', trend: 'neutral' },
        { label: 'Monthly Website Visitors', value: '0', change: '+0%', trend: 'neutral' },
      ]);

      // Calculate progress
      const completedTasks = tasksData?.filter(task => task.completed).length || 0;
      const totalTasks = tasksData?.length || 5;
      setProgress({ completed: completedTasks, total: totalTasks });

      // Mock competitor insights
      setCompetitorInsights(business ?
        `Top 3 competitors in ${business.industry}:\n\n1. **Competitor A**: Strong in content marketing, weak in social engagement\n2. **Competitor B**: Excellent paid ads, poor customer support\n3. **Competitor C**: Great email marketing, limited SEO presence\n\n**Your Opportunity**: Focus on combining strong content with exceptional customer service to differentiate.`
        : 'Complete onboarding to see competitor analysis'
      );

    } catch (err: any) {
      setError(err.message || 'Failed to load dashboard data');
      console.error('Dashboard load error:', err);
    } finally {
      setLoading(false);
    }
  };

  const regenerateGTMStrategy = async () => {
    // In a real app, this would call an AI function to regenerate the strategy
    setGtmStrategy('Regenerating your AI-powered GTM strategy...');
    setTimeout(() => {
      setGtmStrategy(`Updated GTM strategy based on latest market trends:\n\n1. **AI-Powered Personalization**: Use AI to tailor messaging to individual customer segments\n2. **Video-First Strategy**: Prioritize short-form video content across platforms\n3. **Community Building**: Focus on creating exclusive communities for your customers\n4. **Partnership-Led Growth**: Strategic collaborations with complementary businesses\n5. **Data-Driven Optimization**: Weekly A/B testing of all marketing elements`);
    }, 1500);
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, index) => (
            <Card key={index} className="h-24 flex items-center justify-center">
              <div className="text-center">
                <div className="h-8 w-8 bg-indigo-500/20 rounded flex items-center justify-center mb-2">
                  <Loader2 className="h-4 w-4 animate-spin text-indigo-400" />
                </div>
                <h3 className="text-sm font-medium text-gray-600">Loading...</h3>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50/100 border border-red-200 text-red-500 px-4 py-3 rounded-md mb-6">
        {error}
        <Button variant="outline" size="sm" className="mt-2">
          Try again
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header with actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
        <h1 className="text-2xl font-bold text-gray-900">Your AI-Powered GTM Dashboard</h1>
        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            onClick={regenerateGTMStrategy}
            className="flex items-center space-x-2"
          >
            <RefreshCw className="h-4 w-4" />
            Regenerate Strategy
          </Button>
        </div>
      </div>

      {/* GTM Strategy Card */}
      <Card className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">AI-Generated GTM Strategy</h2>
          <Badge variant="secondary" className="text-xs px-2.5 py-0.5">
            Updated today
          </Badge>
        </div>
        <p className="text-gray-700 whitespace-pre-line">{gtmStrategy}</p>
      </Card>

      {/* KPIs Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {kpis.map((kpi, index) => (
          <Card key={index} className="h-24 flex flex-col">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">{kpi.label}</h3>
              <Badge
                variant={kpi.trend === 'positive' ? 'success' : kpi.trend === 'negative' ? 'destructive' : 'secondary'}
                className="text-xs px-2 py-0.5"
              >
                {kpi.change}
              </Badge>
            </div>
            <p className="text-2xl font-bold text-gray-900">{kpi.value}</p>
            <p className="text-xs text-gray-500">{kpi.trend === 'positive' ? '▲' : kpi.trend === 'negative' ? '▼' : '●'} since last month</p>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tasks Column */}
        <div className="lg:col-span-1">
          <Card className="h-full">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">Daily Tasks</h2>
              <div className="flex items-center space-x-2">
                <span className="text-xs text-gray-500">
                  {progress.completed}/{progress.total} completed
                </span>
              </div>
            </div>
            <div className="space-y-3">
              {tasks.length > 0 ? (
                tasks.map((task, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 h-3 w-3">
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => { /* Toggle task completion logic */ }}
                        className="h-4 w-4 text-indigo-600 rounded border-gray-300"
                      />
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium text-gray-900 line-through">
                        {task.title}
                      </p>
                      <p className="text-xs text-gray-500">
                        {new Date(task.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500">No tasks yet. Complete your onboarding to get started!</p>
                </div>
              )}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200/50">
              <Button variant="outline" size="sm" className="w-full">
                Add Task
              </Button>
            </div>
          </Card>
        </div>

        {/* Content Calendar Column */}
        <div className="lg:col-span-1">
          <Card className="h-full">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">Content Calendar</h2>
              <Badge variant="secondary" className="text-xs px-2.5 py-0.5">
                This week
              </Badge>
            </div>
            <div className="space-y-4">
              {contentCalendar.length > 0 ? (
                contentCalendar.map((content, index) => (
                  <div key={index} className="border-l-2 border-indigo-400 pl-3 py-2">
                    <p className="text-sm font-medium text-gray-900 line-clamp-2">
                      {content.content}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Scheduled for {new Date(content.created_at).toLocaleDateString()}
                    </p>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500">No content scheduled. Generate your first post!</p>
                </div>
              )}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200/50">
              <Button variant="outline" size="sm" className="w-full">
                Generate Content
              </Button>
            </div>
          </Card>
        </div>

        {/* Competitor Insights Column */}
        <div className="lg:col-span-1">
          <Card className="h-full">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">Competitor Insights</h2>
              <Badge variant="secondary" className="text-xs px-2.5 py-0.5">
                Weekly update
              </Badge>
            </div>
            <p className="text-gray-700 whitespace-pre-line">{competitorInsights}</p>
            <div className="mt-4 pt-4 border-t border-gray-200/50">
              <Button variant="outline" size="sm" className="w-full">
                Refresh Insights
              </Button>
            </div>
          </Card>
        </div>
      </div>

      {/* Progress Tracker */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Launch Progress</h2>
          <span className="text-sm font-medium text-gray-600">
            {(progress.total > 0 ? Math.round((progress.completed / progress.total) * 100) : 0)}% Complete
          </span>
        </div>
        <div className="w-full bg-gray-200/50 rounded-full h-2.5 mb-3">
          <div
            className="bg-gradient-to-r from-indigo-500 to-indigo-400 h-2.5 rounded-full transition-all duration-500"
            style={{ width: progress.total > 0 ? (progress.completed / progress.total) * 100 : 0 + '%' }}
          ></div>
        </div>
        <div className="text-xs text-gray-500">
          {progress.completed} of {progress.total} milestones completed
        </div>
      </Card>
    </div>
  );
}