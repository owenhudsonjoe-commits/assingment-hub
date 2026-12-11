import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { User, Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

interface Profile {
  id: string;
  user_id: string;
  name: string;
  email: string;
  phone: string;
  balance: number;
  referral_code: string;
  referred_by: string | null;
  first_withdraw_unlocked: boolean;
  withdraw_fee_paid: boolean;
  withdraw_fee_deposit_id: string | null;
  created_at: string;
}

interface AuthContextType {
  user: User | null;
  session: Session | null;
  profile: Profile | null;
  loading: boolean;
  isAdmin: boolean;
  isDemoUser: boolean;
  signUp: (email: string, password: string, name: string, phone: string, city: string, referredBy?: string) => Promise<{ error: Error | null }>;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const DEMO_EMAIL = "jhony771@gmail.com";
const DEMO_PASSWORD = "umair.455";
const DEMO_SESSION_KEY = "assignearn_demo_session";

const DEMO_PROFILE: Profile = {
  id: "demo-user-001",
  user_id: "demo-user-001",
  name: "Jhony",
  email: DEMO_EMAIL,
  phone: "03001234567",
  balance: 76123,
  referral_code: "JHONY77",
  referred_by: null,
  first_withdraw_unlocked: true,
  withdraw_fee_paid: true,
  withdraw_fee_deposit_id: null,
  created_at: "2024-01-01T00:00:00.000Z",
};

const DEMO_USER = {
  id: "demo-user-001",
  email: DEMO_EMAIL,
  aud: "authenticated",
  role: "authenticated",
  created_at: "2024-01-01T00:00:00.000Z",
  app_metadata: {},
  user_metadata: { name: "Jhony" },
} as unknown as User;

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isDemoUser, setIsDemoUser] = useState(false);

  const fetchProfile = async (userId: string) => {
    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("user_id", userId)
      .single();

    if (data) {
      setProfile(data as Profile);
    }

    const { data: roleData } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", userId)
      .eq("role", "admin")
      .single();

    setIsAdmin(!!roleData);
  };

  const refreshProfile = async () => {
    if (isDemoUser) {
      setProfile({ ...DEMO_PROFILE });
      return;
    }
    if (user) {
      await fetchProfile(user.id);
    }
  };

  useEffect(() => {
    // Check for persisted demo session
    const demoSession = localStorage.getItem(DEMO_SESSION_KEY);
    if (demoSession === "active") {
      setUser(DEMO_USER);
      setProfile({ ...DEMO_PROFILE });
      setIsDemoUser(true);
      setLoading(false);
      return;
    }

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);

        if (session?.user) {
          setTimeout(() => {
            fetchProfile(session.user.id);
          }, 0);
        } else {
          setProfile(null);
          setIsAdmin(false);
        }
        setLoading(false);
      }
    );

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchProfile(session.user.id);
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signUp = async (email: string, password: string, name: string, phone: string, city: string, referredBy?: string) => {
    const redirectUrl = `${window.location.origin}/`;

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: redirectUrl,
        data: {
          name,
          phone,
          city,
          referred_by: referredBy || null,
        },
      },
    });

    return { error: error as Error | null };
  };

  const signIn = async (email: string, password: string) => {
    // Special demo account
    if (email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD) {
      localStorage.setItem(DEMO_SESSION_KEY, "active");
      setUser(DEMO_USER);
      setProfile({ ...DEMO_PROFILE });
      setIsDemoUser(true);
      return { error: null };
    }

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    return { error: error as Error | null };
  };

  const signOut = async () => {
    if (isDemoUser) {
      localStorage.removeItem(DEMO_SESSION_KEY);
      setUser(null);
      setProfile(null);
      setIsDemoUser(false);
      return;
    }
    await supabase.auth.signOut();
    setProfile(null);
    setIsAdmin(false);
  };

  return (
    <AuthContext.Provider value={{
      user,
      session,
      profile,
      loading,
      isAdmin,
      isDemoUser,
      signUp,
      signIn,
      signOut,
      refreshProfile,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
