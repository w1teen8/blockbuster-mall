import { create } from "zustand";
import { persist } from "zustand/middleware";
import { isValidPhone, toE164 } from "@/lib/phone";

export interface AuthUser {
  name: string;
  phone: string; // digits only, no country code
  password: string;
}

type AuthResult = { ok: true } | { ok: false; error: string };

interface AuthState {
  users: AuthUser[];
  currentUserPhone: string | null;
  register: (name: string, phoneDigits: string, password: string) => AuthResult;
  login: (phoneDigits: string, password: string) => AuthResult;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      users: [],
      currentUserPhone: null,
      register: (name, phoneDigits, password) => {
        if (!name.trim()) return { ok: false, error: "Введіть ім'я" };
        if (!isValidPhone(phoneDigits)) return { ok: false, error: "Вкажіть коректний номер телефону" };
        if (password.length < 4) return { ok: false, error: "Пароль має містити щонайменше 4 символи" };
        if (get().users.some((u) => u.phone === phoneDigits)) {
          return { ok: false, error: "Цей номер вже зареєстровано" };
        }
        set((state) => ({
          users: [...state.users, { name: name.trim(), phone: phoneDigits, password }],
          currentUserPhone: phoneDigits,
        }));
        return { ok: true };
      },
      login: (phoneDigits, password) => {
        const user = get().users.find((u) => u.phone === phoneDigits);
        if (!user || user.password !== password) {
          return { ok: false, error: "Невірний номер телефону або пароль" };
        }
        set({ currentUserPhone: phoneDigits });
        return { ok: true };
      },
      logout: () => set({ currentUserPhone: null }),
    }),
    { name: "mall-app:auth" }
  )
);

export function useCurrentUser() {
  return useAuthStore((s) => {
    const user = s.users.find((u) => u.phone === s.currentUserPhone) ?? null;
    return user ? { ...user, phoneDisplay: toE164(user.phone) } : null;
  });
}
