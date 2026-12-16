import { queryOptions } from "@tanstack/react-query";

import { supabase } from "@/integrations/supabase/client";

export type OrderStatus = "pending" | "approved" | "rejected";

// The receipt image is large, so the list leaves it out; it is fetched when the owner opens it.
export const ordersQuery = queryOptions({
  queryKey: ["owner", "orders"],
  queryFn: async () => {
    const { data: userData } = await supabase.auth.getUser();
    const userId = userData.user?.id;
    if (!userId) return { isAdmin: false, orders: [], codes: [], usedCodes: [] as string[] };
    const { data: isAdmin, error: roleError } = await supabase.rpc("has_role", { _user_id: userId, _role: "admin" });
    if (roleError) throw roleError;
    if (!isAdmin) return { isAdmin: false, orders: [], codes: [], usedCodes: [] as string[] };
    const [orders, codes, invites] = await Promise.all([
      supabase
        .from("invite_orders")
        .select("id, slug, code, name, phone, price, status, created_at")
        .order("created_at", { ascending: false })
        .limit(1000),
      supabase.from("invite_codes").select("code, note, created_at").order("created_at", { ascending: false }).limit(500),
      supabase.from("invites").select("code, slug").limit(1000),
    ]);
    if (orders.error) throw orders.error;
    if (codes.error) throw codes.error;
    if (invites.error) throw invites.error;
    return {
      isAdmin: true,
      orders: orders.data,
      codes: codes.data,
      usedCodes: invites.data.map((i) => i.code),
    };
  },
});

/** Egyptian mobile numbers as WhatsApp expects them: 010… becomes 2010… */
export function whatsappNumber(phone: string | null): string {
  const raw = phone ?? "";
  const digits = raw.replace(/\D/g, "");
  if (/^\s*(\+|00)/.test(raw)) return digits.replace(/^00/, "");
  if (/^01\d{9}$/.test(digits)) return `2${digits}`;
  if (/^20\d{10}$/.test(digits)) return digits;
  return `2${digits.replace(/^2/, "")}`;
}
