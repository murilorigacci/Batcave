import { createClient } from '@supabase/supabase-js';

// Cole suas credenciais reais direto aqui dentro das aspas para testar:
const supabaseUrl = 'https://yadbaicyiaftwqhhkmfh.supabase.co';
const supabaseAnonKey =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlhZGJhaWN5aWFmdHdxaGhrbWZoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE0OTMyMjEsImV4cCI6MjA5NzA2OTIyMX0.P-YMN6mvn1Rbyg40fGNcIJMBU4JtW4qspTRMDnWYdwk';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
