"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { User as SupabaseAuthUser } from "@supabase/supabase-js";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabaseClient";

export interface SkinProfile {
  skinType: string;
  allergies: string[];
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  skinProfile: SkinProfile;
}

interface StoredAccount extends AuthUser {
  passwordHash: string;
}

export interface AuthResult {
  ok: boolean;
  error?: string;
  needsEmailVerification?: boolean;
  message?: string;
}

interface ProfileRow {
  id: string;
  full_name?: string | null;
  skin_type?: string | null;
  allergies?: string[] | null;
}

interface AuthContextValue {
  user: AuthUser | null;
  isReady: boolean;
  authProvider: "supabase" | "local";
  register: (input: {
    name: string;
    email: string;
    password: string;
  }) => Promise<AuthResult>;
  login: (input: { email: string; password: string }) => Promise<AuthResult>;
  logout: () => void;
  updateProfile: (updates: {
    name?: string;
    skinProfile?: SkinProfile;
  }) => Promise<void>;
}

const ACCOUNTS_KEY = "skintopia_accounts_v1";
const SESSION_KEY = "skintopia_session_user_id_v1";
const HASH_SALT = "skintopia-mvp-salt-2026";

async function hashPassword(password: string): Promise<string> {
  const payload = `${HASH_SALT}:${password}`;
  if (typeof crypto !== "undefined" && crypto.subtle) {
    const encoded = new TextEncoder().encode(payload);
    const digest = await crypto.subtle.digest("SHA-256", encoded);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }
  let hash = 0;
  for (let i = 0; i < payload.length; i++) {
    hash = (hash << 5) - hash + payload.charCodeAt(i);
    hash |= 0;
  }
  return `fb-${Math.abs(hash).toString(16)}`;
}

