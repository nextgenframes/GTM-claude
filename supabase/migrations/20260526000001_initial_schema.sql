-- Create tables for LaunchPilot AI

-- Profiles table (extends auth.users)
create table profiles (
  id uuid references auth.users not null primary key,
  full_name text,
  avatar_url text,
  onboarding_completed boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Businesses table
create table businesses (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users not null,
  name text not null,
  industry text,
  product_service text,
  target_customer text,
  budget text,
  business_goals text,
  location text,
  current_marketing_channels text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Campaigns table
create table campaigns (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users not null,
  business_id uuid references businesses,
  name text not null,
  description text,
  status text default 'draft', -- draft, active, paused, completed
  start_date date,
  end_date date,
  budget_allocated decimal(10,2),
  actual_spend decimal(10,2) default 0,
  goals text, -- JSON string or separate table for structured goals
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Generated content table
create table generated_content (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users not null,
  business_id uuid references businesses,
  campaign_id uuid references campaigns,
  content_type text not null, -- social_post, email, ad_copy, seo_keywords, landing_page_copy, etc.
  title text,
  content text not null,
  platform text, -- for social posts: twitter, linkedin, facebook, etc.
  status text default 'draft', -- draft, scheduled, published, archived
  scheduled_for timestamp with time zone,
  published_at timestamp with time zone,
  performance_metrics jsonb default '{}'::jsonb, -- stores engagement metrics, etc.
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Tasks table
create table tasks (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users not null,
  business_id uuid references businesses,
  title text not null,
  description text,
  status text default 'todo', -- todo, in_progress, review, done
  priority text default 'medium', -- low, medium, high
  due_date timestamp with time zone,
  completed boolean default false,
  completed_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Analytics table
create table analytics (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users not null,
  business_id uuid references businesses,
  metric_name text not null, -- e.g., website_traffic, conversion_rate, cac, ltv, etc.
  metric_value decimal(10,4),
  metric_date date not null,
  metadata jsonb default '{}'::jsonb, -- additional context for the metric
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security (RLS) on all tables
alter table profiles enable row level security;
alter table businesses enable row level security;
alter table campaigns enable row level security;
alter table generated_content enable row level security;
alter table tasks enable row level security;
alter table analytics enable row level security;

-- Create policies for profiles (users can only see and update their own profile)
create policy "Users can view their own profile"
  on profiles for select
  using (auth.uid() = id);

create policy "Users can update their own profile"
  on profiles for update
  using (auth.uid() = id);

-- Create policies for businesses (users can only see and manage their own businesses)
create policy "Users can view their own businesses"
  on businesses for select
  using (auth.uid() = user_id);

create policy "Users can insert their own businesses"
  on businesses for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own businesses"
  on businesses for update
  using (auth.uid() = user_id);

create policy "Users can delete their own businesses"
  on businesses for delete
  using (auth.uid() = user_id);

-- Create policies for campaigns (users can only see and manage their own campaigns)
create policy "Users can view their own campaigns"
  on campaigns for select
  using (auth.uid() = user_id);

create policy "Users can insert their own campaigns"
  on campaigns for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own campaigns"
  on campaigns for update
  using (auth.uid() = user_id);

create policy "Users can delete their own campaigns"
  on campaigns for delete
  using (auth.uid() = user_id);

-- Create policies for generated_content (users can only see and manage their own content)
create policy "Users can view their own generated content"
  on generated_content for select
  using (auth.uid() = user_id);

create policy "Users can insert their own generated content"
  on generated_content for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own generated content"
  on generated_content for update
  using (auth.uid() = user_id);

create policy "Users can delete their own generated content"
  on generated_content for delete
  using (auth.uid() = user_id);

-- Create policies for tasks (users can only see and manage their own tasks)
create policy "Users can view their own tasks"
  on tasks for select
  using (auth.uid() = user_id);

create policy "Users can insert their own tasks"
  on tasks for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own tasks"
  on tasks for update
  using (auth.uid() = user_id);

create policy "Users can delete their own tasks"
  on tasks for delete
  using (auth.uid() = user_id);

-- Create policies for analytics (users can only see and manage their own analytics)
create policy "Users can view their own analytics"
  on analytics for select
  using (auth.uid() = user_id);

create policy "Users can insert their own analytics"
  on analytics for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own analytics"
  on analytics for update
  using (auth.uid() = user_id);

create policy "Users can delete their own analytics"
  on analytics for delete
  using (auth.uid() = user_id);

-- Create updated_at triggers for each table
create trigger update_profiles_updated_at
  before update on profiles
  for each row
  execute procedure moddatetime (updated_at);

create trigger update_businesses_updated_at
  before update on businesses
  for each row
  execute procedure moddatetime (updated_at);

create trigger update_campaigns_updated_at
  before update on campaigns
  for each row
  execute procedure moddatetime (updated_at);

create trigger update_generated_content_updated_at
  before update on generated_content
  for each row
  execute procedure moddatetime (updated_at);

create trigger update_tasks_updated_at
  before update on tasks
  for each row
  execute procedure moddatetime (updated_at);

create trigger update_analytics_updated_at
  before update on analytics
  for each row
  execute procedure moddatetime (updated_at);