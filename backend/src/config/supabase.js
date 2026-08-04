import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

// Helper to check if credentials are valid & non-placeholder
export const isSupabaseConfigured = () => {
  if (!supabaseUrl || !supabaseAnonKey) return false;
  if (supabaseUrl.includes('placeholder') || supabaseAnonKey.includes('placeholder')) return false;
  return true;
};

export const getSupabaseClient = () => {
  if (!isSupabaseConfigured()) {
    const error = new Error(
      'Supabase Authentication environment variables (SUPABASE_URL, SUPABASE_ANON_KEY) are missing or set to placeholder values. Please configure valid Supabase credentials in your backend .env file.'
    );
    error.statusCode = 500;
    error.isConfigError = true;
    throw error;
  }

  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
};
