# Copyright / Trademark / DMCA Compliance Audit

**Project:** `abonnementpouriptv` (Next.js 16 — "Abonnement Pour IPTV")
**Live domain (per notice):** https://goediptv.eu/ · **Canonical in code:** https://abonnementpouriptv.nl
**Audit date:** 2026-07-22
**Trigger:** Google copyright removal notice — subject *beIN Sport*, reporter *MarkScan Digital IP Pvt. Ltd.*, Google ref `8-5632000041031-1487639342`
**Scope:** Full repository (source, content, assets, SEO, config, APIs).

> This document is an internal compliance assessment. It is not legal advice. Conclusions about authorization are limited to what the repository contains; where the repo shows no license, the finding is marked **AUTHORIZATION UNKNOWN** rather than asserting illegality with certainty. Remediation is genuine compliance — remove / replace / license / document — never concealment.

---

## ================================================== 
## EXECUTIVE SUMMARY
## ================================================== 

- **Overall copyright risk score: 93 / 100**
- **Overall DMCA risk: CRITICAL**
- **Critical findings: 5**
- **High-risk findings: 6**
- **Medium-risk findings: 5**
- **Low / informational findings: 5**

**What this project is (from the code):** a commercial storefront that *sells IPTV subscriptions*. After payment (arranged over WhatsApp), the buyer is promised an **M3U playlist URL + Xtream Codes API credentials** giving access to **"31.000+ chaînes"** including named premium pay-TV and sports services — **beIN Sports, RMC Sport, Canal+, Ziggo Sport, ESPN, DAZN, Sky Sports, Fox Sports, Eurosport** — plus **live football (Ligue 1, Eredivisie, Champions League, Premier League, Serie A, Bundesliga, LaLiga), Formula 1, MotoGP, NBA** and a VOD library of current films/series. The site displays the **official beIN SPORTS logo** and the logos of those leagues and streaming brands.

**Why the notice is well-founded:** The repository contains the **exact beIN SPORTS trademark logo** (`public/images-/bein-sport.webp` + a second variant) rendered in the homepage logo marquee, and the marketing copy repeatedly advertises paid access to beIN Sports broadcasts. There is **no license, authorization, reseller agreement, or rights record anywhere in the repository**. On the evidence present, the beIN use is unauthorized.

**Immediate actions required (Phase 1):**
1. Remove the beIN SPORTS logos and all beIN/broadcaster/league logo assets from the repo and any deploy.
2. Remove marketing claims offering access to specific copyrighted broadcasts/services (beIN, Canal+, Premier League, Champions League, Ligue 1, F1, Netflix/Disney/HBO VOD, etc.).
3. Remove the self-hosted copyrighted movie/series posters.
4. Treat the underlying business model (selling access to unlicensed streams) as the root issue — cosmetic logo removal does **not** resolve it.

**Counter-notice?** **No.** Do not file a counter-notification against the beIN claim. The repository shows unauthorized use of the beIN mark and unauthorized advertising of beIN access; a counter-notice asserting authorized use would be unsupported and expose the client to further liability.

**Legal review?** **Strongly recommended — urgent.** Selling access to unlicensed live broadcasts (especially live sport / beIN) carries criminal as well as civil exposure in the EU/NL/FR. Qualified counsel should advise on the business itself, not just the website.

---

## ================================================== 
## 1. CRITICAL FINDINGS
## ================================================== 

### C-01 — Official beIN SPORTS trademark logo hosted & displayed
- **CATEGORY:** Trademark + the specific DMCA subject
- **RISK:** CRITICAL · **CONFIDENCE:** 99%
- **FILE:** `public/images-/bein-sport.webp` (50,700 B, sha1 `2452e799a0d5`) and `public/images-/beinsport.webp` (5,732 B, sha1 `30bfa4ee50cc`)
- **ROUTE / URL:** rendered on `/` (homepage) and every page including the logo marquee — `https://.../images-/bein-sport.webp`
- **LOCATION:** `src/components/ui/FeatureMarquee.tsx:4-5` (`{ name: "BeIN Sports", path: "/images-/bein-sport.webp" }`, `{ name: "BeIN Sports 2", path: "/images-/beinsport.webp" }`); also `src/constants/trending-data.tsx:135`.
- **EVIDENCE:** `bein-sport.webp` is the verbatim official beIN SPORTS wordmark (purple); `beinsport.webp` is a recolored variant of the same mark.
- **WHY IT IS A RISK:** Reproduction of a registered trademark, used commercially to promote a paid service, implying availability/affiliation. This is precisely what the MarkScan/beIN notice targets.
- **POSSIBLE RIGHTS HOLDER:** beIN Media Group LLC.
- **REQUIRED AUTHORIZATION:** A written beIN distribution/reseller licence or trademark licence naming this operator. None present.
- **RECOMMENDED ACTION:** **REMOVE** the asset and its references. Do not re-add under a renamed file.
- **PRIORITY:** P0 · **STATUS:** OPEN

