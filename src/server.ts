import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

// Hosting compresses every response at the edge. Never compress a body (gzip, brotli,
// CompressionStream) or set content-encoding here or in a server route: the body gets encoded
// twice and renders garbled.
// Short guest links like /omar-malika must open the invitation itself, without the site
// home page or the designer showing first. Redirecting at the HTTP level (before the React
// router renders anything) keeps the whole journey to a single instant redirect.
const SHORT_LINK = /^\/([a-z0-9][a-z0-9-]{1,38}[a-z0-9])$/;
// Never treat real pages, folders or files in public/ as an invitation slug.
const RESERVED_PATHS = new Set([
  "auth", "albums", "orders", "api", "studio", "public", "assets", "m", "cine",
  "birthday", "sebou", "memories", "magazine", "robots", "manifest", "site-assets",
  "new-designs.html", "guests",
]);

function shortInviteRedirect(request: Request): Response | null {
  const method = request.method.toUpperCase();
  if (method !== "GET" && method !== "HEAD") return null;
  const url = new URL(request.url);
  const match = SHORT_LINK.exec(url.pathname);
  if (!match) return null;
  const slug = match[1] ?? "";
  if (!slug || RESERVED_PATHS.has(slug)) return null;
  // Relative Location works behind proxies and keeps the browser on the same host.
  return new Response(null, {
    status: 302,
    headers: { location: `/studio.html#s=${slug}`, "cache-control": "no-store" },
  });
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const direct = shortInviteRedirect(request);
      if (direct) return direct;
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
