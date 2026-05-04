import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SUPABASE_URL = 'https://duvkrulayqhnsshrtegj.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR1dmtydWxheXFobnNzaHJ0ZWdqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc3NzYwMTYsImV4cCI6MjA5MzM1MjAxNn0.TjxYupDQcoZhHjCt7_aYhWUdnwIljgdNHNSqO95lEEY';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});