### C-02 — Site advertises & sells access to beIN Sports live broadcasts
- **CATEGORY:** Copyrighted media / unauthorized distribution of broadcast
- **RISK:** CRITICAL · **CONFIDENCE:** 95%
- **FILE(S):** `src/constants/data.ts:223,228`; `src/content/sixteen-section/iptv-nederland.ts:49,61,129,189,193`; `src/components/sections/ChannelShowcase.tsx:7`.
- **ROUTE / URL:** `/`, `/iptv-nederland`, `#kanalen`, and FAQ blocks (also emitted as FAQ JSON-LD).
- **LOCATION / EVIDENCE:**
  - `data.ts:228` — *"Vous pouvez suivre le sport en direct via BeIN Sports, RMC Sport, Canal+, ESPN, Ziggo Sport … Ligue 1, … Ligue des Champions, Formule 1 … en HD et 4K."*
  - `iptv-nederland.ts:193` — *"tous les matchs de Ligue 1, d'Eredivisie et la Ligue des Champions sont inclus … Vous recevez BeIN Sports, Canal+ Sport, ESPN et Ziggo Sport sans frais supplémentaires."*
  - `iptv-nederland.ts:129` — channel list *"BeIN Sports 1-3", "RMC Sport 1-4", "Canal+ Sport", "ESPN 1-4"* etc.
- **WHY IT IS A RISK:** Offering paid access to specific licensed broadcasts you do not have rights to distribute is unauthorized communication to the public / facilitation of infringement — the substantive violation behind the logo. Removing the logo alone leaves this intact.
- **POSSIBLE RIGHTS HOLDER:** beIN Media Group, Groupe Canal+, RMC Sport/Altice, ESPN, Ziggo Sport/Liberty Global, UEFA, LFP, and other league/broadcast rightsholders.
- **REQUIRED AUTHORIZATION:** Retransmission/distribution agreements with each broadcaster or league. None present.
- **RECOMMENDED ACTION:** **REMOVE** all copy that offers access to named third-party broadcasts/services. If the business intends to continue, it must **LICENSE** legitimately or pivot to genuinely licensed content. **LAWYER REVIEW** required.
- **PRIORITY:** P0 · **STATUS:** OPEN

### C-03 — Distribution of M3U / Xtream Codes credentials for unlicensed streams
- **CATEGORY:** Streaming / content-access architecture
- **RISK:** CRITICAL · **CONFIDENCE:** 90%
- **FILE(S):** `src/constants/data.ts:193` ("URL de playlist M3U et vos identifiants Xtream Codes API"); `src/content/sixteen-section/home.ts:104`; `iptv-smarters-pro.ts:62,89,171`; `authority-sections.ts:131`; many more (44 files reference M3U/Xtream).
- **ROUTE / URL:** `/`, `/iptv-smarters-pro`, `/iptv-kopen`, `/iptv-abonnement`, `/iptv-aanbieder`, `/iptv-nederland`.
- **EVIDENCE:** Copy states buyers receive personal M3U links + Xtream Codes to stream thousands of channels; `iptv-smarters-pro.ts:89` — *"Nous testons chaque lien M3U et chaque Xtream Code avant que vous ne les receviez."*
- **WHY IT IS A RISK:** The product literally is credentialed access to an unlicensed stream aggregation. This is the core infringing act regardless of where the stream server lives (it is off-repo, delivered via email/WhatsApp).
- **POSSIBLE RIGHTS HOLDER:** All broadcasters/leagues/studios whose channels are in the playlist.
- **REQUIRED AUTHORIZATION:** Content-distribution licences for the delivered channels. None present.
- **RECOMMENDED ACTION:** **REMOVE / LICENSE.** The delivery mechanism cannot be made lawful by obfuscation; only real licensing or ceasing distribution resolves it. **LAWYER REVIEW.**
- **PRIORITY:** P0 · **STATUS:** OPEN

### C-04 — Copyrighted film/series posters self-hosted as "trending" content
- **CATEGORY:** Copyrighted images / promotional artwork
- **RISK:** CRITICAL · **CONFIDENCE:** 92%
- **FILE(S):** `public/images-/movies/{4,4-4,6,9,10,11,14,15,16}.webp`, referenced from `src/constants/trending-data.tsx:22-95`.
- **EVIDENCE (visual verification vs. code labels — note the mismatch):**
  | file | actual artwork (verified) | label in code | rights holder |
  |---|---|---|---|
  | `movies/4.webp` | **Arcane** poster — embeds *"© 2024 Riot Games, Inc."* | "John Wick: Chapter 4" | Riot Games / Netflix |
  | `movies/10.webp` | **Blade Runner 2049** theatrical poster | "Game of Thrones" | Alcon/Warner Bros/Sony |
  | `movies/14.webp` | **Peaky Blinders** poster (BBC) | "The Walking Dead" | BBC / Caryn Mandabach |
  | `movies/16.webp` | **Better Call Saul** poster | "Oppenheimer" | AMC / Sony |
  | `movies/{6,9,11,15,4-4}.webp` | copyrighted posters (not individually opened) | Stranger Things / Last of Us / Vikings / Dune 2 / Succession | various — **AUTHORIZATION UNKNOWN** |
