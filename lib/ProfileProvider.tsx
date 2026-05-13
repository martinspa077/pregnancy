import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import { useSession } from './SessionProvider';
import { supabase } from './supabase';

import type { ProfileRow, ProfileUpdate } from './database.types';

type ProfileContextValue = {
  profile: ProfileRow | null;
  loading: boolean;
  refresh: () => Promise<void>;
  update: (patch: ProfileUpdate) => Promise<ProfileRow | null>;
};

const ProfileContext = createContext<ProfileContextValue | null>(null);

export function ProfileProvider({ children }: { children: ReactNode }) {
  const { session } = useSession();
  const userId = session?.user?.id;
  const [profile, setProfile] = useState<ProfileRow | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchProfile = useCallback(async (id: string) => {
    setLoading(true);
    const { data, error } = await supabase.from('profiles').select('*').eq('id', id).maybeSingle();
    if (!error && data) setProfile(data);
    if (error) {
      // First-time login: the row may not exist yet if the trigger hasn't fired.
      // Insert a default row so the UI can proceed.
      const { data: inserted } = await supabase
        .from('profiles')
        .insert({ id })
        .select('*')
        .single();
      if (inserted) setProfile(inserted);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!userId) {
      setProfile(null);
      return;
    }
    void fetchProfile(userId);
  }, [userId, fetchProfile]);

  const refresh = useCallback(async () => {
    if (userId) await fetchProfile(userId);
  }, [userId, fetchProfile]);

  const update = useCallback(
    async (patch: ProfileUpdate): Promise<ProfileRow | null> => {
      if (!userId) return null;
      const { data, error } = await supabase
        .from('profiles')
        .update(patch)
        .eq('id', userId)
        .select('*')
        .single();
      if (error || !data) return null;
      setProfile(data);
      return data;
    },
    [userId],
  );

  const value = useMemo<ProfileContextValue>(
    () => ({ profile, loading, refresh, update }),
    [profile, loading, refresh, update],
  );

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
}

export function useProfile(): ProfileContextValue {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error('useProfile must be used inside ProfileProvider');
  return ctx;
}
