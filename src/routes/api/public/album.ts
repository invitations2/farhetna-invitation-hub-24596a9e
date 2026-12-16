import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

// The couple's album dashboard holds only the album's secret code. Album files are private, so the
// dashboard asks here for short-lived links to its own files, or to delete a file it already removed.
const Body = z.object({
  code: z.string().min(8).max(16),
  action: z.enum(["sign", "remove"]),
  paths: z.array(z.string().regex(/^[a-z0-9]{6,40}\/[a-z0-9-]{36}\.[a-z0-9]{2,5}$/)).min(1).max(100),
  expiresIn: z.number().int().positive().optional(),
  download: z.string().max(200).optional(),
});

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

export const Route = createFileRoute("/api/public/album")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const parsed = Body.safeParse(await request.json().catch(() => null));
        if (!parsed.success) return json({ error: "bad_request" }, 400);
        const { code, action, paths, download } = parsed.data;
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data: album } = await supabaseAdmin
          .from("memories_albums")
          .select("id, slug, status")
          .eq("code", code.trim().toUpperCase())
          .maybeSingle();
        if (!album || album.status === "pending") return json({ error: "bad_code" }, 403);
        if (!paths.every((p) => p.startsWith(`${album.slug}/`))) return json({ error: "bad_path" }, 403);
        const bucket = supabaseAdmin.storage.from("memories");

        if (action === "remove") {
          // Only files whose entry the dashboard has already removed may be deleted.
          const { data: kept, error } = await supabaseAdmin.from("memories_items").select("path").in("path", paths);
          if (error) return json({ error: "failed" }, 500);
          if (kept.length > 0) return json({ error: "still_listed" }, 409);
          const { error: removeError } = await bucket.remove(paths);
          return removeError ? json({ error: "failed" }, 500) : json({ ok: true });
        }

        const expiresIn = Math.min(parsed.data.expiresIn ?? 3600, 6 * 3600);
        if (download && paths.length === 1) {
          const { data, error } = await bucket.createSignedUrl(paths[0]!, expiresIn, { download });
          if (error) return json({ error: "failed" }, 500);
          return json({ urls: [{ path: paths[0], url: data.signedUrl }] });
        }
        const { data, error } = await bucket.createSignedUrls(paths, expiresIn);
        if (error) return json({ error: "failed" }, 500);
        return json({ urls: data.map((d) => ({ path: d.path, url: d.signedUrl ?? null })) });
      },
    },
  },
});
