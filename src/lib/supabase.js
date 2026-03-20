import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://aipleendgxihswjghhvm.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFpcGxlZW5kZ3hpaHN3amdoaHZtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQwMzMzNzYsImV4cCI6MjA4OTYwOTM3Nn0.Z3mGVDthm-eZraVAVdn4e0AsZkjZYiofzkeKcjxx7Dwhs";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);