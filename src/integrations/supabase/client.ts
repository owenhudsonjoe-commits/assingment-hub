import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL ?? '';
const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? '';

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY);

// ---------------------------------------------------------------------------
// Local fallback store when Supabase environment variables are not configured
// ---------------------------------------------------------------------------
const LOCAL_DB_KEY = 'assignearn_local_db_v1';
const LOCAL_SESSION_KEY = 'assignearn_local_session_v1';

interface LocalDbState {
  users: Array<{
    id: string;
    email: string;
    password: string;
    name: string;
    phone: string;
    city?: string;
    referred_by?: string | null;
    created_at: string;
  }>;
  plans: Array<Record<string, unknown>>;
  profiles: Array<Record<string, unknown>>;
  user_roles: Array<Record<string, unknown>>;
  assignments: Array<Record<string, unknown>>;
  submissions: Array<Record<string, unknown>>;
  deposits: Array<Record<string, unknown>>;
  withdrawals: Array<Record<string, unknown>>;
  referrals: Array<Record<string, unknown>>;
  transactions: Array<Record<string, unknown>>;
}

const DEFAULT_PLANS = [
  { id: 'plan-1', name: 'Plan 1', deposit_amount: 0, daily_pages_min: 1, daily_pages_max: 2, daily_earning_min: 350, daily_earning_max: 700, is_active: true, created_at: '2024-01-01T00:00:00.000Z' },
  { id: 'plan-2', name: 'Plan 2', deposit_amount: 0, daily_pages_min: 4, daily_pages_max: 5, daily_earning_min: 700, daily_earning_max: 1200, is_active: true, created_at: '2024-01-01T00:00:00.000Z' },
  { id: 'plan-3', name: 'Plan 3', deposit_amount: 0, daily_pages_min: 7, daily_pages_max: 9, daily_earning_min: 1400, daily_earning_max: 2200, is_active: true, created_at: '2024-01-01T00:00:00.000Z' },
  { id: 'plan-4', name: 'Plan 4', deposit_amount: 0, daily_pages_min: 12, daily_pages_max: 15, daily_earning_min: 3000, daily_earning_max: 4500, is_active: true, created_at: '2024-01-01T00:00:00.000Z' },
  { id: 'plan-5', name: 'Plan 5', deposit_amount: 0, daily_pages_min: 20, daily_pages_max: 25, daily_earning_min: 6000, daily_earning_max: 9000, is_active: true, created_at: '2024-01-01T00:00:00.000Z' },
];

function createId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function readDb(): LocalDbState {
  const empty: LocalDbState = {
    users: [],
    plans: [...DEFAULT_PLANS],
    profiles: [],
    user_roles: [],
    assignments: [],
    submissions: [],
    deposits: [],
    withdrawals: [],
    referrals: [],
    transactions: [],
  };
  if (typeof window === 'undefined') return empty;
  try {
    const raw = localStorage.getItem(LOCAL_DB_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_DB_KEY, JSON.stringify(empty));
      return empty;
    }
    const parsed = JSON.parse(raw) as Partial<LocalDbState>;
    const plans = (parsed.plans && parsed.plans.length > 0 ? parsed.plans : [...DEFAULT_PLANS]).map((p) => ({
      ...p,
      deposit_amount: 0,
    }));
    return {
      ...empty,
      ...parsed,
      plans,
    };
  } catch {
    return empty;
  }
}

