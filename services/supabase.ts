import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://vjdxjzawgbzntgdwdigs.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZqZHhqemF3Z2J6bnRnZHdkaWdzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgwNTU5NDUsImV4cCI6MjA5MzYzMTk0NX0.uI5ldYNceS5jXeaD5qYC_pXimAHJFuvfpEG0g4FvLXA";

export const supabase = createClient(supabaseUrl, supabaseKey);