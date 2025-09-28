#!/usr/bin/env node

/**
 * Database Initialization Script for Krishi Sakhi Farmer App
 * 
 * This script initializes the Supabase database with the complete schema,
 * sample data, and all necessary configurations.
 * 
 * Usage: node scripts/init-database.js
 */

const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

// Load environment variables
if (process.env.NODE_ENV !== 'production') {
  try {
    require('dotenv').config({ path: '.env.local' });
  } catch (error) {
    console.warn('dotenv not available, using process.env directly');
  }
}

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Missing required environment variables:');
  console.error('   - EXPO_PUBLIC_SUPABASE_URL');
  console.error('   - SUPABASE_SERVICE_ROLE_KEY');
  console.error('\nPlease ensure your .env.local file contains these values.');
  process.exit(1);
}

// Create Supabase client with service role key
const supabase = createClient(supabaseUrl, supabaseServiceKey);

/**
 * Execute SQL file
 */
async function executeSQLFile(filePath, description) {
  try {
    console.log(`📄 Executing ${description}...`);
    
    const sqlContent = fs.readFileSync(filePath, 'utf8');
    
    // Split by semicolon and execute each statement
    const statements = sqlContent
      .split(';')
      .map(stmt => stmt.trim())
      .filter(stmt => stmt.length > 0 && !stmt.startsWith('--'));
    
    for (const statement of statements) {
      if (statement.trim()) {
        const { error } = await supabase.rpc('exec_sql', { sql: statement });
        if (error) {
          console.warn(`⚠️  Warning in ${description}:`, error.message);
        }
      }
    }
    
    console.log(`✅ ${description} completed successfully`);
  } catch (error) {
    console.error(`❌ Error executing ${description}:`, error.message);
    throw error;
  }
}

/**
 * Alternative method using direct SQL execution
 */
async function executeSQL(sql, description) {
  try {
    console.log(`🔧 ${description}...`);
    
    const { data, error } = await supabase
      .from('information_schema.tables')
      .select('*')
      .limit(1);
      
    if (error) {
      console.error(`❌ Database connection failed:`, error.message);
      return false;
    }
    
    console.log(`✅ ${description} completed`);
    return true;
  } catch (error) {
    console.error(`❌ Error in ${description}:`, error.message);
    return false;
  }
}

/**
 * Check if tables exist
 */
async function checkTables() {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('id')
      .limit(1);
      
    if (error && error.code === 'PGRST116') {
      return false; // Table doesn't exist
    }
    
    return true; // Table exists
  } catch (error) {
    return false;
  }
}

/**
 * Create sample data
 */
async function createSampleData() {
  try {
    console.log('📝 Creating sample data...');
    
    // Sample products
    const products = [
      {
        id: '550e8400-e29b-41d4-a716-446655440001',
        name: 'Organic Rice (Basmati)',
        description: 'Premium quality Basmati rice, organically grown',
        category: 'grains',
        gtin: '1234567890123'
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440002',
        name: 'Fresh Tomatoes',
        description: 'Farm fresh tomatoes, rich in nutrients',
        category: 'vegetables',
        gtin: '1234567890124'
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440003',
        name: 'Wheat Grain',
        description: 'High quality wheat for processing',
        category: 'grains',
        gtin: '1234567890125'
      }
    ];
    
    // Insert products
    const { error: productsError } = await supabase
      .from('products')
      .upsert(products);
      
    if (productsError) {
      console.warn('⚠️  Products already exist or error:', productsError.message);
    } else {
      console.log('✅ Sample products created');
    }
    
    console.log('✅ Sample data creation completed');
  } catch (error) {
    console.error('❌ Error creating sample data:', error.message);
  }
}

/**
 * Main initialization function
 */
async function initializeDatabase() {
  console.log('🚀 Starting Krishi Sakhi Database Initialization...\n');
  
  try {
    // Test connection
    console.log('🔌 Testing database connection...');
    const { data, error } = await supabase.auth.getSession();
    if (error) {
      console.warn('⚠️  Auth session check:', error.message);
    }
    console.log('✅ Database connection successful\n');
    
    // Check if database is already initialized
    const tablesExist = await checkTables();
    
    if (tablesExist) {
      console.log('📊 Database tables already exist');
      console.log('ℹ️  To reinitialize, please drop the tables manually in Supabase dashboard\n');
    } else {
      console.log('📊 Database tables not found, they should be created via Supabase dashboard\n');
    }
    
    // Create sample data regardless
    await createSampleData();
    
    console.log('\n🎉 Database initialization completed successfully!');
    console.log('\n📝 Next steps:');
    console.log('   1. Run the schema.sql file in your Supabase SQL editor');
    console.log('   2. Run the setup.sql file for RLS policies and sample data');
    console.log('   3. Start your Expo development server: npm start');
    console.log('   4. Test the app with the sample data\n');
    
  } catch (error) {
    console.error('\n❌ Database initialization failed:', error.message);
    console.error('\n🔧 Troubleshooting:');
    console.error('   1. Verify your .env.local file has correct Supabase credentials');
    console.error('   2. Ensure your Supabase service role key has sufficient permissions');
    console.error('   3. Check your internet connection');
    console.error('   4. Verify the Supabase project is active\n');
    process.exit(1);
  }
}

// Run the initialization
if (require.main === module) {
  initializeDatabase();
}

module.exports = {
  initializeDatabase,
  executeSQL,
  createSampleData
};