import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://kdubrfmtdffawrijcrnh.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtkdWJyZm10ZGZmYXdyaWpjcm5oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg3ODc2MTAsImV4cCI6MjA3NDM2MzYxMH0.xqLQwi5k7zLwAA8OYjoOg0k_wlEWOVYVV4oRBTetl5E';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
