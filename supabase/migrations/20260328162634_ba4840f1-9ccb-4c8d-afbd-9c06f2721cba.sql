
-- Add columns to complaints table
ALTER TABLE public.complaints 
ADD COLUMN IF NOT EXISTS grievance_id TEXT,
ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'submitted',
ADD COLUMN IF NOT EXISTS formal_letter TEXT;

-- Create community_reports table
CREATE TABLE public.community_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  shop_id UUID REFERENCES public.shops(id) ON DELETE CASCADE NOT NULL,
  user_id UUID NOT NULL,
  stock_available BOOLEAN NOT NULL DEFAULT true,
  queue_minutes INTEGER DEFAULT 0,
  reported_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.community_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read community reports" ON public.community_reports FOR SELECT USING (true);
CREATE POLICY "Anyone can insert community reports" ON public.community_reports FOR INSERT WITH CHECK (true);

-- Create shop_scores table
CREATE TABLE public.shop_scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  shop_id UUID REFERENCES public.shops(id) ON DELETE CASCADE NOT NULL,
  month TEXT NOT NULL,
  stock_reliability NUMERIC NOT NULL DEFAULT 0,
  avg_queue_time NUMERIC NOT NULL DEFAULT 0,
  shortfall_rate NUMERIC NOT NULL DEFAULT 0,
  grade TEXT NOT NULL DEFAULT 'C',
  report_count INTEGER NOT NULL DEFAULT 0
);

ALTER TABLE public.shop_scores ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read shop scores" ON public.shop_scores FOR SELECT USING (true);

-- Create notifications table
CREATE TABLE public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  type TEXT NOT NULL DEFAULT 'info',
  message_ta TEXT NOT NULL,
  message_en TEXT NOT NULL,
  is_read BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  action_url TEXT
);

ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read notifications" ON public.notifications FOR SELECT USING (true);
CREATE POLICY "Anyone can insert notifications" ON public.notifications FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can update notifications" ON public.notifications FOR UPDATE USING (true);

-- Create user_preferences table
CREATE TABLE public.user_preferences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE,
  whatsapp_alerts BOOLEAN NOT NULL DEFAULT true,
  call_alerts BOOLEAN NOT NULL DEFAULT true,
  reminder_days_before_month_end INTEGER NOT NULL DEFAULT 5,
  language TEXT NOT NULL DEFAULT 'ta'
);

ALTER TABLE public.user_preferences ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read user preferences" ON public.user_preferences FOR SELECT USING (true);
CREATE POLICY "Anyone can insert user preferences" ON public.user_preferences FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can update user preferences" ON public.user_preferences FOR UPDATE USING (true);