- **WHY IT IS A RISK:** These are copyrighted promotional artworks (one carries an explicit © notice) reproduced without licence for commercial promotion. The label/art mismatch adds title trademarks of *additional* franchises to each tile.
- **POSSIBLE RIGHTS HOLDER:** Riot/Netflix, WB/Sony/Alcon, BBC, AMC/Sony, HBO, Universal, Lionsgate, etc.
- **REQUIRED AUTHORIZATION:** Press/artwork usage licence per title. None present.
- **RECOMMENDED ACTION:** **REMOVE.** If a "popular content" showcase is kept, use only self-created/licensed art or genuinely-licensed catalogue art with documented rights.
- **PRIORITY:** P0 · **STATUS:** OPEN

### C-05 — Streaming-brand logos ("Netflix / Disney+ / HBO Max / Prime Video …") sold as "Streaming via IPTV"
- **CATEGORY:** Trademark + false affiliation + inducement
- **RISK:** CRITICAL · **CONFIDENCE:** 90%
- **FILE:** `src/components/sections/Partners.tsx:3-46` (logos `netflix, apple-2, disney, hbomax, prime-video, video-land, bbc`), section heading *"Premium streaming — Séries & Films"*, each card labeled **"Streaming via IPTV"**.
- **ROUTE / URL:** `/` (Partners section).
- **EVIDENCE:** Official Netflix "N", Disney+, HBO Max, Prime Video, Videoland, BBC, Apple TV logos presented as things you get "via IPTV".
- **WHY IT IS A RISK:** (a) unlicensed reproduction of famous marks; (b) implies these services' content is delivered through the subscription — false endorsement/affiliation and inducement to infringe.
- **POSSIBLE RIGHTS HOLDER:** Netflix, Disney, Warner Bros. Discovery, Amazon, RTL Nederland, BBC, Apple.
- **REQUIRED AUTHORIZATION:** Trademark licence / partnership. None present (none exists — these are competitors, not partners).
- **RECOMMENDED ACTION:** **REMOVE** the section (logos + "Streaming via IPTV" claims).
- **PRIORITY:** P0 · **STATUS:** OPEN

---

## ================================================== 
## 2. HIGH-RISK FINDINGS
## ================================================== 

### H-01 — Sports-league trademark logos (recolored) in homepage marquee
- **CATEGORY:** Trademark · **RISK:** HIGH · **CONFIDENCE:** 95%
- **FILE:** `src/components/ui/FeatureMarquee.tsx:6-14`; assets `public/images-/{pl,cl,ll,bl,l1,sa,nl,ksal,olympics}.webp`.
- **EVIDENCE (verified):** UEFA **Champions League** starball (`cl`), **Premier League** lion (`pl`), **LaLiga** (`ll`), **Bundesliga** (`bl`), **Ligue 1** (`l1`), **Serie A** (`sa`, mislabeled "Sky Sports"), **Eredivisie** (`nl`), **Saudi Pro League** (`ksal`), **Paris 2024 Olympic** emblem incl. the **Olympic rings** (`olympics`). All recolored cyan — recoloring does not remove trademark protection.
- **WHY IT IS A RISK:** Commercial use of protected competition marks implying availability/affiliation. The Olympic rings carry heightened statutory protection (Nairobi Treaty / national Olympic-symbol laws).
- **RIGHTS HOLDERS:** UEFA, Premier League Ltd, LaLiga, DFL, LFP, Lega Serie A, Eredivisie CV, Saudi Pro League, IOC / Paris 2024.
- **REQUIRED AUTHORIZATION:** Trademark licences. None present.
- **ACTION:** **REMOVE** all league/competition logos. · **PRIORITY:** P1 · **STATUS:** OPEN

### H-02 — National Geographic logo displayed
- **CATEGORY:** Trademark · **RISK:** HIGH · **CONFIDENCE:** 95%
- **FILE:** `public/images-/National-Geographic-Logo-2105276458.webp`; `src/components/ui/FeatureMarquee.tsx:16-19`.
- **WHY:** Official NatGeo mark, commercial use, no licence. **RIGHTS HOLDER:** National Geographic / Disney.
- **ACTION:** **REMOVE.** · **PRIORITY:** P1 · **STATUS:** OPEN

