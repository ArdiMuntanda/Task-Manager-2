import { createClient } from "@supabase/supabase-js"

// Create a single supabase client for interacting with your database
const supabase = createClient('https://kruilgbvxhknakryjljh.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtydWlsZ2J2eGhrbmFrcnlqbGpoIiwicm9sZSI6ImFub24iLCJpYXQiOjE2OTk3NjczNTQsImV4cCI6MjAxNTM0MzM1NH0.i3KP-g35z9qI2TFysBfeByjvSe8EUopUHV05KKAUj0M'); 

export default supabase; 