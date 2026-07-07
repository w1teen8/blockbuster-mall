"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Phone, Lock, User, Eye, EyeOff } from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";
import { useMall } from "@/hooks/useMall";
import { extractPhoneDigits, formatPhoneDisplay } from "@/lib/phone";

function LabeledField({
  label,
  icon: Icon,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  icon: React.ComponentType<{ size?: number; style?: React.CSSProperties }>;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-medium" style={{ color: "var(--foreground)" }}>
        {label}
      </span>
      <div
        className="flex items-center gap-2.5 rounded-[var(--radius-button)] px-4 py-3"
        style={{ background: "var(--card)", border: "1px solid var(--border)" }}
      >
        <Icon size={16} style={{ color: "var(--muted-foreground)" }} />
        <input
          {...props}
          className="w-full bg-transparent text-sm outline-none"
          style={{ color: "var(--foreground)" }}
        />
      </div>
    </label>
  );
}

function PasswordField({
  label,
  placeholder,
  value,
  onChange,
  show,
  onToggleShow,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  show: boolean;
  onToggleShow: () => void;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-medium" style={{ color: "var(--foreground)" }}>
        {label}
      </span>
      <div className="relative">
        <div
          className="flex items-center gap-2.5 rounded-[var(--radius-button)] px-4 py-3"
          style={{ background: "var(--card)", border: "1px solid var(--border)" }}
        >
          <Lock size={16} style={{ color: "var(--muted-foreground)" }} />
          <input
            type={show ? "text" : "password"}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            className="w-full bg-transparent text-sm outline-none"
            style={{ color: "var(--foreground)" }}
          />
        </div>
        <button
          type="button"
          onClick={onToggleShow}
          className="absolute right-4 top-1/2 -translate-y-1/2"
          aria-label="Показати пароль"
        >
          {show ? <EyeOff size={16} style={{ color: "var(--muted-foreground)" }} /> : <Eye size={16} style={{ color: "var(--muted-foreground)" }} />}
        </button>
      </div>
    </label>
  );
}

export function AuthScreen() {
  const { info } = useMall();
  const login = useAuthStore((s) => s.login);
  const register = useAuthStore((s) => s.register);

  const [mode, setMode] = useState<"register" | "login">("register");
  const [name, setName] = useState("");
  const [phoneDigits, setPhoneDigits] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhoneDigits(extractPhoneDigits(e.target.value));
  };

  const switchMode = (next: "register" | "login") => {
    setMode(next);
    setError(null);
  };

  const submit = () => {
    setError(null);
    const result = mode === "login" ? login(phoneDigits, password) : register(name, phoneDigits, password);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    toast.success(mode === "login" ? "З поверненням!" : `Ласкаво просимо, ${name.trim()}!`);
  };

  return (
    <div className="flex min-h-full flex-col justify-center px-6 py-10">
      <div className="mb-8 text-center">
        <p className="font-display text-3xl" style={{ color: "var(--foreground)" }}>
          {info.shortName}
        </p>
        <p className="mt-1.5 text-[13px]" style={{ color: "var(--muted-foreground)" }}>
          {info.tagline}
        </p>
      </div>

      <div className="flex gap-1 rounded-[var(--radius-button)] p-1" style={{ background: "var(--muted)" }}>
        <button
          onClick={() => switchMode("register")}
          className="flex-1 rounded-[calc(var(--radius-button)-2px)] py-2.5 text-sm font-semibold transition-colors"
          style={{ background: mode === "register" ? "var(--primary)" : "transparent", color: mode === "register" ? "var(--primary-foreground)" : "var(--foreground)" }}
        >
          Зареєструватися
        </button>
        <button
          onClick={() => switchMode("login")}
          className="flex-1 rounded-[calc(var(--radius-button)-2px)] py-2.5 text-sm font-semibold transition-colors"
          style={{ background: mode === "login" ? "var(--primary)" : "transparent", color: mode === "login" ? "var(--primary-foreground)" : "var(--foreground)" }}
        >
          Увійти
        </button>
      </div>

      <div className="mt-5 space-y-3">
        {mode === "register" && (
          <LabeledField label="Ваше ім'я" icon={User} type="text" placeholder="Ім'я" value={name} onChange={(e) => setName(e.target.value)} />
        )}
        <LabeledField
          label="Телефон"
          icon={Phone}
          type="tel"
          inputMode="numeric"
          placeholder="+380 XX XXX XX XX"
          value={formatPhoneDisplay(phoneDigits)}
          onChange={handlePhoneChange}
        />
        <PasswordField
          label="Пароль"
          placeholder={mode === "register" ? "Мінімум 4 символи" : "Пароль"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          show={showPassword}
          onToggleShow={() => setShowPassword((v) => !v)}
        />
      </div>

      {error && (
        <p className="mt-3 text-center text-[13px] font-medium" style={{ color: "var(--destructive)" }}>
          {error}
        </p>
      )}

      <button
        onClick={submit}
        className="mt-5 flex w-full items-center justify-center rounded-[var(--radius-button)] py-3.5 text-sm font-bold"
        style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
      >
        {mode === "login" ? "Увійти" : "Зареєструватися"}
      </button>

      <p className="mt-4 text-center text-[12px]" style={{ color: "var(--muted-foreground)" }}>
        Дані зберігаються лише на цьому пристрої
      </p>
    </div>
  );
}