### H-03 — Broadcaster/channel names advertised as saleable channel packages
- **CATEGORY:** Copyrighted media / trademark · **RISK:** HIGH · **CONFIDENCE:** 88%
- **FILE:** `src/components/sections/ChannelShowcase.tsx:1-29`; `src/content/sixteen-section/iptv-nederland.ts:127-131`.
- **EVIDENCE:** Named lists — TF1, France 2/3, M6, Canal+, BeIN Sports, RMC Sport, NPO 1, RTL 4, SBS6, Ziggo Sport, ESPN, BBC One, CNN, Discovery, National Geographic, Fox Sports, Eurosport, Sky Sports, DAZN, "+ 30.976 autres chaînes".
- **WHY:** Advertises paid retransmission of named broadcasters' channels without carriage rights. Nominative naming alone is lower risk, but here it is a **commercial offer of access**, which is not nominative fair use.
- **ACTION:** **REMOVE** the offer-of-access framing; **LAWYER REVIEW** for any retained editorial mention. · **PRIORITY:** P1 · **STATUS:** OPEN

### H-04 — Live-channel tiles reuse broadcaster logos as thumbnails
- **CATEGORY:** Trademark / copyright · **RISK:** HIGH · **CONFIDENCE:** 90%
- **FILE:** `src/constants/trending-data.tsx:97-145` — tiles "Sky Sports 1" (uses Serie A logo `sa.webp`), "BBC News" (`bbc`), "HBO Max" (`hbomax`), "Disney+" (`disney`), "BeIN Sports" (`bein-sport`), "100 NL TV" (`nl` = Eredivisie).
- **ROUTE:** `/popular` and homepage trending fallback.
- **WHY:** Same trademark assets, presented as live channels the buyer receives. Also factually wrong labels compound the brand misuse.
- **ACTION:** **REMOVE.** · **PRIORITY:** P1 · **STATUS:** OPEN

### H-05 — Programmatic-SEO pages targeting "free IPTV codes" / piracy intent
- **CATEGORY:** SEO / inducement · **RISK:** HIGH · **CONFIDENCE:** 80%
- **FILE:** `src/content/iptv-german-pages.ts` — 124 generated slugs → `/iptv-gids/*`. Examples: `comment-avoir-les-codes-iptv-gratuit`, `code-iptv-gratuit-2025`, `code-downloader-iptv-gratuit-2025`, `iptv-gratuit-sans-code`, `telecharger-iptv-gratuit`, `iptv-illegal`, `iptv-amende`, `legality-of-iptv`, `premium-iptv`, `france-iptv`.
- **WHY:** These pages target searches for free/pirated access and route them into the paid unlicensed offer — evidences intent to facilitate infringement and amplifies the site's risk profile. (Note: the fix is to remove/replace the pages, **not** to hide them with robots/noindex.)
- **ACTION:** **REMOVE / REPLACE** the piracy-intent pages; keep only genuinely informational, non-infringing content. · **PRIORITY:** P1 · **STATUS:** OPEN

### H-06 — No IP/DMCA/rights framework anywhere; "grey area / it's legal" claims
- **CATEGORY:** Legal documentation + misleading claims · **RISK:** HIGH · **CONFIDENCE:** 92%
- **FILE:** `src/app/terms-of-service/page.tsx` (no copyright, DMCA, takedown, or rightsholder-contact clause); `src/constants/data.ts:218` (*"zone grise"*); `src/content/sixteen-section/iptv-nederland.ts:197` (*"l'utilisation de l'IPTV est légale aux Pays-Bas"*).
- **WHY:** No takedown workflow, no designated agent, no licensing records — the operator cannot respond to notices compliantly and asserts legality it cannot substantiate.
- **ACTION:** Add a real copyright/DMCA policy + designated contact + takedown workflow **and** remove unsupported legality assertions. Documentation does not cure C-01…C-05 but is required. · **PRIORITY:** P1 · **STATUS:** OPEN

---

## ================================================== 
## 3. MEDIUM-RISK FINDINGS
## ================================================== 

### M-01 — TMDB API used without required attribution
- **CATEGORY:** Third-party API terms · **RISK:** MEDIUM · **CONFIDENCE:** 85%
- **FILE:** `src/lib/tmdb.ts`, `src/hooks/usePopularContent.ts`, `src/hooks/useSearchContent.ts` (live poster fetch from `image.tmdb.org`). No attribution string anywhere.
- **WHY:** TMDB terms require the notice *"This product uses the TMDB API but is not endorsed or certified by TMDB"* + logo. Missing = terms breach. (TMDB poster art is also studio copyright, surfaced live.)
- **ACTION:** Add TMDB attribution, or **REMOVE** the TMDB integration. · **PRIORITY:** P2 · **STATUS:** OPEN

