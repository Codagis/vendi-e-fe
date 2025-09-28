import { createClient } from '@supabase/supabase-js';

// These would be your actual Supabase URL and anon key
const supabaseUrl = 'YOUR_SUPABASE_URL';
const supabaseAnonKey = 'YOUR_SUPABASE_ANON_KEY';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Mock functions for demonstration
export const mockSupabase = {
  from: (table: string) => ({
    select: (columns: string = '*') => ({
      order: (column: string, options?: any) => ({
        then: (callback: (result: any) => void) => {
          // Return mock data based on table
          callback({ data: [], error: null });
        }
      })
    }),
    insert: (data: any) => ({
      then: (callback: (result: any) => void) => {
        callback({ data: data, error: null });
      }
    }),
    update: (data: any) => ({
      eq: (column: string, value: any) => ({
        then: (callback: (result: any) => void) => {
          callback({ data: data, error: null });
        }
      })
    }),
    delete: () => ({
      eq: (column: string, value: any) => ({
        then: (callback: (result: any) => void) => {
          callback({ data: null, error: null });
        }
      })
    })
  })
};