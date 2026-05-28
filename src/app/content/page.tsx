import { createClient } from '../../lib/supabase';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AlertCircle, Zap, MessageSquare, FileText, Search, PilcrowSquareRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AIService } from '@/lib/ai/openai';

export default function ContentGeneratorPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedContent, setGeneratedContent] = useState<string>('');
  const [contentType, setContentType] = useState<'social_post' | 'email' | 'ad_copy' | 'seo_keywords' | 'landing_page_copy'>('social_post');
  const [platform, setPlatform] = useState<string>('');
  const [campaignId, setCampaignId] = useState<string | null>(null);
  const [businessInfo, setBusinessInfo] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    loadBusinessInfo();
  }, []);

  const loadBusinessInfo = async () => {
    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) return;

      const { data, error: businessError } = await supabase
        .from('businesses')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (businessError && businessError.code !== 'PGRST116') throw businessError;
      setBusinessInfo(data || null);
    } catch (err: any) {
      console.error('Failed to load business info:', err);
    }
  };

  const handleGenerate = async () => {
    if (!businessInfo) {
      setError('Please complete your onboarding first');
      return;
    }

    setIsGenerating(true);
    setError(null);
    setGeneratedContent('');

    try {
      let result: string = '';

      switch (contentType) {
        case 'social_post':
          const posts = await AIService.generateSocialMediaPosts(businessInfo, 3);
          result = posts.map(p => p.content).join('\n\n---\n\n');
          break;
        case 'email':
          result = await AIService.generateEmailCampaign(businessInfo, 'newsletter');
          break;
        case 'ad_copy':
          result = await AIService.generateAdCopy(businessInfo, platform || 'google');
          break;
        case 'seo_keywords':
          result = await AIService.generateSEOKeywords(businessInfo);
          break;
        case 'landing_page_copy':
          result = await AIService.generateLandingPageCopy(businessInfo);
          break;
        default:
          result = 'Content type not implemented';
      }

      setGeneratedContent(result);

      // Save to database
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        await supabase.from('generated_content').insert({
          user_id: user.id,
          business_id: businessInfo.id,
          campaign_id: campaignId || null,
          content_type: contentType,
          title: `${contentType.replace('_', ' ')} - ${new Date().toLocaleString()}`,
          content: result,
          platform: contentType === 'social_post' ? platform : undefined,
          status: 'draft',
        });
      }
    } catch (err: any) {
      setError(err.message || 'Failed to generate content');
      console.error('Content generation error:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  if (!businessInfo) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12">
        <Card className="w-full max-w-md space-y-6">
          <h2 className="text-xl font-semibold text-gray-900">Complete your onboarding</h2>
          <p className="text-gray-600">
            To use the content generator, please complete your onboarding first.
          </p>
          <Button
            variant="default"
            asChild
            href="/onboarding"
            className="w-full"
          >
            Go to Onboarding
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
        <h1 className="text-2xl font-bold text-gray-900">Content Generator</h1>
        <div className="flex sm:space-x-3 space-y-3 w-full sm:w-auto">
          <Button
            variant="outline"
            onClick={() => setContentType('social_post')}
            className={cn(
              contentType === 'social_post' ? 'bg-indigo-600 text-white' : '',
              'px-4 py-2 rounded'
            )}
          >
            Social Posts
          </Button>
          <Button
            variant="outline"
            onClick={() => setContentType('email')}
            className={cn(
              contentType === 'email' ? 'bg-indigo-600 text-white' : '',
              'px-4 py-2 rounded'
            )}
          >
            Email Campaigns
          </Button>
          <Button
            variant="outline"
            onClick={() => setContentType('ad_copy')}
            className={cn(
              contentType === 'ad_copy' ? 'bg-indigo-600 text-white' : '',
              'px-4 py-2 rounded'
            )}
          >
            Ad Copy
          </Button>
          <Button
            variant="outline"
            onClick={() => setContentType('seo_keywords')}
            className={cn(
              contentType === 'seo_keywords' ? 'bg-indigo-600 text-white' : '',
              'px-4 py-2 rounded'
            )}
          >
            SEO Keywords
          </Button>
          <Button
            variant="outline"
            onClick={() => setContentType('landing_page_copy')}
            className={cn(
              contentType === 'landing_page_copy' ? 'bg-indigo-600 text-white' : '',
              'px-4 py-2 rounded'
            )}
          >
            Landing Page Copy
          </Button>
        </div>
      </div>

      {contentType === 'social_post' && (
        <div className="space-y-3">
          <label className="text-sm font-medium text-gray-700">Platform</label>
          <input
            type="text"
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            placeholder="e.g., Twitter, LinkedIn, Instagram"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      )}

      {contentType === 'ad_copy' && (
        <div className="space-y-3">
          <label className="text-sm font-medium text-gray-700">Platform</label>
          <input
            type="text"
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            placeholder="e.g., Google, Facebook, LinkedIn"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      )}

      <div className="space-y-3">
        <label className="text-sm font-medium text-gray-700">Campaign (optional)</label>
        <select
          value={campaignId || ''}
          onChange={(e) => setCampaignId(e.target.value || null)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="">Select a campaign</option>
          {/* In a real app, we would fetch campaigns from the database */}
        </select>
      </div>

      <div className="space-y-4">
        <Button
          variant="default"
          onClick={handleGenerate}
          disabled={isGenerating}
          className="w-full"
        >
          {isGenerating ? 'Generating...' : 'Generate Content'}
        </Button>
      </div>

      {error && (
        <div className="bg-red-50/100 border border-red-200 text-red-500 px-4 py-3 rounded-md">
          {error}
        </div>
      )}

      {generatedContent && (
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Generated Content</h2>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                navigator.clipboard.writeText(generatedContent);
                // In a real app, we would show a toast notification
                alert('Content copied to clipboard!');
              }}
            >
              Copy to Clipboard
            </Button>
          </div>
          <div className="prose prose-sm max-w-none text-gray-700">
            {generatedContent.split('\n\n').map((paragraph, index) => (
              <p key={index} className="mb-4">{paragraph}</p>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}