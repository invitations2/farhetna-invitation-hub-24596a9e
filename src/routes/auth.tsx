import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";

import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "دخول المالكة | رُوزا" },
      { name: "description", content: "دخول صاحبة موقع رُوزا لمتابعة الطلبات." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "دخول المالكة | رُوزا" },
      { property: "og:description", content: "دخول صاحبة موقع رُوزا لمتابعة الطلبات." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

function messageFor(raw: string): string {
  if (raw.includes("already")) return "الإيميل ده عليه حساب، اختاري «عندي حساب»";
  if (raw.includes("Invalid login")) return "الإيميل أو الباسورد غلط";
  if (raw.toLowerCase().includes("confirm")) return "الإيميل محتاج تأكيد، افتحي الرسالة اللي وصلتك واضغطي على اللينك";
  if (raw.toLowerCase().includes("password")) return "الباسورد لازم يكون ٦ حروف أو أرقام على الأقل";
  return "حصلت مشكلة، جربي تاني";
}

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    void supabase.auth.getSession().then(({ data }) => {
      if (data.session) void navigate({ to: "/orders", replace: true });
    });
  }, [navigate]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setNote("");
    setBusy(true);
    try {
      if (mode === "up") {
        const { data, error: err } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { emailRedirectTo: `${window.location.origin}/auth` },
        });
        if (err) throw err;
        if (!data.session) {
          setNote("بعتنالك رسالة على الإيميل. افتحيها واضغطي على اللينك، وبعدين ادخلي من هنا.");
          setMode("in");
          return;
        }
      } else {
        const { error: err } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (err) throw err;
      }
      await navigate({ to: "/orders", replace: true });
    } catch (err) {
      setError(messageFor(err instanceof Error ? err.message : ""));
    } finally {
      setBusy(false);
    }
  }

  const tab = (m: "in" | "up", label: string) => (
    <button
      type="button"
      aria-pressed={mode === m}
      onClick={() => {
        setMode(m);
        setError("");
      }}
      className={`flex-1 rounded-md px-3 py-2 text-sm font-semibold transition-colors ${mode === m ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
    >
      {label}
    </button>
  );

  return (
    <main dir="rtl" lang="ar" className="flex min-h-screen items-center justify-center bg-background px-4 py-10 text-foreground">
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl border border-border bg-card p-6 shadow-sm">
        <h1 className="text-center text-2xl font-bold">رُوزا</h1>
        <p className="mt-1 text-center text-sm text-muted-foreground">صفحة متابعة الطلبات</p>
        <div className="mt-5 flex gap-1 rounded-lg border border-border p-1">
          {tab("in", "عندي حساب")}
          {tab("up", "حساب جديد")}
        </div>
        <label className="mt-5 block text-sm font-medium" htmlFor="auth-email">الإيميل</label>
        <input
          id="auth-email"
          type="email"
          dir="ltr"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-base"
        />
        <label className="mt-4 block text-sm font-medium" htmlFor="auth-password">الباسورد</label>
        <input
          id="auth-password"
          type="password"
          dir="ltr"
          required
          minLength={6}
          autoComplete={mode === "up" ? "new-password" : "current-password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-base"
        />
        {error ? <p role="alert" className="mt-3 text-sm text-destructive">{error}</p> : null}
        {note ? <p role="status" className="mt-3 text-sm text-foreground">{note}</p> : null}
        <button
          type="submit"
          disabled={busy}
          className="mt-5 w-full rounded-md bg-primary px-4 py-2.5 font-semibold text-primary-foreground disabled:opacity-60"
        >
          {busy ? "لحظة…" : mode === "up" ? "اعملي الحساب" : "دخول"}
        </button>
      </form>
    </main>
  );
}
