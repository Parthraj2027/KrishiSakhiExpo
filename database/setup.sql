-- Database Setup Script for Krishi Sakhi Farmer App
-- This script sets up the complete database with sample data

-- =================================================================
-- SETUP RLS POLICIES FOR SECURITY
-- =================================================================

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE certifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE quality_reports ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for profiles
CREATE POLICY "Users can view their own profile" ON profiles
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON profiles
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile" ON profiles
    FOR INSERT WITH CHECK (auth.uid() = id);

-- Public read access for products (catalog)
CREATE POLICY "Anyone can view products" ON products
    FOR SELECT TO authenticated USING (true);

-- Farmers can manage their own listings
CREATE POLICY "Farmers can view all listings" ON product_listings
    FOR SELECT TO authenticated USING (true);

CREATE POLICY "Farmers can manage their own listings" ON product_listings
    FOR ALL USING (auth.uid() = farmer_id);

-- Orders policies
CREATE POLICY "Users can view their orders as buyer or seller" ON orders
    FOR SELECT USING (auth.uid() = buyer_id OR auth.uid() = seller_id);

CREATE POLICY "Users can create orders as buyer" ON orders
    FOR INSERT WITH CHECK (auth.uid() = buyer_id);

CREATE POLICY "Users can update their orders" ON orders
    FOR UPDATE USING (auth.uid() = buyer_id OR auth.uid() = seller_id);

-- =================================================================
-- SAMPLE DATA FOR DEVELOPMENT
-- =================================================================

-- Insert sample products (crop categories)
INSERT INTO products (id, name, description, category, gtin) VALUES
    ('550e8400-e29b-41d4-a716-446655440001', 'Organic Rice (Basmati)', 'Premium quality Basmati rice, organically grown', 'grains', '1234567890123'),
    ('550e8400-e29b-41d4-a716-446655440002', 'Fresh Tomatoes', 'Farm fresh tomatoes, rich in nutrients', 'vegetables', '1234567890124'),
    ('550e8400-e29b-41d4-a716-446655440003', 'Wheat Grain', 'High quality wheat for processing', 'grains', '1234567890125'),
    ('550e8400-e29b-41d4-a716-446655440004', 'Green Peas', 'Fresh green peas from local farms', 'vegetables', '1234567890126'),
    ('550e8400-e29b-41d4-a716-446655440005', 'Potatoes', 'Fresh potatoes, perfect for cooking', 'vegetables', '1234567890127'),
    ('550e8400-e29b-41d4-a716-446655440006', 'Onions', 'Red onions, locally grown', 'vegetables', '1234567890128'),
    ('550e8400-e29b-41d4-a716-446655440007', 'Turmeric Powder', 'Pure turmeric powder, high curcumin content', 'spices', '1234567890129'),
    ('550e8400-e29b-41d4-a716-446655440008', 'Black Mustard Seeds', 'Premium quality mustard seeds', 'spices', '1234567890130')
ON CONFLICT (id) DO NOTHING;

-- =================================================================
-- FUNCTIONS FOR BUSINESS LOGIC
-- =================================================================

-- Function to update timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_product_listings_updated_at BEFORE UPDATE ON product_listings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON orders
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to calculate order total
CREATE OR REPLACE FUNCTION calculate_order_total(order_uuid UUID)
RETURNS NUMERIC AS $$
DECLARE
    total NUMERIC := 0;
BEGIN
    SELECT COALESCE(SUM(quantity * price_at_purchase), 0)
    INTO total
    FROM order_items
    WHERE order_id = order_uuid;
    
    RETURN total;
END;
$$ LANGUAGE plpgsql;

