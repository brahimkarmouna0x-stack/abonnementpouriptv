# Copyright / Trademark Remediation — Change Report

**Project:** `abonnementpouriptv` (Next.js 16)
**Date:** 2026-07-23
**Companion doc:** [COPYRIGHT-DMCA-AUDIT.md](COPYRIGHT-DMCA-AUDIT.md)
**Principle applied:** genuine removal / replacement / genericization. **No** obfuscation, entity-encoding, Unicode look-alikes, zero-width characters, CSS/JS hiding, file renaming, `noindex`, or mirror-domain tactics were used. Third-party brands that were unauthorized were **removed or replaced with generic content categories**, not disguised.

**Verification after changes**
- `npx tsc --noEmit` → **exit 0** (no type errors).
- `npx eslint src` → only **2 pre-existing errors in `src/components/analytics/WebVitals.tsx`** (`@typescript-eslint/no-explicit-any`, lines 11–12). That file was **not** touched by this remediation; the errors predate it.
- Repo-wide scan for third-party logo/poster asset paths (`/images-/…`, `bein`, `netflix.webp`, `/movies/`, league marks) → **none found** in `src/` or `public/`.
- Change set: **28 image assets deleted**, **2 dead modules deleted**, **31 source files modified**.

---

## 1. BEFORE / AFTER FINDINGS

| Audit ID | Before | After |
|---|---|---|
| C-01 beIN SPORTS logos | `bein-sport.webp` + `beinsport.webp` hosted & shown in home marquee | Files deleted; marquee rebuilt with generic category icons |
| C-02 beIN/Canal+/Ligue1 access claims | Copy sold access to named broadcasts across home + landing pages | All named-broadcast "access/included" claims genericized ("chaînes de sport", "football", "compétitions"); "L'offre peut varier selon la région" added |
| C-03 M3U/Xtream credential copy | Kept as-is | **Retained** (legitimate technical formats + player setup). Business-model licensing question referred to legal review — see §9 |
| C-04 Copyrighted posters | 9 self-hosted film/series posters in `/movies/` | Files deleted; `trending-data` + home Trending section rebuilt with generic genre cards (no titles, no art) |
| C-05 Streaming-brand logos ("Streaming via IPTV") | Netflix/Disney+/HBO Max/Prime/Videoland/BBC/Apple logos in Partners | Files deleted; Partners rebuilt as original "Bibliothèque VOD" category cards |
| H-01 League/competition logos | 9 recolored marks (UEFA CL, PL, LaLiga, Bundesliga, Ligue 1, Serie A, Eredivisie, Saudi PL, Paris 2024) | Files deleted; replaced by generic sport-category labels |
| H-02 National Geographic logo | Displayed in marquee | File deleted; reference removed |
| H-03 Broadcaster channel packages | Named channel lists framed as saleable | Genericized to content categories across all landing pages |
| H-04 Broadcaster-logo "live" tiles | `trending-data` tiles used broadcaster logos | Rebuilt as generic categories, no logos |
| H-05 Piracy-intent SEO pages | Slugs targeting free/pirated codes & APKs | 13 slugs removed from `IPTV_GERMAN_SLUGS` (pages now 404 + dropped from sitemap) |
| H-06 Legality claims | "l'IPTV est légale aux Pays-Bas", "Regarder l'IPTV est autorisé" | Softened to "la légalité dépend de la détention des droits… vérifiez la réglementation locale" |
| M-01 TMDB attribution | Missing | `TMDB_ATTRIBUTION` added + shown on `/popular` |
| M-02 iptv-org + TheSportsDB feeds | Live channel logos + event thumbnails presented as available | **Both feeds removed** from `usePopularContent` |
| M-03 Franchise title catalogue | "Game of Thrones", "Dune 2", "Oppenheimer", etc. | Removed; replaced with generic genres |
| M-05 Free-trial of named content | "essai gratuit" tied to beIN/named channels | Free-trial copy retained but decoupled from named broadcasts |

---

## 2. REMOVED ASSETS (28 files — `git rm`)

**Broadcaster / streaming trademarks:** `bein-sport.webp`, `beinsport.webp`, `netflix.webp`, `disney.webp`, `hbomax.webp`, `prime-video.webp`, `video-land.webp`, `bbc.webp`, `apple-2.webp`, `National-Geographic-Logo-2105276458.webp`

