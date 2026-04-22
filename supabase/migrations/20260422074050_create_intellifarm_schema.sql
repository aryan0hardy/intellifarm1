/*
  # IntelliFarm Core Schema

  1. New Tables
    - `farm_tasks` - Task management for farmers
      - id, user_id, title, description, due_date, priority, status, category, created_at
    - `crops` - Crop tracking and management
      - id, user_id, name, variety, plot_area, planting_date, expected_harvest, status, notes, created_at
    - `expenses` - Farm expense tracking
      - id, user_id, category, description, amount, date, payment_method, created_at
    - `forum_posts` - Community forum posts
      - id, user_id, author_name, title, content, category, likes, views, created_at
    - `forum_comments` - Comments on forum posts
      - id, post_id, user_id, author_name, content, created_at
    - `products` - Shop products catalog
      - id, name, category, description, price, unit, stock, image_url, brand, created_at
    - `cart_items` - Shopping cart
      - id, user_id, product_id, quantity, created_at
    - `orders` - Shop orders
      - id, user_id, total_amount, status, created_at
    - `mandi_prices` - Market (Mandi) prices
      - id, crop_name, market_name, state, price_per_quintal, min_price, max_price, date, created_at
    - `disease_detections` - Crop disease detection history
      - id, user_id, crop_name, disease_name, confidence, treatment, image_url, detected_at
    - `expert_consultations` - Expert advice requests
      - id, user_id, farmer_name, crop_name, issue_description, expert_name, status, response, created_at
    - `alerts` - Farm alerts and notifications
      - id, user_id, type, title, message, is_read, created_at

  2. Security
    - Enable RLS on all tables
    - Authenticated users can manage their own data
    - Forum posts/comments are readable by all authenticated users
    - Mandi prices and products are readable by all authenticated users
    - Public inserts allowed for forum to support community features
*/

-- Farm Tasks
CREATE TABLE IF NOT EXISTS farm_tasks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text DEFAULT '',
  due_date date,
  priority text DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed', 'cancelled')),
  category text DEFAULT 'general',
  created_at timestamptz DEFAULT now()
);
ALTER TABLE farm_tasks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own tasks"
  ON farm_tasks FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own tasks"
  ON farm_tasks FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own tasks"
  ON farm_tasks FOR UPDATE TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own tasks"
  ON farm_tasks FOR DELETE TO authenticated
  USING (auth.uid() = user_id);

-- Crops
CREATE TABLE IF NOT EXISTS crops (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  variety text DEFAULT '',
  plot_area numeric DEFAULT 0,
  area_unit text DEFAULT 'acres',
  planting_date date,
  expected_harvest date,
  actual_harvest date,
  status text DEFAULT 'growing' CHECK (status IN ('growing', 'harvested', 'failed', 'planned')),
  notes text DEFAULT '',
  created_at timestamptz DEFAULT now()
);
ALTER TABLE crops ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own crops"
  ON crops FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own crops"
  ON crops FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own crops"
  ON crops FOR UPDATE TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own crops"
  ON crops FOR DELETE TO authenticated
  USING (auth.uid() = user_id);

-- Expenses
CREATE TABLE IF NOT EXISTS expenses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  category text NOT NULL,
  description text DEFAULT '',
  amount numeric NOT NULL CHECK (amount >= 0),
  expense_date date DEFAULT CURRENT_DATE,
  payment_method text DEFAULT 'cash',
  created_at timestamptz DEFAULT now()
);
ALTER TABLE expenses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own expenses"
  ON expenses FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own expenses"
  ON expenses FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own expenses"
  ON expenses FOR UPDATE TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own expenses"
  ON expenses FOR DELETE TO authenticated
  USING (auth.uid() = user_id);

-- Forum Posts
CREATE TABLE IF NOT EXISTS forum_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  author_name text NOT NULL DEFAULT 'Anonymous Farmer',
  title text NOT NULL,
  content text NOT NULL,
  category text DEFAULT 'general',
  likes integer DEFAULT 0,
  views integer DEFAULT 0,
  is_pinned boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE forum_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "All users can view forum posts"
  ON forum_posts FOR SELECT TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can create posts"
  ON forum_posts FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own posts"
  ON forum_posts FOR UPDATE TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own posts"
  ON forum_posts FOR DELETE TO authenticated
  USING (auth.uid() = user_id);