function writeDb(state: LocalDbState) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(LOCAL_DB_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

type AuthCallback = (event: string, session: unknown) => void;
const authListeners = new Set<AuthCallback>();

function getStoredSession() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(LOCAL_SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function setStoredSession(session: unknown) {
  if (typeof window === 'undefined') return;
  if (session) {
    localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(session));
  } else {
    localStorage.removeItem(LOCAL_SESSION_KEY);
  }
}

function createMockClient() {
  const buildQuery = (tableName: keyof LocalDbState) => {
    let op: 'select' | 'insert' | 'update' | 'delete' = 'select';
    let payload: Record<string, unknown> | Record<string, unknown>[] | null = null;
    let selectOpts: { count?: string; head?: boolean } | undefined;
    const filters: Array<{ col: string; val: unknown }> = [];
    let orderBy: { col: string; ascending: boolean } | null = null;
    let limitCount: number | null = null;
    let isSingle = false;

    const execute = async () => {
      const db = readDb();
      const rows = (db[tableName] as Array<Record<string, unknown>>) || [];

      if (op === 'insert' && payload) {
        const items = (Array.isArray(payload) ? payload : [payload]).map((item) => ({
          id: item.id || createId(String(tableName).slice(0, 4)),
          created_at: item.created_at || new Date().toISOString(),
          ...item,
        }));
        db[tableName] = [...rows, ...items] as never;
        writeDb(db);
        return {
          data: isSingle ? items[0] ?? null : items,
          error: null,
          count: items.length,
        };
      }

      const matches = (row: Record<string, unknown>) =>
        filters.every((f) => row[f.col] === f.val);

      if (op === 'update' && payload && !Array.isArray(payload)) {
        const updated: Array<Record<string, unknown>> = [];
        db[tableName] = rows.map((row) => {
          if (matches(row)) {
            const next = { ...row, ...payload, updated_at: new Date().toISOString() };
            updated.push(next);
            return next;
          }
          return row;
        }) as never;
        writeDb(db);
        return {
          data: isSingle ? updated[0] ?? null : updated,
          error: null,
          count: updated.length,
        };
      }

      if (op === 'delete') {
        const remaining = rows.filter((row) => !matches(row));
        db[tableName] = remaining as never;
        writeDb(db);
        return { data: null, error: null, count: rows.length - remaining.length };
      }

      let result = rows.filter(matches);
      if (orderBy) {
        const { col, ascending } = orderBy;
        result = [...result].sort((a, b) => {
          const av = a[col] as string | number;
          const bv = b[col] as string | number;
          if (av === bv) return 0;
          if (av == null) return 1;
          if (bv == null) return -1;
          return ascending ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1);
        });
      }
      if (limitCount !== null) {
        result = result.slice(0, limitCount);
      }

      if (selectOpts?.head) {
        return { data: null, error: null, count: result.length };
      }

      if (isSingle) {
        if (result.length === 0) {
          return { data: null, error: { message: 'Row not found', code: 'PGRST116' }, count: 0 };
        }
        return { data: result[0], error: null, count: result.length };
      }

      return { data: result, error: null, count: result.length };
    };

    const builder: Record<string, unknown> = {
      select(_cols?: string, opts?: { count?: string; head?: boolean }) {
        selectOpts = opts;
        return builder;
      },
      insert(data: Record<string, unknown> | Record<string, unknown>[]) {
        op = 'insert';
        payload = data;
        return builder;
      },
      update(data: Record<string, unknown>) {
        op = 'update';
        payload = data;
        return builder;
      },
      delete() {
        op = 'delete';
        return builder;
      },
      eq(col: string, val: unknown) {
        filters.push({ col, val });
        return builder;
      },
      order(col: string, opts?: { ascending?: boolean }) {
        orderBy = { col, ascending: opts?.ascending ?? true };
        return builder;
      },
      limit(n: number) {
        limitCount = n;
        return builder;
      },
      single() {
        isSingle = true;
        return builder;
      },
      maybeSingle() {
        isSingle = true;
        return builder;
      },
      then(onFulfilled?: (v: unknown) => unknown, onRejected?: (e: unknown) => unknown) {
        return execute().then(onFulfilled, onRejected);
      },
      catch(onRejected?: (e: unknown) => unknown) {
        return execute().catch(onRejected);
      },
      finally(onFinally?: () => void) {
        return execute().finally(onFinally);
      },
    };

    return builder;
  };

  return {
    from: (table: keyof LocalDbState) => buildQuery(table),
    auth: {
      onAuthStateChange(callback: AuthCallback) {
        authListeners.add(callback);
        return {
          data: {
            subscription: {
              unsubscribe: () => {
                authListeners.delete(callback);
              },
            },
          },
        };
      },
      async getSession() {
        return { data: { session: getStoredSession() }, error: null };
      },
      async signUp({ email, password, options }: { email: string; password: string; options?: { data?: Record<string, unknown> } }) {
        const db = readDb();
        const normalizedEmail = email.trim().toLowerCase();
        if (db.users.some((u) => u.email === normalizedEmail)) {
          return { data: { user: null, session: null }, error: new Error('User already registered') };
        }
        const userId = createId('user');
        const meta = options?.data || {};
        const name = String(meta.name || 'User');
        const phone = String(meta.phone || '');
        const referredBy = meta.referred_by ? String(meta.referred_by) : null;
        const createdAt = new Date().toISOString();

        db.users.push({
          id: userId,
          email: normalizedEmail,
          password,
          name,
          phone,
          city: meta.city ? String(meta.city) : undefined,
          referred_by: referredBy,
          created_at: createdAt,
        });

        const referralCode = Math.random().toString(36).substring(2, 10).toUpperCase();
        db.profiles.push({
          id: createId('prof'),
          user_id: userId,
          name,
          email: normalizedEmail,
          phone,
          balance: 0,
          referral_code: referralCode,
          referred_by: referredBy,
          first_withdraw_unlocked: false,
          withdraw_fee_paid: false,
          withdraw_fee_deposit_id: null,
          referral_bonus_given: false,
          created_at: createdAt,
        });
        writeDb(db);

        const user = {
          id: userId,
          email: normalizedEmail,
          aud: 'authenticated',
          role: 'authenticated',
          created_at: createdAt,
          app_metadata: {},
          user_metadata: meta,
        };
        const session = { access_token: 'local-token', token_type: 'bearer', user };
        setStoredSession(session);
        authListeners.forEach((cb) => cb('SIGNED_IN', session));
        return { data: { user, session }, error: null };
      },
      async signInWithPassword({ email, password }: { email: string; password: string }) {
        const db = readDb();
        const normalizedEmail = email.trim().toLowerCase();
        const existing = db.users.find((u) => u.email === normalizedEmail);
        if (!existing || existing.password !== password) {
          return { data: { user: null, session: null }, error: new Error('Invalid login credentials') };
        }
        const user = {
          id: existing.id,
          email: existing.email,
          aud: 'authenticated',
          role: 'authenticated',
          created_at: existing.created_at,
          app_metadata: {},
          user_metadata: { name: existing.name },
        };
        const session = { access_token: 'local-token', token_type: 'bearer', user };
        setStoredSession(session);
        authListeners.forEach((cb) => cb('SIGNED_IN', session));
        return { data: { user, session }, error: null };
      },
      async signOut() {
        setStoredSession(null);
        authListeners.forEach((cb) => cb('SIGNED_OUT', null));
        return { error: null };
      },
    },
    storage: {
      from(_bucket: string) {
        return {
          async upload(path: string, file: File) {
            void file;
            return { data: { path }, error: null };
          },
          getPublicUrl(path: string) {
            return { data: { publicUrl: `https://local-storage.assignearn.app/${path}` } };
          },
        };
      },
    },
    functions: {
      async invoke(name: string, opts?: { body?: Record<string, unknown> }) {
        const body = opts?.body || {};
        if (name === 'verify-payment') {
          return {
            data: { status: 'approved', message: 'Payment verified successfully!' },
            error: null,
          };
        }
        if (name === 'generate-assignment') {
          const db = readDb();
          const pageCount = Number(body.pageCount || 3);
          const planId = String(body.planId || 'plan-1');
          const userId = String(body.userId || '');
          const plan = db.plans.find((p) => p.id === planId);
          const earningAmount = planId === 'super-duper'
            ? 1900
            : plan
            ? Math.round((Number(plan.daily_earning_min) + Number(plan.daily_earning_max)) / 2)
            : pageCount * 300;
          const topics = [
            'Impact of Digital Education in Pakistan',
            'Sustainable Agriculture and Water Management',
            'Role of Youth in Modern Entrepreneurship',
            'Renewable Energy Solutions for Developing Economies',
          ];
          const topic = topics[Math.floor(Math.random() * topics.length)];
          const assignment = {
            id: createId('assign'),
            user_id: userId,
            plan_id: planId,
            deposit_id: body.depositId ? String(body.depositId) : null,
            title: `${topic} — Essay (${pageCount} Pages)`,
            topic,
            page_count: pageCount,
            earning_amount: earningAmount,
            deadline: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
            is_completed: false,
            content: `Title: ${topic}\n\nIntroduction:\n${topic} is a critical area of study in today's rapidly evolving world. Understanding its core principles helps build sustainable growth and long-term opportunities for communities across Pakistan.\n\nKey Points to Write (${pageCount} pages):\n1. Overview and current landscape.\n2. Major challenges and practical solutions.\n3. Future outlook and recommendations.\n\nConclusion:\nWith strategic investment, education, and community participation, meaningful progress can be achieved across every sector.`,
            created_at: new Date().toISOString(),
          };
          db.assignments.push(assignment);
          writeDb(db);
          return { data: { assignment }, error: null };
        }
        if (name === 'scan-assignment') {
          const db = readDb();
          const assignment = db.assignments.find((a) => a.id === body.assignmentId);
          const baseEarning = Number(assignment?.earning_amount || 500);
          const deduction = 35;
          return {
            data: {
              scan: {
                mistake_percent: 2.5,
                deduction_amount: deduction,
                final_earning: Math.max(100, baseEarning - deduction),
                accuracy_score: 97.5,
                completeness_percent: 96,
                quality_rating: 'Very Good',
                grammar_errors: 1,
                spelling_errors: 1,
                mistakes_found: ['Minor punctuation spacing on page 2'],
                summary: 'Well-structured submission with clear handwriting and complete coverage.',
              },
            },
            error: null,
          };
        }
        return { data: null, error: null };
      },
    },
  };
}

// Import the supabase client like this:
// import { supabase } from "@/integrations/supabase/client";
export const supabase = (
  isSupabaseConfigured
    ? createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
        auth: {
          storage: typeof window !== 'undefined' ? localStorage : undefined,
          persistSession: true,
          autoRefreshToken: true,
        },
      })
    : createMockClient()
) as unknown as ReturnType<typeof createClient<Database>>;