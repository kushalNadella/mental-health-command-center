/**
 * Supabase Database Client Placeholder
 * Sprint 1 Foundation - Connection Placeholder Only
 */

export const supabaseConfig = {
  url: process.env.SUPABASE_URL || 'https://placeholder.supabase.co',
  anonKey: process.env.SUPABASE_ANON_KEY || 'placeholder_key',
  isConnected: false,
  status: 'Placeholder configured (Database logic not enabled in Sprint 1)'
};

export const getSupabaseClient = () => {
  console.log('[Supabase Placeholder] Database client called (Sprint 1 placeholder)');
  return supabaseConfig;
};