-- Forum Comments
CREATE TABLE IF NOT EXISTS forum_comments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id uuid REFERENCES forum_posts(id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  author_name text NOT NULL DEFAULT 'Anonymous Farmer',
  content text NOT NULL,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE forum_comments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "All users can view comments"
  ON forum_comments FOR SELECT TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can create comments"
  ON forum_comments FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own comments"
  ON forum_comments FOR DELETE TO authenticated
  USING (auth.uid() = user_id);

-- Products (Shop)
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL,
  description text DEFAULT '',
  price numeric NOT NULL CHECK (price >= 0),
  unit text DEFAULT 'piece',
  stock integer DEFAULT 0,
  image_url text DEFAULT '',
  brand text DEFAULT '',
  rating numeric DEFAULT 4.0,
  review_count integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "All authenticated users can view products"
  ON products FOR SELECT TO authenticated
  USING (is_active = true);

-- Cart Items
CREATE TABLE IF NOT EXISTS cart_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id uuid REFERENCES products(id) ON DELETE CASCADE,
  quantity integer DEFAULT 1 CHECK (quantity > 0),
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, product_id)
);
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own cart"
  ON cart_items FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert to own cart"
  ON cart_items FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own cart"
  ON cart_items FOR UPDATE TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete from own cart"
  ON cart_items FOR DELETE TO authenticated
  USING (auth.uid() = user_id);

-- Mandi Prices
CREATE TABLE IF NOT EXISTS mandi_prices (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  crop_name text NOT NULL,
  market_name text NOT NULL,
  state text NOT NULL,
  price_per_quintal numeric NOT NULL,
  min_price numeric NOT NULL,
  max_price numeric NOT NULL,
  price_date date DEFAULT CURRENT_DATE,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE mandi_prices ENABLE ROW LEVEL SECURITY;

CREATE POLICY "All authenticated users can view mandi prices"
  ON mandi_prices FOR SELECT TO authenticated
  USING (true);

-- Disease Detections
CREATE TABLE IF NOT EXISTS disease_detections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  crop_name text NOT NULL,
  disease_name text NOT NULL,
  confidence numeric DEFAULT 0,
  severity text DEFAULT 'moderate' CHECK (severity IN ('low', 'moderate', 'high', 'critical')),
  treatment text DEFAULT '',
  prevention text DEFAULT '',
  image_url text DEFAULT '',
  detected_at timestamptz DEFAULT now()
);
ALTER TABLE disease_detections ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own detections"
  ON disease_detections FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own detections"
  ON disease_detections FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Expert Consultations
CREATE TABLE IF NOT EXISTS expert_consultations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  farmer_name text NOT NULL,
  crop_name text NOT NULL,
  issue_description text NOT NULL,
  expert_name text DEFAULT '',
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'assigned', 'in_review', 'resolved')),
  response text DEFAULT '',
  created_at timestamptz DEFAULT now()
);
ALTER TABLE expert_consultations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own consultations"
  ON expert_consultations FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert consultations"
  ON expert_consultations FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Alerts
CREATE TABLE IF NOT EXISTS alerts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  type text DEFAULT 'info' CHECK (type IN ('info', 'warning', 'danger', 'success')),
  title text NOT NULL,
  message text NOT NULL,
  is_read boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE alerts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own alerts"
  ON alerts FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own alerts"
  ON alerts FOR UPDATE TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Seed mandi prices data
INSERT INTO mandi_prices (crop_name, market_name, state, price_per_quintal, min_price, max_price, price_date) VALUES
  ('Wheat', 'Azadpur Mandi', 'Delhi', 2150, 2050, 2250, CURRENT_DATE),
  ('Rice', 'Azadpur Mandi', 'Delhi', 3200, 3100, 3350, CURRENT_DATE),
  ('Maize', 'Azadpur Mandi', 'Delhi', 1850, 1750, 1950, CURRENT_DATE),
  ('Soybean', 'APMC Pune', 'Maharashtra', 4200, 4050, 4350, CURRENT_DATE),
  ('Cotton', 'Kadi APMC', 'Gujarat', 6500, 6200, 6800, CURRENT_DATE),
  ('Tomato', 'Lasalgaon', 'Maharashtra', 1200, 900, 1500, CURRENT_DATE),
  ('Onion', 'Lasalgaon', 'Maharashtra', 1800, 1600, 2000, CURRENT_DATE),
  ('Potato', 'Agra Mandi', 'Uttar Pradesh', 1100, 950, 1250, CURRENT_DATE),
  ('Groundnut', 'Gondal APMC', 'Gujarat', 5500, 5200, 5800, CURRENT_DATE),
  ('Sugarcane', 'Kolhapur Mandi', 'Maharashtra', 3500, 3400, 3700, CURRENT_DATE),
  ('Mustard', 'Jaipur Mandi', 'Rajasthan', 5200, 5000, 5450, CURRENT_DATE),
  ('Chilly', 'Guntur Mandi', 'Andhra Pradesh', 12000, 10000, 14000, CURRENT_DATE),
  ('Turmeric', 'Nizamabad Mandi', 'Telangana', 7500, 7000, 8000, CURRENT_DATE),
  ('Bajra', 'Jodhpur Mandi', 'Rajasthan', 2100, 2000, 2200, CURRENT_DATE),
  ('Jowar', 'Solapur Mandi', 'Maharashtra', 2800, 2600, 3000, CURRENT_DATE)