### M-02 — Live third-party data pulled from iptv-org & TheSportsDB
- **CATEGORY:** Third-party data / channel logos · **RISK:** MEDIUM · **CONFIDENCE:** 80%
- **FILE:** `src/hooks/usePopularContent.ts:109` (`iptv-org.github.io/api/logos.json` — 500 channel logos rendered as "Live TV") and `:113` (`thesportsdb.com` event thumbnails).
- **WHY:** Renders third-party channel logos and event images as available live content; licensing of those logos/thumbnails is unverified and again frames unlicensed channels as saleable.
- **ACTION:** **REVIEW / REMOVE**; verify each source's licence before any reuse. · **PRIORITY:** P2 · **STATUS:** AUTHORIZATION UNKNOWN

### M-03 — Title trademarks of third-party works used as catalogue copy
- **CATEGORY:** Trademark / passing-off · **RISK:** MEDIUM · **CONFIDENCE:** 75%
- **FILE:** `src/constants/trending-data.tsx` — "Game of Thrones", "Dune: Part Two", "Oppenheimer", "John Wick: Chapter 4", "Stranger Things", "The Last of Us", "Succession", "Vikings", "The Walking Dead".
- **WHY:** Uses franchise titles to advertise availability of that content within the subscription — implies distribution rights not held.
- **ACTION:** **REMOVE / REPLACE** with generic or licensed catalogue. · **PRIORITY:** P2 · **STATUS:** OPEN

### M-04 — Fabricated reviews / ratings emitted as Product schema
- **CATEGORY:** Structured data / consumer-law (adjacent) · **RISK:** MEDIUM · **CONFIDENCE:** 70%
- **FILE:** `src/lib/structured-data.ts:124-172` (`productReviewSchema` with `aggregateRating`), fed by static testimonials (`src/content/authority-sections.ts:534`, `src/constants/testimonials-data.tsx`).
- **WHY:** Not copyright, but AggregateRating rich-results from non-verifiable reviews risk Google structured-data penalties and consumer-protection/misleading-practice exposure; flagged because it compounds regulatory risk on an already high-risk site.
- **ACTION:** **REVIEW** — only mark up genuine, verifiable reviews. · **PRIORITY:** P2 · **STATUS:** OPEN

### M-05 — "Essai gratuit" (free trial) of unlicensed content
- **CATEGORY:** Copyrighted media · **RISK:** MEDIUM · **CONFIDENCE:** 78%
- **FILE:** `src/constants/data.ts:198`; `src/content/sixteen-section/iptv-nederland.ts:28`.
- **WHY:** A free trial still distributes access to the same unlicensed streams; "free" does not remove infringement.
- **ACTION:** **REMOVE** with the underlying offer (folds into C-02/C-03). · **PRIORITY:** P2 · **STATUS:** OPEN

---

## ================================================== 
## 4. LOW / INFORMATIONAL FINDINGS
## ================================================== 

- **L-01 (INFO)** — Domain mismatch: notice targets `goediptv.eu`; code canonical is `abonnementpouriptv.nl` (`src/lib/seo.ts:6`). Indicates the same codebase is deployed on multiple domains. Mirror/rotation across domains is **not** a remediation and would aggravate liability. Confirm all live deployments and remediate every one.
- **L-02 (INFO)** — `robots.ts` disallows `/api/`, `/admin/`, `/private/` and blocks SEO crawlers. Fine as-is, **but** do not use robots/noindex to hide infringing pages (H-05) — remove the content instead.
- **L-03 (LOW)** — Unsplash hero/category images (`src/constants/data.ts:87-119`, `next.config.ts` remote patterns) — Unsplash licence generally permits commercial use; keep source records. Low risk.
- **L-04 (INFO)** — Site logos `public/images/logo.png`, `site-logo.png`, favicons — appear first-party; confirm they contain no third-party marks. Low risk if original.
- **L-05 (INFO)** — Legal pages exist (privacy, terms, cookie) but omit copyright/DMCA/AUP/refund specifics (see H-06). Payment providers named (Mollie/iDEAL, `iptv-nederland.ts:172`) — verify those relationships actually exist (unverified in repo).

---

## ================================================== 
## 5. COMPLETE COPYRIGHTED-ASSET INVENTORY
## ================================================== 