-- Function to update product listing quantity after order
CREATE OR REPLACE FUNCTION update_listing_quantity()
RETURNS TRIGGER AS $$
BEGIN
    -- Decrease available quantity when order item is created
    IF TG_OP = 'INSERT' THEN
        UPDATE product_listings 
        SET quantity_available = quantity_available - NEW.quantity
        WHERE id = NEW.listing_id;
        
        -- Mark as sold out if quantity reaches zero
        UPDATE product_listings 
        SET status = 'sold_out'
        WHERE id = NEW.listing_id AND quantity_available <= 0;
        
        RETURN NEW;
    END IF;
    
    -- Restore quantity when order item is deleted
    IF TG_OP = 'DELETE' THEN
        UPDATE product_listings 
        SET quantity_available = quantity_available + OLD.quantity,
            status = CASE 
                WHEN quantity_available + OLD.quantity > 0 THEN 'available'
                ELSE status
            END
        WHERE id = OLD.listing_id;
        
        RETURN OLD;
    END IF;
    
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for inventory management
CREATE TRIGGER manage_inventory_trigger
    AFTER INSERT OR DELETE ON order_items
    FOR EACH ROW EXECUTE FUNCTION update_listing_quantity();

-- =================================================================
-- VIEWS FOR COMMON QUERIES
-- =================================================================

-- View for farmer dashboard summary
CREATE OR REPLACE VIEW farmer_dashboard_summary AS
SELECT 
    p.id as farmer_id,
    p.full_name,
    COUNT(DISTINCT pl.id) as total_listings,
    COUNT(DISTINCT CASE WHEN pl.status = 'available' THEN pl.id END) as active_listings,
    COALESCE(SUM(CASE WHEN pl.status = 'available' THEN pl.quantity_available * pl.price_per_unit END), 0) as potential_revenue,
    COUNT(DISTINCT o.id) as total_orders,
    COALESCE(SUM(CASE WHEN o.status = 'completed' THEN o.total_amount END), 0) as completed_sales
FROM profiles p
LEFT JOIN product_listings pl ON p.id = pl.farmer_id
LEFT JOIN orders o ON p.id = o.seller_id
WHERE p.role = 'farmer'
GROUP BY p.id, p.full_name;

-- View for marketplace listings with product details
CREATE OR REPLACE VIEW marketplace_listings AS
SELECT 
    pl.id,
    pl.farmer_id,
    pr.full_name as farmer_name,
    pr.location_gln,
    p.name as product_name,
    p.description as product_description,
    p.category,
    pl.quantity_available,
    pl.unit_of_measure,
    pl.price_per_unit,
    pl.status,
    pl.harvest_date,
    pl.created_at,
    COALESCE(AVG(r.rating), 0) as average_rating,
    COUNT(r.id) as review_count
FROM product_listings pl
JOIN products p ON pl.product_id = p.id
JOIN profiles pr ON pl.farmer_id = pr.id
LEFT JOIN reviews r ON pl.id = r.listing_id
GROUP BY pl.id, pl.farmer_id, pr.full_name, pr.location_gln, p.name, p.description, p.category, 
         pl.quantity_available, pl.unit_of_measure, pl.price_per_unit, pl.status, pl.harvest_date, pl.created_at;

-- =================================================================
-- INDEXES FOR PERFORMANCE
-- =================================================================

-- Additional indexes for common query patterns
CREATE INDEX IF NOT EXISTS idx_product_listings_harvest_date ON product_listings(harvest_date);
CREATE INDEX IF NOT EXISTS idx_reviews_rating ON reviews(rating);
CREATE INDEX IF NOT EXISTS idx_orders_total_amount ON orders(total_amount);
CREATE INDEX IF NOT EXISTS idx_profiles_full_name ON profiles(full_name);

-- Composite indexes for complex queries
CREATE INDEX IF NOT EXISTS idx_product_listings_status_farmer ON product_listings(status, farmer_id);
CREATE INDEX IF NOT EXISTS idx_orders_buyer_status ON orders(buyer_id, status);

-- =================================================================
-- GRANT PERMISSIONS
-- =================================================================

-- Grant necessary permissions to authenticated users
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO authenticated;

-- Grant access to views
GRANT SELECT ON farmer_dashboard_summary TO authenticated;
GRANT SELECT ON marketplace_listings TO authenticated;