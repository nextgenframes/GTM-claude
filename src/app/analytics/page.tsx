import { createClient } from '../../lib/supabase';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, BarChart3, Activity, PieChart, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';

export default async function AnalyticsPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [metrics, setMetrics] = useState<Array<any>>([]);
  const [dateRange, setDateRange] = useState('30'); // 7, 30, 90 days

  const supabase = createClient();

  useEffect(() => {
    loadAnalytics();
  }, [dateRange]);

  const loadAnalytics = async () => {
    try {
      setLoading(true);

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) return;

      // Calculate date range
      const endDate = new Date();
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - parseInt(dateRange));

      // Fetch analytics data
      const { data, error: analyticsError } = await supabase
        .from('analytics')
        .select('*')
        .eq('user_id', user.id)
        .gte('metric_date', startDate.toISOString().split('T')[0])
        .lte('metric_date', endDate.toISOString().split('T')[0])
        .order('metric_date', { ascending: true });

      if (analyticsError) throw analyticsError;

      // Process data for charts
      const processedMetrics = processMetricsForCharts(data || []);
      setMetrics(processedMetrics);
    } catch (err: any) {
      setError(err.message || 'Failed to load analytics');
      console.error('Analytics load error:', err);
    } finally {
      setLoading(false);
    }
  };

  const processMetricsForCharts = (rawData: any[]) => {
    // Group by metric name and prepare for charting
    const grouped: Record<string, any[]> = {};

    rawData.forEach(item => {
      if (!grouped[item.metric_name]) {
        grouped[item.metric_name] = [];
      }
      grouped[item.metric_name].push({
        date: item.metric_date,
        value: item.metric_value,
      });
    });

    // Convert to array format for easy consumption
    return Object.keys(grouped).map(metricName => ({
      name: metricName,
      data: grouped[metricName].sort((a, b) =>
        new Date(a.date).getTime() - new Date(b.date).getTime()
      ).map(point => ({
        x: point.date,
        y: point.value
      })));
    }));
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, index) => (
            <Card key={index} className="h-24 flex items-center justify-center">
              <div className="text-center">
                <div className="h-8 w-8 bg-indigo-500/20 rounded flex items-center justify-center mb-2">
                  <Activity className="h-4 w-4 animate-spin text-indigo-400" />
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
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
        <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            onClick={() => {
              // In a real app, this would refresh data
              setLoading(true);
              setTimeout(() => setLoading(false), 1000);
            }}
            className="flex items-center space-x-2"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh Data
          </Button>

          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-gray-600">Time range:</span>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="border border-gray-300 rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="7">7 Days</option>
              <option value="30">30 Days</option>
              <option value="90">90 Days</option>
            </select>
          </div>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card className="h-24 flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-600">Website Visitors</h3>
            <Badge variant="secondary" className="text-xs px-2 py-0.5">
              +12% vs last period
            </Badge>
          </div>
          <p className="text-2xl font-bold text-gray-900">1,243</p>
          <p className="text-xs text-gray-500">This month</p>
        </Card>

        <Card className="h-24 flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-600">Conversion Rate</h3>
            <Badge variant="success" className="text-xs px-2 py-0.5">
              +0.8% vs last period
            </Badge>
          </div>
          <p className="text-2xl font-bold text-gray-900">3.4%</p>
          <p className="text-xs text-gray-500">This month</p>
        </Card>

        <Card className="h-24 flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-600">Customer Acquisition Cost</h3>
            <Badge variant="destructive" className="text-xs px-2 py-0.5">
              -5% vs last period
            </Badge>
          </div>
          <p className="text-2xl font-bold text-gray-900">$42.50</p>
          <p className="text-xs text-gray-500">This month</p>
        </Card>

        <Card className="h-24 flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-600">Monthly Revenue</h3>
            <Badge variant="success" className="text-xs px-2 py-0.5">
              +18% vs last period
            </Badge>
          </div>
          <p className="text-2xl font-bold text-gray-900">$8,450</p>
          <p className="text-xs text-gray-500">This month</p>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="h-64">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Traffic Trends</h2>
          </div>
          <div className="h-full">
            {/* In a real app, we would render a chart here */}
            <div className="flex h-full items-center justify-center">
              <p className="text-gray-500">Traffic chart would appear here</p>
            </div>
          </div>
        </Card>

        <Card className="h-64">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Conversion Funnel</h2>
          </div>
          <div className="h-full">
            {/* In a real app, we would render a chart here */}
            <div className="flex h-full items-center justify-center">
              <p className="text-gray-500">Conversion funnel chart would appear here</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Recent Activity</h2>
        </div>
        <div className="space-y-4">
          {/* Mock recent activity */}
          <div className="border-l-2 border-indigo-400 pl-3 py-2">
            <p className="text-sm font-medium text-gray-900">Generated 3 LinkedIn posts for campaign "Product Launch"</p>
            <p className="text-xs text-gray-500">2 hours ago</p>
          </div>
          <div className="border-l-2 border-indigo-400 pl-3 py-2">
            <p className="text-sm font-medium text-gray-900"Completed onboarding for new business "TechStart Inc.""</p>
            <p className="text-xs text-gray-500">5 hours ago</p>
          </div>
          <div className="border-l-2 border-indigo-400 pl-3 py-2">
            <p className="text-sm font-medium text-gray-900">Created email campaign "Newsletter Q3"</p>
            <p className="text-xs text-gray-500">1 day ago</p>
          </div>
        </div>
      </Card>
    </div>
  );
}