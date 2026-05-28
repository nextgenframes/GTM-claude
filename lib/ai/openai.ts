import { OpenAI } from 'openai';

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export class AIService {
  static async generateCustomerPersonas(businessInfo: any): Promise<string> {
    try {
      const prompt = `
        Based on the following business information, create 2-3 detailed customer personas:
        Business Name: ${businessInfo.name}
        Industry: ${businessInfo.industry}
        Product/Service: ${businessInfo.product_service}
        Target Customer: ${businessInfo.target_customer}
        Business Goals: ${businessInfo.business_goals}

        For each persona, include:
        - Name and background
        - Demographics (age, gender, income, education)
        - Goals and challenges
        - Preferred communication channels
        - Buying behavior and objections
        - Marketing messages that resonate
      `;

      const completion = await openai.chat.completions.create({
        model: "gpt-4-turbo-preview",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
        max_tokens: 1500,
      });

      return completion.choices[0].message.content || '';
    } catch (error) {
      console.error('Error generating customer personas:', error);
      throw error;
    }
  }

  static async generateCompetitorAnalysis(businessInfo: any): Promise<string> {
    try {
      const prompt = `
        Based on the following business information, provide a competitor analysis:
        Business Name: ${businessInfo.name}
        Industry: ${businessInfo.industry}
        Product/Service: ${businessInfo.product_service}
        Target Customer: ${businessInfo.target_customer}

        Include:
        - Top 3-5 direct competitors
        - Their strengths and weaknesses
        - Market positioning
        - Opportunities for differentiation
        - Recommended competitive strategies
      `;

      const completion = await openai.chat.completions.create({
        model: "gpt-4-turbo-preview",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
        max_tokens: 1500,
      });

      return completion.choices[0].message.content || '';
    } catch (error) {
      console.error('Error generating competitor analysis:', error);
      throw error;
    }
  }

  static async generateLaunchPlan(businessInfo: any): Promise<string> {
    try {
      const prompt = `
        Based on the following business information, create a 30-day launch plan:
        Business Name: ${businessInfo.name}
        Industry: ${businessInfo.industry}
        Product/Service: ${businessInfo.product_service}
        Target Customer: ${businessInfo.target_customer}
        Budget: ${businessInfo.budget}
        Business Goals: ${businessInfo.business_goals}

        Include:
        - Week 1: Foundation and research
        - Week 2: Product/market fit validation
        - Week 3: Initial launch and feedback collection
        - Week 4: Optimization and scaling preparation
        - Key milestones for each week
        - Recommended channels and tactics
        - Success metrics to track
      `;

      const completion = await openai.chat.completions.create({
        model: "gpt-4-turbo-preview",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
        max_tokens: 2000,
      });

      return completion.choices[0].message.content || '';
    } catch (error) {
      console.error('Error generating launch plan:', error);
      throw error;
    }
  }

  static async generateSocialMediaPosts(businessInfo: any, count: number = 5): Promise<Array<any>> {
    try {
      const prompt = `
        Generate ${count} engaging social media posts for the following business:
        Business Name: ${businessInfo.name}
        Industry: ${businessInfo.industry}
        Product/Service: ${businessInfo.product_service}
        Target Customer: ${businessInfo.target_customer}

        For each post, provide:
        - Platform (Twitter, LinkedIn, Facebook, Instagram)
        - Post copy
        - Suggested image/video concept
        - Hashtags
        - Call-to-action

        Mix of educational, promotional, and engaging content.
      `;

      const completion = await openai.chat.completions.create({
        model: "gpt-4-turbo-preview",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.8,
        max_tokens: 2000,
      });

      // In a real implementation, we'd parse this into structured data
      // For now, return the raw text as an array of posts
      const content = completion.choices[0].message.content || '';
      return [{
        id: Math.random().toString(36).substr(2, 9),
        content,
        platform: 'mixed',
        created_at: new Date().toISOString(),
      }];
    } catch (error) {
      console.error('Error generating social media posts:', error);
      throw error;
    }
  }

  static async generateEmailCampaign(businessInfo: any, campaignType: string = 'newsletter'): Promise<string> {
    try {
      const prompt = `
        Generate an email campaign for the following business:
        Business Name: ${businessInfo.name}
        Industry: ${businessInfo.industry}
        Product/Service: ${businessInfo.product_service}
        Target Customer: ${businessInfo.target_customer}
        Campaign Type: ${campaignType}

        Include:
        - Subject line
        - Pre-header text
        - Email body (HTML format suggested)
        - Call-to-action button text
        - Personalization tips
      `;

      const completion = await openai.chat.completions.create({
        model: "gpt-4-turbo-preview",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
        max_tokens: 1500,
      });

      return completion.choices[0].message.content || '';
    } catch (error) {
      console.error('Error generating email campaign:', error);
      throw error;
    }
  }

  static async generateAdCopy(businessInfo: any, platform: string = 'google'): Promise<string> {
    try {
      const prompt = `
        Generate ad copy for ${platform} for the following business:
        Business Name: ${businessInfo.name}
        Industry: ${businessInfo.industry}
        Product/Service: ${businessInfo.product_service}
        Target Customer: ${businessInfo.target_customer}

        Include:
        - Headlines (3 options)
        - Descriptions (2 options)
        - Display URL
        - Call-to-action
        - Ad extensions suggestions (if applicable)
      `;

      const completion = await openai.chat.completions.create({
        model: "gpt-4-turbo-preview",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
        max_tokens: 1000,
      });

      return completion.choices[0].message.content || '';
    } catch (error) {
      console.error('Error generating ad copy:', error);
      throw error;
    }
  }

  static async generateSEOKeywords(businessInfo: any): Promise<string> {
    try {
      const prompt = `
        Generate SEO keyword recommendations for the following business:
        Business Name: ${businessInfo.name}
        Industry: ${businessInfo.industry}
        Product/Service: ${businessInfo.product_service}
        Target Customer: ${businessInfo.target_customer}

        Include:
        - Primary keywords (5-7)
        - Secondary/long-tail keywords (10-15)
        - Question-based keywords (for FAQ content)
        - Local SEO keywords (if location-specific)
        - Content topic suggestions based on keywords
      `;

      const completion = await openai.chat.completions.create({
        model: "gpt-4-turbo-preview",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
        max_tokens: 1500,
      });

      return completion.choices[0].message.content || '';
    } catch (error) {
      console.error('Error generating SEO keywords:', error);
      throw error;
    }
  }

  static async generateLandingPageCopy(businessInfo: any): Promise<string> {
    try {
      const prompt = `
        Generate landing page copy for the following business:
        Business Name: ${businessInfo.name}
        Industry: ${businessInfo.industry}
        Product/Service: ${businessInfo.product_service}
        Target Customer: ${businessInfo.target_customer}
        Business Goals: ${businessInfo.business_goals}

        Include:
        - Compelling headline
        - Sub-headline
        - Value proposition
        - Key benefits (3-4)
        - Features section
        - Social proof/testimonials section
        - Call-to-action
        - FAQ section (3-5 questions)
        - Closing argument
      `;

      const completion = await openai.chat.completions.create({
        model: "gpt-4-turbo-preview",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
        max_tokens: 2000,
      });

      return completion.choices[0].message.content || '';
    } catch (error) {
      console.error('Error generating landing page copy:', error);
      throw error;
    }
  }
}