| Asset | Path | Type | Possible Rights Holder | License Evidence | Risk | Action |
|---|---|---|---|---|---|---|
| beIN SPORTS logo | `public/images-/bein-sport.webp` | Trademark logo | beIN Media Group | None | CRITICAL | REMOVE |
| beIN SPORTS logo (variant) | `public/images-/beinsport.webp` | Trademark logo | beIN Media Group | None | CRITICAL | REMOVE |
| Netflix "N" | `public/images-/netflix.webp` | Trademark logo | Netflix | None | CRITICAL | REMOVE |
| Disney+ | `public/images-/disney.webp` | Trademark logo | Disney | None | HIGH | REMOVE |
| HBO Max | `public/images-/hbomax.webp` | Trademark logo | Warner Bros. Discovery | None | HIGH | REMOVE |
| Prime Video | `public/images-/prime-video.webp` | Trademark logo | Amazon | None | HIGH | REMOVE |
| Videoland | `public/images-/video-land.webp` | Trademark logo | RTL Nederland | None | HIGH | REMOVE |
| BBC | `public/images-/bbc.webp` | Trademark logo | BBC | None | HIGH | REMOVE |
| Apple TV | `public/images-/apple-2.webp` | Trademark logo | Apple | None | HIGH | REMOVE |
| National Geographic | `public/images-/National-Geographic-Logo-2105276458.webp` | Trademark logo | NatGeo / Disney | None | HIGH | REMOVE |
| UEFA Champions League | `public/images-/cl.webp` | Competition mark | UEFA | None | HIGH | REMOVE |
| Premier League | `public/images-/pl.webp` | Competition mark | Premier League Ltd | None | HIGH | REMOVE |
| LaLiga | `public/images-/ll.webp` | Competition mark | LaLiga | None | HIGH | REMOVE |
| Bundesliga | `public/images-/bl.webp` | Competition mark | DFL | None | HIGH | REMOVE |
| Ligue 1 | `public/images-/l1.webp` | Competition mark | LFP | None | HIGH | REMOVE |
| Serie A (labeled "Sky Sports") | `public/images-/sa.webp` | Competition mark | Lega Serie A | None | HIGH | REMOVE |
| Eredivisie | `public/images-/nl.webp` | Competition mark | Eredivisie CV | None | HIGH | REMOVE |
| Saudi Pro League | `public/images-/ksal.webp` | Competition mark | SPL | None | HIGH | REMOVE |
| Paris 2024 + Olympic rings | `public/images-/olympics.webp` | Protected emblem | IOC / Paris 2024 | None | HIGH | REMOVE |
| Arcane poster (© Riot) | `public/images-/movies/4.webp` | Film/series artwork | Riot / Netflix | None | CRITICAL | REMOVE |
| Blade Runner 2049 poster | `public/images-/movies/10.webp` | Film artwork | Alcon/WB/Sony | None | CRITICAL | REMOVE |
| Peaky Blinders poster | `public/images-/movies/14.webp` | Series artwork | BBC | None | CRITICAL | REMOVE |
| Better Call Saul poster | `public/images-/movies/16.webp` | Series artwork | AMC/Sony | None | CRITICAL | REMOVE |
| Posters (unverified art) | `public/images-/movies/{6,9,11,15,4-4}.webp` | Film/series artwork | Various | None | HIGH | REMOVE (AUTH UNKNOWN) |
| TMDB live posters | via `image.tmdb.org` (runtime) | Film/series artwork | Studios / TMDB | No attribution | MEDIUM | ATTRIBUTE or REMOVE |
| iptv-org channel logos | `iptv-org.github.io/api/logos.json` (runtime) | Channel logos | Various broadcasters | Unverified | MEDIUM | REVIEW/REMOVE |
| TheSportsDB thumbnails | `thesportsdb.com` (runtime) | Event images | Various | Unverified | MEDIUM | REVIEW/REMOVE |
| Unsplash imagery | `images.unsplash.com` (runtime) | Stock photo | Unsplash contributors | Unsplash licence | LOW | KEEP + record |

---

## ================================================== 
## 6. BRAND AND TRADEMARK INVENTORY
## ================================================== 

