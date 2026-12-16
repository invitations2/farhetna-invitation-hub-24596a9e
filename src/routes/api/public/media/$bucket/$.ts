import { createFileRoute } from "@tanstack/react-router";

// Invitation photos, songs and guest uploads live in private storage; an invitation page shows
// one by its exact path through this route. It never lists files and serves only these two buckets.
const BUCKETS = new Set(["photos", "songs"]);
const PATH_OK = /^[A-Za-z0-9][A-Za-z0-9._\-/]{2,200}$/;

export const Route = createFileRoute("/api/public/media/$bucket/$")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const bucket = params.bucket;
        const path = params._splat ?? "";
        if (!BUCKETS.has(bucket) || !PATH_OK.test(path) || path.includes("..")) {
          return new Response("Not found", { status: 404 });
        }
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data, error } = await supabaseAdmin.storage.from(bucket).createSignedUrl(path, 3600);
        if (error || !data?.signedUrl) return new Response("Not found", { status: 404 });
        return new Response(null, {
          status: 302,
          headers: { Location: data.signedUrl, "Cache-Control": "public, max-age=3000" },
        });
      },
    },
  },
});
