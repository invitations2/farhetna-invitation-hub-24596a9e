import { createFileRoute, notFound, redirect } from "@tanstack/react-router";

// Short invitation links: /omar-malika opens that invitation in the designer's guest view.
const SLUG_OK = /^[a-z0-9][a-z0-9-]{1,38}[a-z0-9]$/;

export const Route = createFileRoute("/$slug")({
  beforeLoad: ({ params }) => {
    const slug = params.slug.toLowerCase();
    if (!SLUG_OK.test(slug)) throw notFound();
    throw redirect({ href: `/studio.html#s=${slug}` });
  },
});