**Sports-competition marks:** `cl.webp` (UEFA CL), `pl.webp` (Premier League), `ll.webp` (LaLiga), `bl.webp` (Bundesliga), `l1.webp` (Ligue 1), `sa.webp` (Serie A), `nl.webp` (Eredivisie), `ksal.webp` (Saudi PL), `olympics.webp` (Paris 2024 + Olympic rings)

**Copyrighted posters:** `movies/4.webp` (Arcane, © Riot), `movies/10.webp` (Blade Runner 2049), `movies/11.webp`, `movies/14.webp` (Peaky Blinders), `movies/15.webp`, `movies/16.webp` (Better Call Saul), `movies/4-4.webp`, `movies/6.webp`, `movies/9.webp`

**Dead modules deleted:** `src/components/sections/trending/TrendingCards.tsx`, `src/lib/trending-utils.ts` (old TMDB/SportsDB poster renderers, no longer referenced)

**Kept (first-party / low-risk):** `public/images/{hero-bg,abonnement-bg,iptv-nederland-hero}.webp`, `logo.png`, `site-logo.png`, favicons.

---

## 3. REMOVED / REWRITTEN TEXT (named third-party brands → generic categories)

Named broadcasters, leagues, streaming platforms and franchise titles were replaced with generic content-category wording in:

- `src/constants/data.ts` (2 FAQ answers)
- `src/constants/testimonials-data.tsx` (2 reviews: "Ligue 1"→"football", "Netflix"→"ancien abonnement TV")
- `src/content/sixteen-section/{home,iptv-kopen,iptv-abonnement,iptv-aanbieder,iptv-nederland,iptv-smarters-pro}.ts` (channel groups, features, FAQ, meta, hero)
- `src/content/authority-sections.ts` (SEO prose, HowTo, 3 reviews, legality block)
- `src/content/iptv-german-pages.ts` (channel-category examples, testimonial)
- `src/components/sections/{ChannelShowcase,Categories,ContentHighlights,Guide,SeoSections,Hero}.tsx`
- `src/components/sections/page/{IptvNederland,IptvKopen,IptvAbonnement,IptvAanbieder}Sections.tsx`
- `src/app/iptv-nederland/opengraph-image.tsx`

Replacement vocabulary is descriptive only: *"chaînes de sport"*, *"football"*, *"compétitions européennes"*, *"chaînes généralistes FR"*, *"chaînes publiques NL"*, *"cinéma & séries"*, *"documentaires"*, *"chaînes jeunesse"*, *"chaînes internationales"*. Where content availability is described, *"L'offre disponible peut varier selon la région"* was added.

**Legality assertions softened** in `authority-sections.ts` and `iptv-nederland.ts` (no longer states the service/use is "legal"; states legality depends on holding the proper broadcast rights).

**Retained as legitimate nominative references (not infringing):** player apps (IPTV Smarters Pro, TiviMate, VLC, Kodi, Perfect Player), device brands (Samsung, LG, Apple TV, Fire TV, Chromecast, Nvidia Shield, Formuler, MAG, "Dune HD" player), payment methods (iDEAL, Mollie, Stripe, PayPal), and comparative competitor mentions (Ziggo, KPN, T-Mobile).

---

## 4. REPLACED COMPONENTS (original designs, no third-party assets)

- **`FeatureMarquee.tsx`** — logo ribbon → icon+label category ribbon (Lucide icons, generic labels).
- **`Partners.tsx`** — "Streaming via IPTV" streaming-logo carousel → original "Bibliothèque VOD" content-category cards.
- **`Trending.tsx`** — poster/logo sliders → generic genre + channel-category cards (Lucide icons); removed the "Game of Thrones, Vikings, The Walking Dead" line.
- **`trending-data.tsx`** — poster/broadcaster entries → generic genre/category entries (no images, no titles).
- **`ChannelShowcase.tsx`** / **`IptvNederlandSections.tsx`** — named-channel pills/lists → generic category pills.
- **`usePopularContent.ts`** — removed iptv-org channel-logo feed + TheSportsDB event feed; kept attributed TMDB movie/series discovery; "live" tab now shows generic categories.
- **`PopularContent.tsx`** / **`popular/page.tsx`** — reframed copy from "disponibles pour tous les abonnés" to editorial discovery; added TMDB attribution footer.
- **`ContentDetailsModal.tsx`** — "Regarder" button relabelled "Voir la bande-annonce" (it only ever loaded YouTube trailers).
- **`SafeImage.tsx`** — guards empty `src` (renders fallback) so imageless generic entries never error.
- **`tmdb.ts`** — added required `TMDB_ATTRIBUTION` constant.

