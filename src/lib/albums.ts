import { queryOptions } from "@tanstack/react-query";

import { supabase } from "@/integrations/supabase/client";

export type AlbumStatus = "pending" | "active" | "closed";

// The receipt image is large, so the list leaves it out; it is fetched when the owner opens it.
export const albumsQuery = queryOptions({
  queryKey: ["owner", "albums"],
  queryFn: async () => {
    const { data: userData } = await supabase.auth.getUser();
    const userId = userData.user?.id;
    if (!userId) return { isAdmin: false, albums: [] };
    const { data: isAdmin, error: roleError } = await supabase.rpc("has_role", { _user_id: userId, _role: "admin" });
    if (roleError) throw roleError;
    if (!isAdmin) return { isAdmin: false, albums: [] };
    const { data, error } = await supabase
      .from("memories_albums")
      .select("id, order_no, slug, code, groom, bride, event_date, name, phone, status, created_at")
      .order("created_at", { ascending: false })
      .limit(1000);
    if (error) throw error;
    return { isAdmin: true, albums: data };
  },
});
