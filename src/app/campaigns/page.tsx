import { createClient } from '../../lib/supabase';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tag } from '@/components/ui/tag';
import { AlertTriangle, Calendar, TrendingUp, Edit2, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export default async function CampaignsPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [campaigns, setCampaigns] = useState<Array<any>>([]);

  const supabase = createClient();

  useEffect(() => {
    loadCampaigns();
  }, []);

  const loadCampaigns = async () => {
    try {
      setLoading(true);

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) return;

      const { data, error: campaignsError } = await supabase
        .from('campaigns')
        .select(`
          *,
          businesses (name)
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (campaignsError) throw campaignsError;
      setCampaigns(data || []);
    } catch (err: any) {
      setError(err.message || 'Failed to load campaigns');
      console.error('Campaigns load error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCampaign = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this campaign?')) return;

    try {
      const { error } = await supabase.from('campaigns').delete().eq('id', id);
      if (error) throw error;

      setCampaigns(prev => prev.filter(campaign => campaign.id !== id));
    } catch (err: any) {
      setError(err.message || 'Failed to delete campaign');
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="animate-pulse h-96 bg-gray-200/50 rounded-xl"></div>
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
        <h1 className="text-2xl font-bold text-gray-900">Campaigns</h1>
        <Button
          variant="default"
          asChild
          href="/campaigns/new"
        >
          New Campaign
        </Button>
      </div>

      {campaigns.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">You haven't created any campaigns yet.</p>
          <Button
            variant="default"
            asChild
            href="/campaigns/new"
            className="mt-4"
          >
            Create Your First Campaign
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {campaigns.map((campaign) => (
            <Card key={campaign.id} className="hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <div className="flex-1">
                  <h2 className="text-xl font-semibold text-gray-900">{campaign.name}</h2>
                  <p className="text-sm text-gray-500">
                    {campaign.businesses?.name || 'No business associated'}
                  </p>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Tag
                    variant={
                      campaign.status === 'active'
                        ? 'success'
                        : campaign.status === 'paused'
                        ? 'warning'
                        : campaign.status === 'completed'
                        ? 'secondary'
                        : 'destructive'
                    }
                  >
                    {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                  </Tag>
                  <Button
                    variant="ghost"
                    size="sm"
                    asChild
                    href={`/campaigns/${campaign.id}/edit`}
                  >
                    <Edit2 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDeleteCampaign(campaign.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                {campaign.description && (
                  <p className="line-clamp-2 text-gray-600">{campaign.description}</p>
                )}
                <div className="flex flex-wrap gap-2">
                  <span className="bg-indigo-500/20 text-indigo-300 text-xs px-2 py-0.5 rounded">
                    Budget: ${campaign.budget_allocated || 0}
                  </span>
                  {campaign.start_date && (
                    <span className="bg-gray-800/20 text-gray-300 text-xs px-2 py-0.5 rounded">
                      Starts: {new Date(campaign.start_date).toLocaleDateString()}
                    </span>
                  )}
                  {campaign.end_date && (
                    <span className="bg-gray-800/20 text-gray-300 text-xs px-2 py-0.5 rounded">
                      Ends: {new Date(campaign.end_date).toLocaleDateString()}
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-gray-200/50">
                <div className="flex items-center justify-between text-xs">
                  <span>Goals:</span>
                  <span className="text-indigo-300">{campaign.goals || 'Not set'}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}