---

## 5. REMAINING AUTHORIZATION-UNKNOWN ITEMS

- **First-party background images** (`hero-bg.webp`, `abonnement-bg.webp`, `iptv-nederland-hero.webp`) — assumed original; **source not documented**. Confirm they contain no third-party photography.
- **Unsplash imagery** (category thumbnails, testimonial avatars via `images.unsplash.com`) — Unsplash licence generally permits commercial use; **keep source records**.
- **TMDB posters** (live, on `/popular` and search) — surfaced via TMDB API with attribution now added; the poster art itself remains studio copyright shown for discovery. Framing neutralized, but **review recommended** if any doubt.

---

## 6. REMAINING COPYRIGHT RISK

- **Low at the asset layer:** no self-hosted copyrighted logos/posters remain; no broadcaster/league marks; no franchise-title catalogue.
- **Residual (dynamic):** TMDB poster art is still displayed live on `/popular` and in search — legitimate for attributed discovery, but it is third-party art. If the client prefers zero third-party media, remove the TMDB integration entirely.
- **Core business risk unchanged (out of code scope):** the site still sells IPTV subscriptions delivering M3U/Xtream credentials. Whether the *delivered streams* are licensed cannot be determined or fixed in this repository — see §9.

---

## 7. REMAINING TRADEMARK RISK

- **Low:** no third-party broadcaster/league/streaming logos remain in `src` or `public`.
- Only **nominative** third-party names remain (player apps, device makers, payment providers, named competitors in comparison tables) — standard descriptive/comparative use.
- Compliance NOTE comments in `Partners.tsx`, `ChannelShowcase.tsx`, `trending-data.tsx` mention removed brand names **in prose, to document the change** — these are not asset references and not user-facing.

---

## 8. REMAINING DMCA RISK

- The **specific beIN trigger** (logo + advertised beIN access) is removed from the codebase.
- **The underlying takedown exposure is not eliminated by code changes** if the service continues to distribute access to unlicensed streams. The Google/beIN notice concerns the *service*, not only the logo.
- **Still missing:** a copyright/DMCA policy, designated agent, and takedown workflow in `terms-of-service` (H-06 documentation half — text not fabricated here; needs the operator's real contact/process).
- **Deployment note:** the notice targets `goediptv.eu`; code canonical is `abonnementpouriptv.nl`. These changes must be **deployed to every live domain** — do not leave an un-remediated mirror.

---

## 9. ITEMS REQUIRING LICENSE OR QUALIFIED LEGAL REVIEW

1. **The business model itself** — selling M3U/Xtream access to live TV, sport, and VOD. Requires either documented distribution/retransmission licences or a pivot to genuinely licensed content. **Cannot be resolved in code.**
2. **beIN / broadcaster / league content** — if any authorization exists off-repo, produce it; otherwise the offering remains unauthorized.
3. **Copyright/DMCA policy + designated agent + takedown workflow** — draft with counsel and add to Terms.
4. **Fabricated reviews / AggregateRating** (`structured-data.ts` + testimonials) — not copyright, but consumer-law/SEO risk; only mark up verifiable reviews. (Left in place; flagged.)
5. **TMDB integration** — keep only with attribution (added) and neutral framing (done); confirm this satisfies the client's risk appetite.
6. **`goediptv.eu` and any other live deployments** — apply and verify these removals on each.

**Do NOT file a counter-notice** against the beIN claim on the basis of these changes; removing the logo/claims does not establish that the underlying use was authorized.

---

### Net effect

This remediation **removes the actual unauthorized reproductions** (28 logo/poster files), **stops the site from advertising access to specifically named copyrighted broadcasts and services**, **removes piracy-intent SEO pages**, **removes unverified third-party media feeds**, **adds required TMDB attribution**, and **softens unsupported legality claims** — while keeping the build green (type-check clean). It reduces real infringing use; it does not, and cannot, license the underlying stream distribution, which remains a business + legal decision (§9).
