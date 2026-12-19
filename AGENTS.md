<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->


## Imported site (farhetnainvite.com)

- Each imported page stays in its own file under `src/routes/` with its styles in `src/styles/pages/<page>.css`; do not split pages into component files. Why: the importer and later page imports rely on that layout.
- Interactive states (menu, popup, accordion, filters) are React state in the route file, applied as classes or inline styles. Why: the import bakes the captured state into utility classes, so the source site's `.on`/`.open` CSS rules alone no longer switch them.
- Only the home, birthday, sebou and memories pages are React routes. The invitation designer (`public/studio.html`), every design demo (`public/<design>/index.html`), the magazine and the album guest demo are the source site's own HTML/JS files served from `public/`; edit them as plain HTML, do not re-import them as routes. Why: each one is a small scripted app (opening animation, music, countdown, RSVP) that the page importer flattens into a dead screenshot.
- Links from React routes to those files are plain `<a href="/<design>/index.html">` with the explicit file name, never `<Link>`. Why: they are static files outside the router.
- The mirrored files keep the original owner's tracking pixel removed (`FARHETNA_PIXEL_ID` empty in `public/fa.js`, no `fbq` snippet). Why: visitors of this copy must not be reported to someone else's ad account.
- The Arabic/English switch on every page is the source site's `public/i18n.js` (a text-replacing dictionary); React pages load it through `useSiteLanguage()` called in the page component, never from `__root.tsx`, and new page text gets an English entry in that dictionary. Why: loading it before a page hydrates causes hydration errors, and one dictionary keeps React pages and the designer in step.
- Prices are written in several places that must change together: `PRICES` in `public/geo.js`, `CFG.price`/`CFG.pricePremium` and `priceOf` in `public/studio.html`, the price text in the four route files, and the number entries in `public/i18n.js`; `src/test/prices.test.ts` checks them. Why: the pages are static mirrors with no shared price source.
- Images made or uploaded for the React pages are CDN pointers in `src/assets/*.asset.json`, imported in the route file; the mirrored files under `public/` keep their own local images. Why: keeps new media out of the repository without touching the mirrored site's paths.
- The backend is the owner's own Supabase project, not Lovable Cloud; its publishable values are in `src/integrations/supabase/client.ts` and the static files under `public/`. Why: the owner moved off Cloud on purpose; do not enable Cloud or repoint without her say.
- The eight cinematic templates (`public/rose-arrival`, `cupid-balcony`, `midnight-fairytale`, `the-proposal`, `golden-majlis`, `burgundy-palace`, `sealed-chapter`, `swan-twilight`) share one engine, `public/cine/cine.js` + `cine.css`; each page only holds its colours and a `window.CINE` config (scenes and camera moves, or a `film` opening video plus a `hero` background loop stored in the template folder, captions, music). Why: one opening-film and invitation implementation instead of eight copies. They are listed on `public/new-designs.html` for review and are not yet in the designer, `inv-data.js` or the home page.