ON CONFLICT DO NOTHING;

-- Seed products data
INSERT INTO products (name, category, description, price, unit, stock, brand, rating, review_count, image_url) VALUES
  ('DAP Fertilizer 50kg', 'Fertilizer', 'Diammonium Phosphate - high phosphorus fertilizer for crop growth', 1350, 'bag', 150, 'IFFCO', 4.5, 234, 'https://images.pexels.com/photos/1105019/pexels-photo-1105019.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('Urea 50kg Bag', 'Fertilizer', 'High nitrogen content fertilizer for leafy growth', 267, 'bag', 300, 'NFL', 4.3, 189, 'https://images.pexels.com/photos/2518861/pexels-photo-2518861.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('Neem Cake Organic Manure 25kg', 'Manure', 'Organic neem cake manure, pest repellent and soil enricher', 450, 'bag', 80, 'Organic India', 4.7, 156, 'https://images.pexels.com/photos/6231932/pexels-photo-6231932.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('Vermicompost 40kg', 'Manure', 'Premium earthworm compost for organic farming', 600, 'bag', 60, 'BioGreen', 4.8, 98, 'https://images.pexels.com/photos/4505161/pexels-photo-4505161.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('Hand Operated Sprayer 16L', 'Equipment', 'Durable knapsack sprayer for pesticide/fertilizer application', 1200, 'piece', 45, 'Kissan', 4.4, 312, 'https://images.pexels.com/photos/2252584/pexels-photo-2252584.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('Drip Irrigation Kit 1 Acre', 'Irrigation', 'Complete drip irrigation system for 1 acre of land', 8500, 'kit', 20, 'Netafim', 4.6, 67, 'https://images.pexels.com/photos/3851254/pexels-photo-3851254.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('Garden Hoe - Heavy Duty', 'Tools', 'Forged steel hoe for soil tilling and weed removal', 350, 'piece', 100, 'GreenFarm', 4.2, 445, 'https://images.pexels.com/photos/4505452/pexels-photo-4505452.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('Fungicide - Mancozeb 500g', 'Pesticide', 'Broad spectrum contact fungicide for plant diseases', 280, 'pack', 200, 'Bayer', 4.5, 178, 'https://images.pexels.com/photos/4505161/pexels-photo-4505161.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('Hybrid Tomato Seeds 10g', 'Seeds', 'High yield hybrid tomato variety, disease resistant', 180, 'pack', 500, 'Mahyco', 4.6, 289, 'https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('Tarpaulin Sheet 20x20 ft', 'Storage', 'Heavy duty HDPE tarpaulin for crop storage and protection', 650, 'piece', 75, 'Garware', 4.3, 134, 'https://images.pexels.com/photos/2518861/pexels-photo-2518861.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('Soil pH Testing Kit', 'Testing', 'Complete kit to test soil pH, NPK levels', 450, 'kit', 120, 'SoilMaster', 4.4, 89, 'https://images.pexels.com/photos/4503273/pexels-photo-4503273.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('Insecticide Chlorpyrifos 1L', 'Pesticide', 'Broad spectrum insecticide for soil and foliar pests', 380, 'bottle', 180, 'Syngenta', 4.2, 223, 'https://images.pexels.com/photos/2518861/pexels-photo-2518861.jpeg?auto=compress&cs=tinysrgb&w=400')
ON CONFLICT DO NOTHING;