function readStoredAccounts(): StoredAccount[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(ACCOUNTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveStoredAccounts(accounts: StoredAccount[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}

function stripPassword(account: StoredAccount): AuthUser {
  return {
    id: account.id,
    name: account.name,
    email: account.email,
    createdAt: account.createdAt,
    skinProfile: account.skinProfile ?? {
      skinType: "Chưa xác định",
      allergies: [],
    },
  };
}

function translateSupabaseError(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes("invalid login credentials")) {
    return "Email hoặc mật khẩu chưa chính xác. Vui lòng thử lại.";
  }
  if (lower.includes("email not confirmed")) {
    return "Email của bạn chưa được xác nhận. Vui lòng kiểm tra hộp thư (kể cả mục Spam) và bấm link xác nhận.";
  }
  if (
    lower.includes("user already registered") ||
    lower.includes("already been registered")
  ) {
    return "Email này đã được đăng ký. Bạn hãy chuyển sang Đăng nhập nhé!";
  }
  if (lower.includes("password should be at least")) {
    return "Mật khẩu cần tối thiểu 6 ký tự.";
  }
  if (lower.includes("rate limit")) {
    return "Bạn thao tác quá nhanh, vui lòng chờ một lát rồi thử lại.";
  }
  return message || "Có lỗi xảy ra khi kết nối Supabase. Vui lòng thử lại.";
}

function mapSupabaseUser(
  sbUser: SupabaseAuthUser,
  profileRow?: ProfileRow | null
): AuthUser {
  const meta = (sbUser.user_metadata ?? {}) as {
    full_name?: string;
    skin_type?: string;
    allergies?: unknown;
  };
  const fallbackName = sbUser.email?.split("@")[0] || "Thành viên";
  const name =
    profileRow?.full_name?.trim() || meta.full_name?.trim() || fallbackName;
  const skinType =
    profileRow?.skin_type || meta.skin_type || "Chưa xác định";
  const allergies = Array.isArray(profileRow?.allergies)
    ? profileRow.allergies
    : Array.isArray(meta.allergies)
    ? meta.allergies.filter((a): a is string => typeof a === "string")
    : [];

  return {
    id: sbUser.id,
    name,
    email: sbUser.email ?? "",
    createdAt: (sbUser.created_at || new Date().toISOString()).slice(0, 10),
    skinProfile: {
      skinType,
      allergies,
    },
  };
}

async function fetchProfileRowSafe(userId: string): Promise<ProfileRow | null> {
  const supabase = getSupabaseClient();
  if (!supabase) return null;
  try {
    const { data, error } = await supabase
      .from("profiles")
      .select("id, full_name, skin_type, allergies")
      .eq("id", userId)
      .maybeSingle();
    if (error) return null;
    return (data as ProfileRow | null) ?? null;
  } catch {
    return null;
  }
}

async function upsertProfileRowSafe(authUser: AuthUser): Promise<void> {
  const supabase = getSupabaseClient();
  if (!supabase) return;
  try {
    await supabase.from("profiles").upsert(
      {
        id: authUser.id,
        full_name: authUser.name,
        skin_type: authUser.skinProfile.skinType,
        allergies: authUser.skinProfile.allergies,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "id" }
    );
  } catch {
    // Graceful fallback when SQL schema hasn't been created yet
  }
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isReady, setIsReady] = useState(false);

  const authProvider: "supabase" | "local" = isSupabaseConfigured
    ? "supabase"
    : "local";

  useEffect(() => {
    let active = true;
    const supabase = getSupabaseClient();

    if (supabase) {
      (async () => {
        try {
          const {
            data: { session },
          } = await supabase.auth.getSession();
          if (session?.user && active) {
            const profileRow = await fetchProfileRowSafe(session.user.id);
            if (active) {
              setUser(mapSupabaseUser(session.user, profileRow));
            }
          }
        } finally {
          if (active) setIsReady(true);
        }
      })();

      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((_event, session) => {
        if (!active) return;
        if (!session?.user) {
          setUser(null);
          setIsReady(true);
          return;
        }
        setUser(mapSupabaseUser(session.user));
        setIsReady(true);
        void fetchProfileRowSafe(session.user.id).then((profileRow) => {
          if (active && profileRow) {
            setUser(mapSupabaseUser(session.user, profileRow));
          }
        });
      });

      return () => {
        active = false;
        subscription.unsubscribe();
      };
    }

    // Fallback: Chế độ lưu cục bộ (khi chưa cấu hình NEXT_PUBLIC_SUPABASE_*)
    (async () => {
      let accounts = readStoredAccounts();
      const hasDemo = accounts.some((a) => a.email === "demo@skintopia.vn");
      if (!hasDemo) {
        const demoHash = await hashPassword("123456");
        const demoAccount: StoredAccount = {
          id: "user-demo-skintopia",
          name: "Thảo Nhi",
          email: "demo@skintopia.vn",
          createdAt: "2026-12-01",
          skinProfile: {
            skinType: "Da hỗn hợp thiên dầu",
            allergies: ["Hương liệu (Fragrance)"],
          },
          passwordHash: demoHash,
        };
        accounts = [demoAccount, ...accounts];
        saveStoredAccounts(accounts);
      }

      const savedSessionId = window.localStorage.getItem(SESSION_KEY);
      if (savedSessionId) {
        const found = accounts.find((a) => a.id === savedSessionId);
        if (found && active) {
          setUser(stripPassword(found));
        }
      }
      if (active) setIsReady(true);
    })();

    return () => {
      active = false;
    };
  }, []);

  const register: AuthContextValue["register"] = async ({
    name,
    email,
    password,
  }) => {
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (cleanName.length < 2) {
      return { ok: false, error: "Vui lòng nhập họ tên tối thiểu 2 ký tự." };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return { ok: false, error: "Địa chỉ email không hợp lệ." };
    }
    if (password.length < 6) {
      return { ok: false, error: "Mật khẩu cần tối thiểu 6 ký tự." };
    }

    const supabase = getSupabaseClient();
    if (supabase) {
      const { data, error } = await supabase.auth.signUp({
        email: cleanEmail,
        password,
        options: {
          data: {
            full_name: cleanName,
            skin_type: "Chưa xác định",
            allergies: [],
          },
        },
      });

      if (error) {
        return { ok: false, error: translateSupabaseError(error.message) };
      }

      if (data.user && data.session) {
        const mapped = mapSupabaseUser(data.user);
        await upsertProfileRowSafe(mapped);
        setUser(mapped);
        return { ok: true };
      }

      if (data.user && !data.session) {
        return {
          ok: true,
          needsEmailVerification: true,
          message:
            "Đăng ký thành công! Vui lòng mở email để bấm đường dẫn xác nhận tài khoản trước khi đăng nhập.",
        };
      }

      return { ok: true };
    }

    const accounts = readStoredAccounts();
    if (accounts.some((a) => a.email === cleanEmail)) {
      return {
        ok: false,
        error: "Email này đã được đăng ký. Bạn hãy chuyển sang Đăng nhập nhé!",
      };
    }

    const passwordHash = await hashPassword(password);
    const newAccount: StoredAccount = {
      id: `user-${Date.now()}`,
      name: cleanName,
      email: cleanEmail,
      createdAt: new Date().toISOString().slice(0, 10),
      skinProfile: {
        skinType: "Chưa xác định",
        allergies: [],
      },
      passwordHash,
    };

    const nextAccounts = [...accounts, newAccount];
    saveStoredAccounts(nextAccounts);
    window.localStorage.setItem(SESSION_KEY, newAccount.id);
    setUser(stripPassword(newAccount));

    return { ok: true };
  };

  const login: AuthContextValue["login"] = async ({ email, password }) => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password) {
      return { ok: false, error: "Vui lòng nhập đầy đủ email và mật khẩu." };
    }

    const supabase = getSupabaseClient();
    if (supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password,
      });

      if (error) {
        return { ok: false, error: translateSupabaseError(error.message) };
      }

      if (data.user) {
        const profileRow = await fetchProfileRowSafe(data.user.id);
        setUser(mapSupabaseUser(data.user, profileRow));
      }
      return { ok: true };
    }

    const accounts = readStoredAccounts();
    const found = accounts.find((a) => a.email === cleanEmail);
    if (!found) {
      return {
        ok: false,
        error: "Không tìm thấy tài khoản với email này. Bạn đã đăng ký chưa?",
      };
    }

    const attemptedHash = await hashPassword(password);
    if (attemptedHash !== found.passwordHash) {
      return { ok: false, error: "Mật khẩu chưa chính xác. Vui lòng thử lại." };
    }

    window.localStorage.setItem(SESSION_KEY, found.id);
    setUser(stripPassword(found));
    return { ok: true };
  };

  const logout = () => {
    const supabase = getSupabaseClient();
    if (supabase) {
      void supabase.auth.signOut();
      setUser(null);
      return;
    }

    if (typeof window !== "undefined") {
      window.localStorage.removeItem(SESSION_KEY);
    }
    setUser(null);
  };

  const updateProfile: AuthContextValue["updateProfile"] = async (updates) => {
    if (!user) return;

    const nextUser: AuthUser = {
      ...user,
      name: updates.name?.trim() || user.name,
      skinProfile: updates.skinProfile ?? user.skinProfile,
    };

    const supabase = getSupabaseClient();
    if (supabase) {
      await supabase.auth.updateUser({
        data: {
          full_name: nextUser.name,
          skin_type: nextUser.skinProfile.skinType,
          allergies: nextUser.skinProfile.allergies,
        },
      });
      await upsertProfileRowSafe(nextUser);
      setUser(nextUser);
      return;
    }

    const accounts = readStoredAccounts();
    const nextAccounts = accounts.map((acc) => {
      if (acc.id !== user.id) return acc;
      return {
        ...acc,
        name: nextUser.name,
        skinProfile: nextUser.skinProfile,
      };
    });
    saveStoredAccounts(nextAccounts);
    setUser(nextUser);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isReady,
        authProvider,
        register,
        login,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
