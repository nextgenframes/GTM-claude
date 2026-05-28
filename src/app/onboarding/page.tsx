import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { createClient } from '../../lib/supabase';
import { useRouter } from 'next/navigation';

const onboardingSteps = [
  { id: 'business-info', title: 'Business Info' },
  { id: 'target-audience', title: 'Target Audience' },
  { id: 'goals-budget', title: 'Goals & Budget' },
  { id: 'marketing-channels', title: 'Marketing Channels' },
];

export default function Onboarding() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    businessName: '',
    industry: '',
    productService: '',
    targetCustomer: '',
    budget: '',
    businessGoals: '',
    location: '',
    currentMarketingChannels: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);

    try {
      const supabase = createClient();

      // Get the current user
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        throw new Error('User not authenticated');
      }

      // Create business profile
      const { error: businessError } = await supabase
        .from('businesses')
        .insert({
          user_id: user.id,
          name: formData.businessName,
          industry: formData.industry,
          product_service: formData.productService,
          target_customer: formData.targetCustomer,
          budget: formData.budget,
          business_goals: formData.businessGoals,
          location: formData.location,
          current_marketing_channels: formData.currentMarketingChannels,
        });

      if (businessError) throw businessError;

      // Create initial profile entry
      const { error: profileError } = await supabase
        .from('profiles')
        .upsert({
          user_id: user.id,
          full_name: '', // This would come from auth user data in a real app
          onboarding_completed: true,
        });

      if (profileError) throw profileError;

      // Redirect to dashboard on success
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message || 'An error occurred during onboarding');
    } finally {
      setLoading(false);
    }
  };

  const getStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <>
            <div className="space-y-4">
              <div>
                <Label htmlFor="businessName" className="sr-only">
                  Business name
                </Label>
                <Input
                  id="businessName"
                  type="text"
                  placeholder="Your business name"
                  value={formData.businessName}
                  onChange={(e) => handleInputChange('businessName', e.target.value)}
                  required
                  className="w-full"
                />
              </div>

              <div>
                <Label htmlFor="industry" className="sr-only">
                  Industry
                </Label>
                <Input
                  id="industry"
                  type="text"
                  placeholder="Your industry (e.g., SaaS, E-commerce, Consulting)"
                  value={formData.industry}
                  onChange={(e) => handleInputChange('industry', e.target.value)}
                  required
                  className="w-full"
                />
              </div>

              <div>
                <Label htmlFor="productService" className="sr-only">
                  Product/Service
                </Label>
                <Input
                  id="productService"
                  type="text"
                  placeholder="What do you sell or offer?"
                  value={formData.productService}
                  onChange={(e) => handleInputChange('productService', e.target.value)}
                  required
                  className="w-full"
                />
              </div>
            </div>
          </>
        );
      case 1:
        return (
          <>
            <div className="space-y-4">
              <div>
                <Label htmlFor="targetCustomer" className="sr-only">
                  Target customer
                </Label>
                <Input
                  id="targetCustomer"
                  type="text"
                  placeholder="Who is your ideal customer? (e.g., Small business owners, Marketing managers)"
                  value={formData.targetCustomer}
                  onChange={(e) => handleInputChange('targetCustomer', e.target.value)}
                  required
                  className="w-full"
                />
              </div>

              <div>
                <Label htmlFor="location" className="sr-only">
                  Location
                </Label>
                <Input
                  id="location"
                  type="text"
                  placeholder="Where is your business located?"
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  className="w-full"
                />
              </div>
            </div>
          </>
        );
      case 2:
        return (
          <>
            <div className="space-y-4">
              <div>
                <Label htmlFor="businessGoals" className="sr-only">
                  Business goals
                </Label>
                <Input
                  id="businessGoals"
                  type="textarea"
                  placeholder="What are your main business goals for the next 3-6 months?"
                  value={formData.businessGoals}
                  onChange={(e) => handleInputChange('businessGoals', e.target.value)}
                  required
                  className="w-full h-20"
                />
              </div>

              <div>
                <Label htmlFor="budget" className="sr-only">
                  Monthly marketing budget
                </Label>
                <Input
                  id="budget"
                  type="text"
                  placeholder="What's your monthly marketing budget? (e.g., $500, $1000)"
                  value={formData.budget}
                  onChange={(e) => handleInputChange('budget', e.target.value)}
                  required
                  className="w-full"
                />
              </div>
            </div>
          </>
        );
      case 3:
        return (
          <>
            <div className="space-y-4">
              <div>
                <Label htmlFor="currentMarketingChannels" className="sr-only">
                  Current marketing channels
                </Label>
                <Input
                  id="currentMarketingChannels"
                  type="textarea"
                  placeholder="What marketing channels are you currently using? (e.g., Social media, Email, SEO)"
                  value={formData.currentMarketingChannels}
                  onChange={(e) => handleInputChange('currentMarketingChannels', e.target.value)}
                  className="w-full h-20"
                />
              </div>

              <p className="text-sm text-gray-500">
                This helps us understand your current situation to provide better AI recommendations.
              </p>
            </div>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-2xl space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="mt-6 text-3xl font-extrabold text-white">
            Welcome to LaunchPilot AI
          </h2>
          <div className="flex items-center space-x-2 text-sm text-gray-400">
            {onboardingSteps.map((step, index) => (
              <div key={step.id} className={`flex items-center ${
                index < currentStep
                  ? 'text-indigo-300'
                  : index === currentStep
                  ? 'text-white'
                  : 'text-gray-500'
              }`}>
                <div className={`w-2 h-2 rounded-full ${
                  index < currentStep
                    ? 'bg-indigo-300'
                    : index === currentStep
                    ? 'bg-white'
                    : 'bg-gray-600'
                }`} />
                {index < onboardingSteps.length - 1 && (
                  <span className="mx-2">/</span>
                )}
                <span>{step.title}</span>
              </div>
            ))}
          </div>
        </div>

        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          {getStepContent()}

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-md">
              {error}
            </div>
          )}

          <div className="flex items-center justify-between pt-4">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 0 || loading}
              className="px-6"
            >
              Previous
            </Button>
            <Button
              type="submit"
              onClick={handleNext}
              disabled={loading}
              className="px-6"
            >
              {currentStep === onboardingSteps.length - 1
                ? 'Complete Onboarding'
                : 'Next Step'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}