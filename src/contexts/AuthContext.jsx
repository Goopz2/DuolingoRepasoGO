import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { supabase, supabaseConfigured } from '../lib/supabaseClient';
import { demoMode, demoUser } from '../lib/demo';

const AuthContext = createContext(null);

function cleanAvatarBg(value) { return /^#[0-9a-fA-F]{6}$/.test(value || '') ? value.toUpperCase() : '#74A7D6'; }
function cleanEmail(value) { return String(value || '').trim().toLowerCase(); }

function metadataProfile(user) {
  if (!user) return null;
  const m = user.user_metadata || {};
  const local = user.email?.split('@')[0] || 'estudiante';
  return {
    id: user.id,
    email: user.email,
    display_name: m.display_name || m.full_name || m.name || local,
    username: m.username || local,
    avatar_key: m.avatar_key || 'lion',
    avatar_bg: cleanAvatarBg(m.avatar_bg),
    avatar_url: null
  };
}

function mergeProfile(user, row) {
  const meta = metadataProfile(user);
  if (!meta) return null;
  return {
    ...meta,
    ...(row || {}),
    display_name: row?.display_name || meta.display_name,
    username: row?.username || meta.username,
    avatar_key: row?.avatar_key || meta.avatar_key,
    avatar_bg: cleanAvatarBg(row?.avatar_bg || meta.avatar_bg),
    avatar_url: null
  };
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authEvent, setAuthEvent] = useState(null);

  async function loadProfile(user) {
    if (!user) {
      setProfile(null);
      return;
    }
    if (!supabaseConfigured) {
      setProfile(metadataProfile(user));
      return;
    }
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('id,email,display_name,username,avatar_key,avatar_bg,created_at,updated_at')
        .eq('id', user.id)
        .maybeSingle();
      if (error) throw error;
      setProfile(mergeProfile(user, data));
    } catch (error) {
      console.warn('[Repaso GO] No se pudo leer profiles; usando metadatos de Auth.', error?.message || error);
      setProfile(metadataProfile(user));
    }
  }

  useEffect(() => {
    if (demoMode) {
      setSession({ user: demoUser });
      setProfile(metadataProfile(demoUser));
      setLoading(false);
      return;
    }
    if (!supabaseConfigured) {
      setLoading(false);
      return;
    }

    let active = true;
    supabase.auth.getSession()
      .then(async ({ data, error }) => {
        if (!active) return;
        if (error) console.error('[Auth]', error.message);
        const current = data?.session ?? null;
        setSession(current);
        await loadProfile(current?.user ?? null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    const { data: listener } = supabase.auth.onAuthStateChange((event, current) => {
      setAuthEvent(event);
      setSession(current);
      loadProfile(current?.user ?? null).finally(() => setLoading(false));
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const value = useMemo(() => ({
    session,
    user: session?.user ?? null,
    profile,
    loading,
    authEvent,
    configured: supabaseConfigured,

    async signInWithPassword(email, password) {
      const normalizedEmail = cleanEmail(email);
      const { data, error } = await supabase.auth.signInWithPassword({ email: normalizedEmail, password });
      if (error) throw error;
      return data;
    },

    async signInWithGoogle() {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: `${window.location.origin}/`, queryParams: { prompt: 'select_account' } }
      });
      if (error) throw error;
    },

    async signUpWithEmail({ email, password, displayName, username, avatarKey, avatarBg }) {
      const normalizedEmail = cleanEmail(email);
      const redirect = `${window.location.origin}/`;
      const { data, error } = await supabase.auth.signUp({
        email: normalizedEmail,
        password,
        options: {
          emailRedirectTo: redirect,
          data: {
            display_name: displayName,
            full_name: displayName,
            username,
            avatar_key: avatarKey,
            avatar_bg: cleanAvatarBg(avatarBg)
          }
        }
      });
      if (error) throw error;
      const identities = data?.user?.identities;
      const existingAccount = Boolean(data?.user && !data?.session && Array.isArray(identities) && identities.length === 0);
      return { ...data, existingAccount, normalizedEmail };
    },

    async resendSignupConfirmation(email) {
      const normalizedEmail = cleanEmail(email);
      const redirect = `${window.location.origin}/`;
      const { data, error } = await supabase.auth.resend({
        type: 'signup',
        email: normalizedEmail,
        options: { emailRedirectTo: redirect }
      });
      if (error) throw error;
      return data;
    },

    async sendPasswordReset(email) {
      const redirect = `${window.location.origin}/?reset=1`;
      const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail(email), { redirectTo: redirect });
      if (error) throw error;
    },

    async updatePassword(password) {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      setAuthEvent(null);
    },

    async updateProfile(updates) {
      const user = session?.user;
      if (!user) throw new Error('No hay una sesión activa.');
      if (demoMode) {
        const next = { ...profile, ...updates };
        setProfile(next);
        return next;
      }

      const cleanName = updates.display_name?.trim();
      const cleanUsername = updates.username?.toLowerCase().replace(/[^a-z0-9._]/g, '').slice(0, 22);
      const row = {
        id: user.id,
        email: user.email,
        ...(cleanName !== undefined ? { display_name: cleanName } : {}),
        ...(cleanUsername !== undefined ? { username: cleanUsername } : {}),
        ...(updates.avatar_key !== undefined ? { avatar_key: updates.avatar_key } : {}),
        ...(updates.avatar_bg !== undefined ? { avatar_bg: cleanAvatarBg(updates.avatar_bg) } : {}),
        updated_at: new Date().toISOString()
      };

      const { data: dbProfile, error: dbError } = await supabase
        .from('profiles')
        .upsert(row, { onConflict: 'id' })
        .select('id,email,display_name,username,avatar_key,avatar_bg,created_at,updated_at')
        .single();
      if (dbError) throw dbError;

      const metadata = {};
      if (cleanName !== undefined) {
        metadata.display_name = cleanName;
        metadata.full_name = cleanName;
      }
      if (cleanUsername !== undefined) metadata.username = cleanUsername;
      if (updates.avatar_key !== undefined) metadata.avatar_key = updates.avatar_key;
      if (updates.avatar_bg !== undefined) metadata.avatar_bg = cleanAvatarBg(updates.avatar_bg);
      const { data: authData, error: authError } = await supabase.auth.updateUser({ data: metadata });
      if (authError) console.warn('[Repaso GO] El perfil se guardó, pero no se sincronizaron todos los metadatos.', authError.message);

      const next = mergeProfile(authData?.user || user, dbProfile);
      setProfile(next);
      return next;
    },

    async signOut() {
      if (demoMode) {
        sessionStorage.removeItem('repaso-go-demo');
        setSession(null);
        setProfile(null);
        return;
      }
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      setProfile(null);
    }
  }), [session, profile, loading, authEvent]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>.');
  return ctx;
}
