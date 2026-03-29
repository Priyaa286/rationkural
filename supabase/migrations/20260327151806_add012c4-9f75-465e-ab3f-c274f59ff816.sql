
-- Create shops table
CREATE TABLE public.shops (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  name_ta TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'not_available')),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create users table (ration card users, not auth users)
CREATE TABLE public.ration_users (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  name_ta TEXT,
  mobile TEXT NOT NULL UNIQUE,
  family_members INTEGER NOT NULL DEFAULT 1,
  ration_shop_id UUID REFERENCES public.shops(id),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create entitlements table
CREATE TABLE public.entitlements (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES public.ration_users(id) ON DELETE CASCADE,
  rice_kg NUMERIC NOT NULL DEFAULT 20,
  sugar_kg NUMERIC NOT NULL DEFAULT 1,
  kerosene_litre NUMERIC NOT NULL DEFAULT 3,
  distribution_date DATE NOT NULL DEFAULT (date_trunc('month', now()) + interval '5 days')::date,
  month TEXT NOT NULL DEFAULT to_char(now(), 'YYYY-MM'),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create complaints table
CREATE TABLE public.complaints (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES public.ration_users(id) ON DELETE CASCADE,
  item TEXT NOT NULL,
  expected_quantity NUMERIC NOT NULL,
  received_quantity NUMERIC NOT NULL,
  complaint_ta TEXT,
  complaint_en TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE public.shops ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ration_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.entitlements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.complaints ENABLE ROW LEVEL SECURITY;

-- Public read for shops (community feature)
CREATE POLICY "Anyone can read shops" ON public.shops FOR SELECT USING (true);
CREATE POLICY "Anyone can update shops" ON public.shops FOR UPDATE USING (true);

-- Public read for ration_users by mobile
CREATE POLICY "Anyone can read ration users" ON public.ration_users FOR SELECT USING (true);

-- Public read for entitlements
CREATE POLICY "Anyone can read entitlements" ON public.entitlements FOR SELECT USING (true);

-- Public insert/read for complaints
CREATE POLICY "Anyone can read complaints" ON public.complaints FOR SELECT USING (true);
CREATE POLICY "Anyone can insert complaints" ON public.complaints FOR INSERT WITH CHECK (true);

-- Seed data: shops
INSERT INTO public.shops (id, name, name_ta, status) VALUES
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'Fair Price Shop #42, Anna Nagar', 'நியாய விலைக் கடை #42, அண்ணா நகர்', 'available'),
  ('b2c3d4e5-f6a7-8901-bcde-f12345678901', 'Fair Price Shop #78, T. Nagar', 'நியாய விலைக் கடை #78, டி. நகர்', 'not_available');

-- Seed data: users
INSERT INTO public.ration_users (id, name, name_ta, mobile, family_members, ration_shop_id) VALUES
  ('c3d4e5f6-a7b8-9012-cdef-123456789012', 'Murugan S', 'முருகன் எஸ்', '9876543210', 4, 'a1b2c3d4-e5f6-7890-abcd-ef1234567890'),
  ('d4e5f6a7-b8c9-0123-defa-234567890123', 'Lakshmi R', 'லக்ஷ்மி ஆர்', '9876543211', 3, 'b2c3d4e5-f6a7-8901-bcde-f12345678901');

-- Seed data: entitlements
INSERT INTO public.entitlements (user_id, rice_kg, sugar_kg, kerosene_litre, distribution_date, month) VALUES
  ('c3d4e5f6-a7b8-9012-cdef-123456789012', 20, 1, 3, '2026-03-05', '2026-03'),
  ('d4e5f6a7-b8c9-0123-defa-234567890123', 15, 1, 2, '2026-03-05', '2026-03');
