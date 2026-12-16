import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { useState } from "react";

import { supabase } from "@/integrations/supabase/client";
import { albumsQuery, type AlbumStatus } from "@/lib/albums";
import { whatsappNumber } from "@/lib/orders";

export const Route = createFileRoute("/_authenticated/albums")({
  head: () => ({
    meta: [
      { title: "طلبات الألبومات | رُوزا" },
      { name: "description", content: "متابعة طلبات ألبوم الذكريات وصور التحويل وتفعيل الألبومات." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "طلبات الألبومات | رُوزا" },
      { property: "og:description", content: "متابعة طلبات ألبوم الذكريات وصور التحويل وتفعيل الألبومات." },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(albumsQuery),
  component: AlbumsPage,
  errorComponent: AlbumsError,
  notFoundComponent: () => <p dir="rtl" className="p-8 text-center">الصفحة دي مش موجودة</p>,
});

function AlbumsError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <main dir="rtl" className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background p-6 text-foreground">
      <p>معرفناش نجيب طلبات الألبومات. اتأكدي من النت وجربي تاني.</p>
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

const STATUS_LABEL: Record<AlbumStatus, string> = {
  pending: "مستني موافقتك",
  active: "شغال",
  closed: "مقفول",
};
const TABS: AlbumStatus[] = ["pending", "active", "closed"];

function AlbumsPage() {
  const { data } = useSuspenseQuery(albumsQuery);
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<AlbumStatus>("pending");
  const [receipts, setReceipts] = useState<Record<string, string>>({});
  const [zoom, setZoom] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  const setStatus = useMutation({
    mutationFn: async (input: { id: string; no: number; status: AlbumStatus }) => {
      const { error } = await supabase.rpc("admin_set_album", { p_id: input.id, p_status: input.status });
      if (error) throw error;
      return input;
    },
    onSuccess: async (input) => {
      await queryClient.invalidateQueries({ queryKey: albumsQuery.queryKey });
      setMessage(input.status === "active" ? `اتفعّل الألبوم A-${input.no}` : `اتقفل الألبوم A-${input.no}`);
    },
    onError: () => setMessage("حصلت مشكلة والتغيير متسجلش، جربي تاني"),
  });

  async function toggleReceipt(id: string) {
    if (receipts[id]) {
      setReceipts((r) => {
        const next = { ...r };
        delete next[id];
        return next;
      });
      return;
    }
    const { data: row, error } = await supabase.from("memories_albums").select("receipt").eq("id", id).single();
    if (error || !row) {
      setMessage("معرفناش نجيب صورة التحويل، جربي تاني");
      return;
    }
    setReceipts((r) => ({ ...r, [id]: row.receipt }));
  }

  const header = (
    <header className="flex items-center justify-between gap-3">
      <h1 className="text-2xl font-bold">طلبات الألبومات</h1>
      <Link to="/orders" className="rounded-md border border-border px-3 py-1.5 text-sm">
        طلبات الدعوات
      </Link>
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
  const shown = data.albums.filter((a) => a.status === tab);

  return (
    <main dir="rtl" lang="ar" className="mx-auto min-h-screen max-w-2xl bg-background p-4 pb-16 text-foreground">
      {header}
      {message ? (
        <p role="status" className="mt-4 rounded-lg border border-border bg-card px-4 py-3 text-sm font-semibold">
          {message}
        </p>
      ) : null}

      <div className="mt-5 flex gap-1 rounded-lg border border-border p-1" role="group" aria-label="حالة الألبومات">
        {TABS.map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={tab === s}
            onClick={() => setTab(s)}
            className={`flex-1 rounded-md px-2 py-2 text-sm font-semibold ${tab === s ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
          >
            {STATUS_LABEL[s]} ({data.albums.filter((a) => a.status === s).length})
          </button>
        ))}
      </div>

      <ul className="mt-4 space-y-4">
        {shown.length === 0 ? (
          <li className="rounded-xl border border-border bg-card p-6 text-center text-muted-foreground">
            {tab === "pending" ? "مفيش طلبات ألبومات جديدة" : "مفيش ألبومات هنا"}
          </li>
        ) : null}
        {shown.map((a) => {
          const status = a.status as AlbumStatus;
          const wa = whatsappNumber(a.phone);
          const codeText = `أهلاً${a.name ? ` ${a.name}` : ""} 🤍 ألبوم الذكريات بتاعكم من رُوزا اتفعّل.\nالكود السري (متبعتهوش لحد):\n${a.code}\n\nلوحة الألبوم: ${site}/memories/album.html\nلينك الضيوف: ${site}/m/#${a.slug}`;
          const receipt = receipts[a.id];
          return (
            <li key={a.id} className="rounded-xl border border-border bg-card p-4" data-testid={`album-${a.order_no}`}>
              <div className="flex items-center justify-between gap-2">
                <b dir="ltr">A-{a.order_no}</b>
                <span className="rounded-full border border-border px-3 py-0.5 text-xs font-semibold">{STATUS_LABEL[status]}</span>
              </div>
              <dl className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 text-sm">
                <dt className="text-muted-foreground">العروسين</dt>
                <dd>
                  {a.groom} و{a.bride}
                </dd>
                <dt className="text-muted-foreground">تاريخ الفرح</dt>
                <dd>{new Date(`${a.event_date}T12:00:00`).toLocaleDateString("ar-EG", { dateStyle: "medium" })}</dd>
                <dt className="text-muted-foreground">الاسم</dt>
                <dd>{a.name ?? "—"}</dd>
                <dt className="text-muted-foreground">الموبايل</dt>
                <dd>
                  <a className="underline" dir="ltr" href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer">
                    {a.phone}
                  </a>
                </dd>
                <dt className="text-muted-foreground">الكود السري</dt>
                <dd>
                  <b dir="ltr" className="tracking-widest">{a.code}</b>{" "}
                  <a className="underline" href={`https://wa.me/${wa}?text=${encodeURIComponent(codeText)}`} target="_blank" rel="noopener noreferrer">
                    ابعتيلها الكود
                  </a>
                </dd>
                <dt className="text-muted-foreground">لينك الضيوف</dt>
                <dd className="truncate">
                  <a className="underline" dir="ltr" href={`/m/index.html#${a.slug}`} target="_blank" rel="noopener noreferrer">
                    /m/#{a.slug}
                  </a>
                </dd>
                <dt className="text-muted-foreground">تاريخ الطلب</dt>
                <dd>{new Date(a.created_at).toLocaleString("ar-EG", { dateStyle: "medium", timeStyle: "short" })}</dd>
              </dl>
              <button type="button" onClick={() => void toggleReceipt(a.id)} className="mt-3 rounded-md border border-border px-3 py-1.5 text-sm">
                {receipt ? "اخفي صورة التحويل" : "اعرضي صورة التحويل"}
              </button>
              {receipt ? (
                <button type="button" onClick={() => setZoom(receipt)} className="mt-3 block">
                  <img src={receipt} alt={`صورة تحويل الألبوم A-${a.order_no}`} className="max-h-72 rounded-lg border border-border" />
                </button>
              ) : null}
              <div className="mt-4 flex flex-wrap gap-2">
                {status !== "active" ? (
                  <button
                    type="button"
                    disabled={setStatus.isPending}
                    onClick={() => setStatus.mutate({ id: a.id, no: a.order_no, status: "active" })}
                    className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-60"
                  >
                    التحويل وصل، فعّلي الألبوم
                  </button>
                ) : null}
                {status !== "closed" ? (
                  <button
                    type="button"
                    disabled={setStatus.isPending}
                    onClick={() => {
                      if (window.confirm("الألبوم هيتقفل عند الضيوف. متأكدة؟")) setStatus.mutate({ id: a.id, no: a.order_no, status: "closed" });
                    }}
                    className="rounded-md border border-destructive px-4 py-2 text-sm font-semibold text-destructive disabled:opacity-60"
                  >
                    اقفلي الألبوم
                  </button>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>

      {zoom ? (
        <button type="button" aria-label="اقفلي الصورة" onClick={() => setZoom(null)} className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <img src={zoom} alt="صورة التحويل مكبّرة" className="max-h-full max-w-full rounded-lg" />
        </button>
      ) : null}
    </main>
  );
}