| Brand | Location | Usage | Commercial Use? | Affiliation Risk | Authorization | Action |
|---|---|---|---|---|---|---|
| beIN Sports | `FeatureMarquee.tsx:4-5`, `trending-data.tsx:135`, copy in `data.ts`, `iptv-nederland.ts` | Logo + offer of access | Yes | High (implies availability/affiliation) | None | REMOVE |
| Canal+ / RMC Sport | `data.ts:223,228`, `iptv-nederland.ts:61,129` | Named channel offer | Yes | High | None | REMOVE |
| Ziggo Sport / ESPN / DAZN / Fox / Sky / Eurosport | `ChannelShowcase.tsx`, `iptv-nederland.ts:129` | Named channel offer | Yes | High | None | REMOVE |
| Netflix / Disney+ / HBO Max / Prime Video / Videoland / Apple TV / BBC | `Partners.tsx`, `trending-data.tsx` | Logo + "Streaming via IPTV" | Yes | Critical (false partnership) | None | REMOVE |
| UEFA CL / Premier League / LaLiga / Bundesliga / Ligue 1 / Serie A / Eredivisie / Saudi PL | `FeatureMarquee.tsx:6-14` | Recolored logos | Yes | High | None | REMOVE |
| Paris 2024 / Olympic rings | `FeatureMarquee.tsx:13` | Recolored emblem | Yes | High (statutory protection) | None | REMOVE |
| National Geographic | `FeatureMarquee.tsx:16` | Logo | Yes | High | None | REMOVE |
| IPTV Smarters Pro / TiviMate / VLC / Kodi | `iptv-smarters-pro.ts`, `iptv-nederland.ts:116` | Named as compatible players | Yes | Low–Med (nominative, plausible) | n/a | REVIEW (keep nominative only) |
| TF1 / France 2-3 / M6 / NPO / RTL / SBS6 | copy across pages | Named channel offer | Yes | High | None | REMOVE offer framing |
| TMDB | `lib/tmdb.ts` | API + posters | Yes | Med (missing attribution) | Terms unmet | ATTRIBUTE or REMOVE |

---

## ================================================== 
## 7. MEDIA / STREAMING ARCHITECTURE REVIEW
## ================================================== 

- **How media enters the system:** The **Next.js app itself does not host, proxy, relay, or transcode any stream.** There are no m3u8/HLS/DASH/RTMP endpoints, no proxy routes, no manifest/segment handling in code. Only two API routes exist: `GET /api/phone-number` (returns a support phone from Supabase) and `POST /api/revalidate` (cache-tag invalidation, bearer-protected). Both are benign.
- **What the system actually does:** It is a **marketing + sales front-end** for an off-platform IPTV service. The "product" (M3U link + Xtream Codes) is delivered **outside the repo**, over **WhatsApp/email** — the `PurchaseModal` (`src/components/sections/pricing/PurchaseModal.tsx`) hands the buyer to WhatsApp to complete the order; credentials are sent manually.
- **How content is displayed:** Poster/logo art is either **self-hosted** (`public/images-/…`, the copyrighted assets above) or **fetched live** from TMDB, iptv-org, and TheSportsDB (client-side, `usePopularContent`/`useSearchContent`).
- **Redistribution / access-bypass:** No technical DRM/geo bypass exists **in the repo**. The infringement is **commercial (the offer + the credentials), not architectural.** This matters for remediation: there is no server code to "turn off" — compliance requires removing the **offer, the brand assets, and the credential distribution**, and/or licensing the content.
- **Could it facilitate unauthorized access?** Yes — the site's purpose is to sell access to an unlicensed channel aggregation. That is the substantive violation; the beIN logo is one visible symptom.

---

## ================================================== 
## 8. URL AND SEO RISK MAP
## ================================================== 

Routes that advertise protected content, use protected brands, or route piracy-intent traffic into the paid offer:

| Route | Risk driver |
|---|---|
| `/` (home) | beIN + league + streaming logos (FeatureMarquee, Partners, ChannelShowcase, trending); FAQ JSON-LD naming beIN/Canal+/Ligue 1 |
| `/iptv-nederland` | Explicit "BeIN Sports / Ligue 1 / Champions League inclus"; OG image |
| `/iptv-kopen`, `/iptv-abonnement`, `/iptv-aanbieder` | Sell M3U/Xtream access; sport claims |
| `/iptv-smarters-pro` | Pre-tested M3U/Xtream credential delivery copy |
| `/popular` | TMDB posters + broadcaster-logo "live" tiles |
| `/iptv-gids/*` (124 generated pages) | Programmatic SEO incl. `comment-avoir-les-codes-iptv-gratuit`, `code-iptv-gratuit-2025`, `iptv-gratuit-sans-code`, `telecharger-iptv-gratuit`, `iptv-illegal`, `iptv-amende`, `premium-iptv`, `france-iptv` |
| `sitemap.xml` / `robots.txt` | `src/app/sitemap.ts` lists money pages + vault pages at priority 0.8–1.0 |

**Rule applied:** remediation is **content removal/replacement**, not `noindex`/`robots` suppression. Do not create mirror domains or rotate URLs (see L-01, `goediptv.eu` vs `abonnementpouriptv.nl`).

---

## ================================================== 
## 9. REQUIRED REMEDIATION PLAN
## ================================================== 

