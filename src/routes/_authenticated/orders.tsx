import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, useNavigate, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { useState } from "react";

import { supabase } from "@/integrations/supabase/client";
import { ordersQuery, whatsappNumber, type OrderStatus } from "@/lib/orders";

export const Route = createFileRoute("/_authenticated/orders")({
  head: () => ({
    meta: [
      { title: "الطلبات | رُوزا" },
      { name: "description", content: "متابعة طلبات الدعوات وصور التحويل وتفعيل الدعوات." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "الطلبات | رُوزا" },
      { property: "og:description", content: "متابعة طلبات الدعوات وصور التحويل وتفعيل الدعوات." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(ordersQuery),
  component: OrdersPage,
  errorComponent: OrdersError,
  notFoundComponent: () => <p dir="rtl" className="p-8 text-center">الصفحة دي مش موجودة</p>,
});

function OrdersError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <main dir="rtl" className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background p-6 text-foreground">
      <p>معرفناش نجيب الطلبات. اتأكدي من النت وجربي تاني.</p>
      <button
        type="button"
        className="rounded-md bg-primary px-4 py-2 font-semibold text-primary-foreground"
        onClick={() => {
          void router.invalidate();
          reset();
        }}
      >
        جربي تاني
      </button>
    </main>
  );
}

const STATUS_LABEL: Record<OrderStatus, string> = {
  pending: "مستني موافقتك",
  approved: "مقبول",
  rejected: "مرفوض",
};
const TABS: OrderStatus[] = ["pending", "approved", "rejected"];

function OrdersPage() {
  const { data } = useSuspenseQuery(ordersQuery);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [tab, setTab] = useState<OrderStatus>("pending");
  const [search, setSearch] = useState("");
  const [receipts, setReceipts] = useState<Record<number, string>>({});
  const [zoom, setZoom] = useState<string | null>(null);
  const [codeNote, setCodeNote] = useState("");
  const [message, setMessage] = useState("");

  const setStatus = useMutation({
    mutationFn: async (input: { id: number; status: OrderStatus }) => {
      const { error } = await supabase.rpc("admin_set_order", { p_id: input.id, p_status: input.status });
      if (error) throw error;
      return input;
    },
    onSuccess: async (input) => {
      await queryClient.invalidateQueries({ queryKey: ordersQuery.queryKey });
      setMessage(input.status === "approved" ? `اتفعّلت الدعوة R-${input.id}` : input.status === "rejected" ? `اترفض الطلب R-${input.id} واتقفلت الدعوة` : `رجع الطلب R-${input.id} للمراجعة`);
    },
    onError: () => setMessage("حصلت مشكلة والتغيير متسجلش، جربي تاني"),
  });

  const newCode = useMutation({
    mutationFn: async (note: string) => {
      const { data: code, error } = await supabase.rpc("admin_new_code", { p_note: note });
      if (error) throw error;
      return code;
    },
    onSuccess: async (code) => {
      setCodeNote("");
      await queryClient.invalidateQueries({ queryKey: ordersQuery.queryKey });
      setMessage(`اتعمل كود جديد: ${code}`);
    },
    onError: () => setMessage("حصلت مشكلة والكود متعملش، جربي تاني"),
  });

  async function toggleReceipt(id: number) {
    if (receipts[id]) {
      setReceipts((r) => {
        const next = { ...r };
        delete next[id];
        return next;
      });
      return;
    }
    const { data: row, error } = await supabase.from("invite_orders").select("receipt").eq("id", id).single();
    if (error || !row) {
      setMessage("معرفناش نجيب صورة التحويل، جربي تاني");
      return;
    }
    setReceipts((r) => ({ ...r, [id]: row.receipt }));
  }

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    await navigate({ to: "/auth", replace: true });
  }

  const header = (
    <header className="flex items-center justify-between gap-3">
      <h1 className="text-2xl font-bold">طلبات رُوزا</h1>
      <Link to="/albums" className="ms-auto rounded-md border border-border px-3 py-1.5 text-sm">
        طلبات الألبومات
      </Link>
      <button type="button" onClick={() => void signOut()} className="rounded-md border border-border px-3 py-1.5 text-sm">
        خروج
      </button>
    </header>
  );

  if (!data.isAdmin) {
    return (
      <main dir="rtl" lang="ar" className="mx-auto min-h-screen max-w-2xl bg-background p-4 text-foreground">
        {header}
        <p className="mt-10 rounded-xl border border-border bg-card p-6 text-center">
          الحساب ده مالوش صلاحية يشوف الطلبات. الصفحة دي لصاحبة الموقع بس.
        </p>
      </main>
    );
  }

  const site = window.location.origin;
  const q = search.trim();
  const qDigits = q.replace(/\D/g, "");
  const count = (s: OrderStatus) => data.orders.filter((o) => o.status === s).length;
  const shown = q
    ? data.orders.filter(
        (o) =>
          (o.name ?? "").includes(q) ||
          o.slug.includes(q.toLowerCase()) ||
          String(o.id) === qDigits ||
          (qDigits.length >= 3 && o.phone.replace(/\D/g, "").includes(qDigits)),
      )
    : data.orders.filter((o) => o.status === tab);
  const used = new Set(data.usedCodes);

  return (
    <main dir="rtl" lang="ar" className="mx-auto min-h-screen max-w-2xl bg-background p-4 pb-16 text-foreground">
      {header}
      {message ? (
        <p role="status" className="mt-4 rounded-lg border border-border bg-card px-4 py-3 text-sm font-semibold">
          {message}
        </p>
      ) : null}

      <div className="mt-5 flex gap-1 rounded-lg border border-border p-1" role="group" aria-label="حالة الطلبات">
        {TABS.map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={tab === s}
            onClick={() => setTab(s)}
            className={`flex-1 rounded-md px-2 py-2 text-sm font-semibold ${tab === s ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
          >
            {STATUS_LABEL[s]} ({count(s)})
          </button>
        ))}
      </div>
      <input
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="دوّري بالاسم أو الموبايل أو رقم الطلب"
        aria-label="بحث في الطلبات"
        className="mt-3 w-full rounded-md border border-input bg-background px-3 py-2 text-base"
      />

      <ul className="mt-4 space-y-4">
        {shown.length === 0 ? (
          <li className="rounded-xl border border-border bg-card p-6 text-center text-muted-foreground">
            {q ? "مفيش نتيجة" : tab === "pending" ? "مفيش طلبات جديدة" : "مفيش طلبات هنا"}
          </li>
        ) : null}
        {shown.map((o) => {
          const status = o.status as OrderStatus;
          const wa = whatsappNumber(o.phone);
          const codeText = `أهلاً${o.name ? ` ${o.name}` : ""} 🤍 ده كود تعديل دعوتك من رُوزا (متبعتهوش لحد):\n${o.code}\n\nللتعديل: ${site}/studio.html#e=${o.code}\nلينك الدعوة: ${site}/${o.slug}`;
          const receipt = receipts[o.id];
          return (
            <li key={o.id} className="rounded-xl border border-border bg-card p-4" data-testid={`order-${o.id}`}>
              <div className="flex items-center justify-between gap-2">
                <b dir="ltr">R-{o.id}</b>
                <span className="rounded-full border border-border px-3 py-0.5 text-xs font-semibold">{STATUS_LABEL[status]}</span>
              </div>
              <dl className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 text-sm">
                <dt className="text-muted-foreground">الاسم</dt>
                <dd>{o.name ?? "—"}</dd>
                <dt className="text-muted-foreground">الموبايل</dt>
                <dd>
                  <a className="underline" dir="ltr" href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer">{o.phone}</a>
                </dd>
                <dt className="text-muted-foreground">المبلغ</dt>
                <dd>{o.price ?? "—"}</dd>
                <dt className="text-muted-foreground">الدعوة</dt>
                <dd className="truncate">
                  <a className="underline" dir="ltr" href={`/${o.slug}`} target="_blank" rel="noopener noreferrer">{o.slug}</a>
                </dd>
                <dt className="text-muted-foreground">كود التعديل</dt>
                <dd>
                  <b dir="ltr" className="tracking-widest">{o.code}</b>{" "}
                  <a className="underline" href={`https://wa.me/${wa}?text=${encodeURIComponent(codeText)}`} target="_blank" rel="noopener noreferrer">ابعتيلها الكود</a>
                </dd>
                <dt className="text-muted-foreground">التاريخ</dt>
                <dd>{new Date(o.created_at).toLocaleString("ar-EG", { dateStyle: "medium", timeStyle: "short" })}</dd>
              </dl>
              <button type="button" onClick={() => void toggleReceipt(o.id)} className="mt-3 rounded-md border border-border px-3 py-1.5 text-sm">
                {receipt ? "اخفي صورة التحويل" : "اعرضي صورة التحويل"}
              </button>
              {receipt ? (
                <button type="button" onClick={() => setZoom(receipt)} className="mt-3 block">
                  <img src={receipt} alt={`صورة تحويل الطلب R-${o.id}`} className="max-h-72 rounded-lg border border-border" />
                </button>
              ) : null}
              <div className="mt-4 flex flex-wrap gap-2">
                {status !== "approved" ? (
                  <button
                    type="button"
                    disabled={setStatus.isPending}
                    onClick={() => setStatus.mutate({ id: o.id, status: "approved" })}
                    className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-60"
                  >
                    التحويل وصل، فعّلي الدعوة
                  </button>
                ) : null}
                {status !== "rejected" ? (
                  <button
                    type="button"
                    disabled={setStatus.isPending}
                    onClick={() => {
                      if (window.confirm("الدعوة هتتقفل عند الضيوف. متأكدة؟")) setStatus.mutate({ id: o.id, status: "rejected" });
                    }}
                    className="rounded-md border border-destructive px-4 py-2 text-sm font-semibold text-destructive disabled:opacity-60"
                  >
                    مفيش تحويل، اقفلي الدعوة
                  </button>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>

      <section className="mt-10 rounded-xl border border-border bg-card p-4">
        <h2 className="text-lg font-bold">أكواد التفعيل</h2>
        <p className="mt-1 text-sm text-muted-foreground">كود تدّيه لعميلة دفعتلك برّه الموقع، تكتبه في صفحة التصميم وتعمل دعوتها من غير صورة تحويل.</p>
        <form
          className="mt-3 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            newCode.mutate(codeNote);
          }}
        >
          <input
            value={codeNote}
            onChange={(e) => setCodeNote(e.target.value)}
            placeholder="ملاحظة (اسم العميلة مثلاً)"
            aria-label="ملاحظة الكود"
            className="min-w-0 flex-1 rounded-md border border-input bg-background px-3 py-2 text-base"
          />
          <button type="submit" disabled={newCode.isPending} className="shrink-0 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-60">
            كود جديد
          </button>
        </form>
        <ul className="mt-3 divide-y divide-border text-sm">
          {data.codes.map((c) => (
            <li key={c.code} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 py-2">
              <b dir="ltr" className="tracking-widest">{c.code}</b>
              <span className="truncate text-muted-foreground">{c.note ?? "—"}</span>
              <span className="text-xs">{used.has(c.code) ? "اتستخدم" : "لسه ما اتستخدمش"}</span>
            </li>
          ))}
        </ul>
      </section>

      {zoom ? (
        <button type="button" aria-label="اقفلي الصورة" onClick={() => setZoom(null)} className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <img src={zoom} alt="صورة التحويل مكبّرة" className="max-h-full max-w-full rounded-lg" />
        </button>
      ) : null}
    </main>
  );
}
