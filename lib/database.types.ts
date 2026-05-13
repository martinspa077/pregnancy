// Generated-style types for Supabase.
// Replace with output of:
//   npx supabase gen types typescript --project-id yvipzxwovcvqqasabnal > lib/database.types.ts
// when the schema stabilises.

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type ProfileRow = {
  id: string;
  name: string | null;
  baby_name: string | null;
  lmp: string | null;
  edd: string | null;
  mode: 'pregnancy' | 'cycle';
  companion_name: string;
  companion_color: string;
  palette: 'blush' | 'sage' | 'lilac' | 'clinical';
  dark: boolean;
  lang: 'es' | 'en';
  notifications_on: boolean;
  onboarding_completed: boolean;
  current_week_override: number | null;
  created_at: string;
  updated_at: string;
};

export type ProfileInsert = Partial<Omit<ProfileRow, 'id' | 'created_at' | 'updated_at'>> & {
  id: string;
};

export type ProfileUpdate = Partial<Omit<ProfileRow, 'id' | 'created_at' | 'updated_at'>>;

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: ProfileRow;
        Insert: ProfileInsert;
        Update: ProfileUpdate;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