**PHASE 1 — IMMEDIATE (do now)**
1. Delete beIN assets `public/images-/bein-sport.webp`, `beinsport.webp` and all references (`FeatureMarquee.tsx:4-5`, `trending-data.tsx:135`).
2. Delete all league/competition logos + National Geographic (`FeatureMarquee.tsx:6-20`) and the streaming-brand logos + Partners section (`Partners.tsx`).
3. Delete self-hosted posters `public/images-/movies/*` and their references (`trending-data.tsx`).
4. Remove marketing copy offering access to named broadcasts/services (beIN, Canal+, RMC, Ziggo, ESPN, DAZN, Sky, Fox, Eurosport, Ligue 1, Champions League, Premier League, F1) across `data.ts`, `iptv-nederland.ts`, `ChannelShowcase.tsx`, and `sixteen-section/*`.
5. Preserve evidence of the notice; do **not** file a beIN counter-notice.

**PHASE 2 — HIGH PRIORITY (before any further marketing/indexing)**
6. Remove/replace piracy-intent `/iptv-gids/*` pages (H-05); keep only genuinely informational content.
7. Remove broadcaster-logo "live" tiles + title-trademark catalogue (`trending-data.tsx`).
8. Add TMDB attribution or remove TMDB; review iptv-org/TheSportsDB usage (M-01, M-02).
9. Remove unsupported legality claims ("zone grise", "l'IPTV est légale").
10. Confirm every live deployment (esp. `goediptv.eu`) and apply the same removals to each.

**PHASE 3 — STRUCTURAL**
11. Decide the business direction with counsel: (a) obtain genuine distribution licences and document them, or (b) pivot to lawful, licensed/first-party content only. Cosmetic changes are not an option.
12. Add a real copyright/DMCA policy, designated agent/contact, and takedown workflow to Terms.
13. Remove fabricated AggregateRating markup unless reviews are verifiable.

**PHASE 4 — LONG-TERM COMPLIANCE**
14. Maintain an auditable license/asset register (source + rights + proof per asset).
15. Pre-publication review gate for any new brand/media asset or channel claim.
16. Periodic re-audit; monitor for new takedown notices with a documented response SLA.

---

## ================================================== 
## 10. COPYRIGHT COMPLIANCE CHECKLIST
## ================================================== 

- [ ] Every media asset has a documented source — **FAIL** (no records; posters/logos unlicensed)
- [ ] Every commercial asset has licensing evidence — **FAIL**
- [ ] Every third-party logo has a legitimate basis for use — **FAIL** (beIN, leagues, streamers, NatGeo)
- [ ] No unauthorized broadcasts are hosted or relayed — **N/A in-repo / FAIL commercially** (offer of access)
- [ ] No unauthorized stream URLs are distributed — **FAIL** (M3U/Xtream credentials sold)
- [ ] No unlicensed IPTV content is sold or provided — **FAIL**
- [ ] No misleading affiliation claims exist — **FAIL** ("Streaming via IPTV" on Netflix/Disney/etc.)
- [ ] Third-party APIs used per their terms — **FAIL** (TMDB attribution missing)
- [ ] Old URLs and hidden routes reviewed — **PARTIAL** (124 vault pages + `goediptv.eu` mirror need review)
- [ ] Copyright complaints have a documented response workflow — **FAIL** (none in Terms)
- [ ] Licensing records stored and auditable — **FAIL** (none exist)
- [ ] Future content submissions reviewed before publication — **FAIL** (no gate)

---

## ================================================== 
## 11. FINAL COMPLIANCE VERDICT
## ================================================== 

**D. CRITICAL RISK.**

The project is a commercial operation whose core function is selling access to an aggregation of live TV channels, premium sports (including beIN Sports), and VOD films/series for which the repository contains **no licence, authorization, or rights record of any kind**. It reproduces the **exact beIN SPORTS trademark** (the notice subject), numerous broadcaster and sports-league marks, protected Olympic symbols, and copyrighted film/series posters (one bearing an explicit © notice), and it advertises paid and free-trial access to specific licensed broadcasts. The Google/beIN notice is consistent with the evidence. Cosmetic fixes (removing one logo, renaming files, recoloring marks, noindex, or moving domains) do **not** resolve the underlying unauthorized distribution and would worsen exposure.

---

## ================================================== 
## 12. DO-NOT-GUESS LEDGER (AUTHORIZATION UNKNOWN)
## ================================================== 

- Posters `movies/{6,9,11,15,4-4}.webp` — copyrighted artwork assumed from pattern but not individually verified; treat as **AUTHORIZATION UNKNOWN → remove or license**.
- iptv-org logos + TheSportsDB thumbnails — licence terms not verified in repo → **AUTHORIZATION UNKNOWN**.
- Whether any real beIN/broadcaster/league licence exists **off-repo** — not determinable from code. If such licences exist, produce them; if not, the uses are unauthorized.
- Payment-provider relationships (Mollie/iDEAL/PayPal) named in copy — **unverified**; confirm before relying.
- The `goediptv.eu` deployment's exact live state — infer from notice only; confirm directly.

Where authorization cannot be evidenced, the compliant path is **remove / replace / license / obtain documented authorization / qualified legal review** — never concealment.
