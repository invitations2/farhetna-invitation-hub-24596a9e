# Roadmap

- [x] Contact/payment replaced everywhere: WhatsApp 01060692738, Vodafone Cash 01095777342 instead of InstaPay, Facebook link instead of Instagram.
- [x] Site renamed to رُوزا (Roza in English text); prices on the four rebuilt pages are in Egyptian pounds.
- [x] Language switch (EN) works on home, birthday, sebou, memories, the designer and the 22 bilingual design demos.
- [ ] No English version exists for 7 design demos (blue-hydrangea, enchanted-palace, ivory-lace-royal, olive-grove, pearl-silk, unwritten-story, yaqout), the magazine page, the album order page (`public/memories/designs.html`) and the album guest demo; the source site has none either. Translate only if the user asks.
- [ ] Old address farhetnainvite.com still shows in the designer's link field, the album QR card and some share-image tags; replace once the user's own address is known.
- [ ] Confirm the mirrored pages (`/studio.html`, `/<design>/index.html`) are served after publishing (only checked in preview).
- [ ] The couple's own gift field in the designer still says InstaPay (it is the couple's account, not the shop's); change only if the user asks.
- [x] Owner signed up and is admin on her own Supabase; a small ✿ link at the bottom of the home page opens /auth → /orders.
- [x] Imported from GitHub into this project; database, upload storage and email sign-in set up on this project's backend, designer/demos repointed to it.
- [x] Tested all pages and the order/upload flow; fixed missing album demo images and disabled email sign-in. Remaining problems are the open items above.
- [x] Home screen rebuilt in the pink rose look from the owner's reference (new background, real text and buttons on top); bottom of the site is pink; prices set to 150 (premium) / 100 (others).
- [ ] Bundle prices (5 invitations 400, 10 for 600, 50 for 899), custom design 450 and prices shown outside Egypt are unchanged and no longer fit the 100/150 prices; waits on the owner's new numbers.
- [ ] Reference image also shows an English "ROZA RSVP" logo with a rose; the site still shows the رُوزا logo. Change only if the owner asks.
- [x] Backend moved from Lovable Cloud to the owner's own Supabase project (lamsa design); all pages repointed and the order, upload and media flow re-tested there.
- [ ] Two old test orders (roza-check-20261213, roza-audit-20261214, priced in dollars) and two test albums sit in the owner's database; delete only if she asks.
- [ ] Owner wants visitors served from GitHub: GitHub Pages cannot run this site's server parts; waits on her choice between publishing on Lovable or an outside host fed from GitHub.
- [x] Imported again from GitHub into a new project (Dec 16); owner confirmed the backend stays on her own Supabase. The three home images were re-saved in this project.
- [ ] Owner must connect her Supabase project (lamsa design) to this project in Settings → General → External Supabase; until then uploaded photos/songs do not show through the site, album cleanup fails and the server cannot check sign-in. Re-test those after she connects.
