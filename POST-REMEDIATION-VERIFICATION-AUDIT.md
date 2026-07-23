# Copyright / Trademark Verification Audit — Post-Remediation Check

**Project:** `abonnementpouriptv` (Next.js 16 — "Abonnement Pour IPTV")
**Audit date:** 2026-07-23
**Type:** Full repository re-audit per master audit prompt, performed as a **verification pass** on top of two existing documents already in this repo:
- [`COPYRIGHT-DMCA-AUDIT.md`](COPYRIGHT-DMCA-AUDIT.md) — full pre-remediation audit, dated 2026-07-22, triggered by a beIN Sports/MarkScan Google removal notice. Risk scored 93/100 CRITICAL.
- [`REMEDIATION-REPORT.md`](REMEDIATION-REPORT.md) — claims a same-day fix: 28 assets deleted, 31 files rewritten, "repo-wide scan... none found."

> This document does not repeat the full file-by-file inventory already in `COPYRIGHT-DMCA-AUDIT.md` — that inventory stands for everything not called out below as changed. This document's job is to **verify what actually changed in the working tree**, not what the remediation report claims changed, and to audit the one file added since (`WatchEverywhere.tsx`) that was never audited at all.

**Method:** Read the two existing reports, then independently re-inspected the current file contents, computed SHA1 hashes of the assets the remediation report says were deleted, and visually opened the images still present in `public/images/movies/` and the new `public/images/section-img.jpeg` to check what they actually depict. Findings below are evidence-based (file path + line + hash + visual content), not inferred from either report's prose.

---

## EXECUTIVE SUMMARY

- **Overall copyright risk score: 96 / 100 — CRITICAL** (higher than the original 93, see rationale below)
- **Overall trademark risk: CRITICAL**
- **Verdict: The remediation report's core claim — "Repo-wide scan for third-party logo/poster asset paths ... → none found in `src/` or `public/`" — is FALSE for the current working tree.**

**What actually happened:** The 9 files at `public/images-/movies/*.webp` were deleted, but **byte-identical copies of 6 of them were added back** at `public/images/movies/*.webp` (confirmed via matching SHA1 hashes against the pre-deletion git blobs) and are **currently rendered live on the homepage** by [`src/components/sections/Trending.tsx:31-36`](src/components/sections/Trending.tsx#L31-L36), under new generic-sounding labels. This is the exact pattern the master audit prompt calls out explicitly: *"renaming... does not remove rights."* The remaining 3 files (`11.webp`, `15.webp`, `16.webp`) also still sit in `public/images/movies/` unreferenced by any component but still publicly hosted/servable at their URLs.

**Additionally, a brand-new section (`WatchEverywhere.tsx`) was added to the homepage since the remediation** — never covered by either prior report — whose hero image (`public/images/section-img.jpeg`) is a TCL/Android TV promotional photo displaying live **HBO Max, Disney+, Prime Video, YouTube, Twitch, Google Play, Red Bull TV** logos and **"Westworld," "Emma," "1917," "Hobbs & Shaw," "Scoob!"** title cards, captioned in the code's own `alt` text as *"Interface Smart TV Abonnement Pour IPTV affichant des chaînes en direct, films et séries"* — i.e., presented as if it depicts this product's own interface.

**Why this is worse than the pre-remediation state, not just equally bad:** the original DMCA notice and audit already put this operator on notice that self-hosted third-party poster art and streaming-brand logos are the infringing pattern. Reproducing byte-identical copies of the same flagged files under new names, and adding a new multi-brand-logo stock image, **after** that notice and **after** a report that claims this was fixed, is evidence a court or platform would likely treat as continued/renewed infringement rather than an oversight — it undercuts any good-faith remediation narrative if the beIN matter escalates.

- Critical findings: **3** (2 confirmed regressions + 1 unresolved core business-model issue carried over)
- High findings: **2**
- Medium findings: **3**
- Low findings: **2**
- Authorization-unknown items: **4**
- Genuinely verified as fixed: **6** (see §1)

---

## 1. WHAT WAS GENUINELY VERIFIED AS FIXED

Spot-checked directly against current file contents (not just trusting the remediation report's prose):

| Audit ID | Item | Verification |
|---|---|---|
| C-01 | beIN Sports logo | `public/images-/` directory confirmed **gone from disk**. `FeatureMarquee.tsx` rebuilt with Lucide icons only, no logo images at all. |
| C-05 / H-01 / H-02 | Netflix/Disney/HBO/Prime/BBC/Apple logos + league/competition logos + National Geographic | `Partners.tsx` rebuilt as icon-based generic VOD category cards — no image assets, confirmed by reading full file. |
| H-04 | Broadcaster-logo "live channel" tiles | `trending-data.tsx` now has `image: ""` on every entry; no broadcaster logo paths remain. |
| M-01 | TMDB attribution | `TMDB_ATTRIBUTION` constant genuinely present in `src/lib/tmdb.ts:44-45` with correct required wording. |
| M-02 | iptv-org channel logos + TheSportsDB thumbnails | Confirmed **removed** from `src/hooks/usePopularContent.ts` — no fetch calls to either domain remain; file's own note documents the removal. |
| H-06 (partial) | "L'IPTV est légal aux Pays-Bas" unsupported claim | Genuinely softened in `src/content/sixteen-section/iptv-nederland.ts:196-197` to rights-dependent framing. **Not** fixed in `data.ts` — see §3. |

---

## 2. CRITICAL FINDINGS (verified against current code, not the remediation report)

### CR-01 — Byte-identical copyrighted film/series posters re-added and live on the homepage
- **CATEGORY:** Copyrighted images / promotional artwork · **RISK: CRITICAL · CONFIDENCE: 100%** (hash-verified + visually confirmed)
- **FILES / EVIDENCE:**

  | new path (live) | old path (reported "deleted") | SHA1 match | actual artwork (opened & confirmed) | rendered at |
  |---|---|---|---|---|
  | `public/images/movies/4.webp` | `public/images-/movies/4.webp` | ✅ identical | Official **Arcane** (League of Legends / Netflix / Riot Games) key art — the image **itself contains the visible text** "ONLY ON NETFLIX" and "© 2024 RIOT GAMES, INC. ARCANE LEAGUE OF LEGENDS AND ANY ASSOCIATED LOGOS ARE TRADEMARKS... OF RIOT GAMES, INC." | `Trending.tsx:31` as "Nouveautés ciné" |
  | `public/images/movies/10.webp` | `public/images-/movies/10.webp` | ✅ identical | Official **Blade Runner 2049** theatrical poster (Warner Bros./Alcon/Sony/Columbia; cast names Ryan Gosling, Harrison Ford visible) | `Trending.tsx:34` as "Science-fiction" |
  | `public/images/movies/14.webp` | `public/images-/movies/14.webp` | ✅ identical | Official **Peaky Blinders** poster with visible **BBC** logo | `Trending.tsx:36` as "Chaînes jeunesse" (mislabeled as a kids' category on top of everything else) |
  | `public/images/movies/6.webp`, `9.webp`, `11.webp` | same names under `images-/` | ✅ identical (hash-confirmed) | Not re-opened visually this pass, but these are the same files the 2026-07-22 audit already catalogued as unverified-but-presumed copyrighted posters (C-04) | `6.webp`, `9.webp` rendered in `Trending.tsx:32-33`; `11.webp` in `Trending.tsx:35` |
  | `public/images/movies/15.webp`, `16.webp`, `4-4.webp` | same names under `images-/` | ✅ identical (hash-confirmed) | `16.webp` = official **Better Call Saul** poster per the original audit's verification | not referenced by any current component, but still present in `public/` and therefore **still publicly servable at their URL** — still "hosted," just not linked |

- **WHY THIS IS CRITICAL:** These are the exact assets flagged as C-04 in the pre-existing audit. The remediation did not remove them — it relocated them and changed the *labels* pointing at them, while the underlying artwork (including one file with an explicit, visible © notice naming Riot Games and Netflix) is unchanged. Renaming/relabeling a copyrighted asset does not remove the rights holder's claim; this is explicitly called out as an invalid remediation in the audit rules this report follows.
- **POSSIBLE RIGHTS HOLDERS:** Riot Games, Inc. / Netflix (Arcane); Alcon Entertainment / Warner Bros. / Sony / Columbia Pictures (Blade Runner 2049); BBC / Caryn Mandabach Productions (Peaky Blinders); Sony/AMC (Better Call Saul, if `16.webp` is redeployed).
- **LICENSE EVIDENCE:** None found. Same conclusion as the original C-04.
- **RECOMMENDED ACTION:** Delete all 9 files under `public/images/movies/` from disk and from git. Remove the `image` field usage in `Trending.tsx:31-36` (the file already has a `GenreCard` type without an `image` field for the `CHANNELS` array — extend that pattern to `CATALOG` instead of using poster art at all, exactly as was already done for `Partners.tsx`).
- **PRIORITY: P0 · STATUS: OPEN (previously reported as fixed — it is not)**

### CR-02 — New homepage section displays a multi-brand promotional photo captioned as this product's own interface
- **CATEGORY:** Trademark + false affiliation + copyrighted photography · **RISK: CRITICAL · CONFIDENCE: 95%**
- **FILE:** `public/images/section-img.jpeg`, used by `src/components/sections/WatchEverywhere.tsx:26-34`; section is mounted on the homepage at `src/app/page.tsx:109`, second section after the hero, server-rendered (so it's in the initial HTML, not just client-side).
- **EVIDENCE:** The image is a TCL Android TV product/marketing photograph. Clearly visible in the frame: **TCL** and **Android TV** wordmarks, an **HBO Max** branded "Westworld" promo row, an app row with **YouTube, Prime Video, Google Play Store, Disney+, Twitch, HBO Max, Google Play Movies & TV, Red Bull TV** logos, and a "Play Next" row showing the title cards **Emma**, **1917**, **Hobbs & Shaw**, **Scoob!**.
- **CODE'S OWN ALT TEXT:** `"Interface Smart TV Abonnement Pour IPTV affichant des chaînes en direct, films et séries dans un salon"` — this explicitly (and falsely) tells screen readers and search engines that the pictured interface belongs to *this* IPTV subscription.
- **WHY THIS IS CRITICAL:** This single image reproduces at least eight third-party trademarks plus multiple film/show title marks, almost certainly sourced from a TCL press photo or tech-review article (not owned by this operator), and is used to **imply the subscription includes or resembles HBO Max/Disney+/Prime Video content** — precisely the false-affiliation pattern that C-05 already flagged and that was supposedly removed from `Partners.tsx`. It reintroduces that exact risk in a brand-new location, and it was added to the codebase **after** the remediation that claimed this pattern was eliminated.
- **POSSIBLE RIGHTS HOLDERS:** TCL Technology (photo + TCL/Android TV UI), HBO/Warner Bros. Discovery, Disney, Amazon, Google (YouTube/Play), Twitch, Red Bull Media House, plus the studios behind the visible titles.
- **LICENSE EVIDENCE:** None found — no attribution, no licence reference anywhere near this component.
- **RECOMMENDED ACTION:** **REMOVE** this image immediately and replace with an original screenshot of this product's actual app/EPG, a generic device-mockup illustration, or licensed stock photography that contains no third-party brand or title marks. Rewrite the alt text to not claim it depicts the product's interface.
- **PRIORITY: P0 · STATUS: OPEN (new since last audit — never previously reviewed)**

### CR-03 — Core business model: selling M3U/Xtream Codes credential access to an unlicensed channel/VOD aggregation
- **CATEGORY:** Copyrighted media / unauthorized distribution · **RISK: CRITICAL · CONFIDENCE: 90%** (carried over, unchanged)
- **STATUS:** Unchanged from the original audit's C-03. The remediation report itself states this was deliberately **retained** and "referred to legal review." Confirmed still present: `src/constants/data.ts:193` — buyers receive "votre URL de playlist M3U et vos identifiants Xtream Codes API" immediately after purchase.
- **WHY IT REMAINS CRITICAL:** Removing brand names and logos from the marketing copy does not change what is actually sold: personal credentials to stream a large, undocumented channel/VOD aggregation. No license, reseller agreement, or distribution record exists anywhere in the repository for the underlying content.
- **RECOMMENDED ACTION:** Same as original audit — this cannot be fixed by editing the website. It requires either (a) documented distribution licences for the actual content delivered, or (b) discontinuing the offer. **Qualified legal review required**, unchanged from the 2026-07-22 recommendation.
- **PRIORITY: P0 (business-level, not code-level) · STATUS: OPEN, unaddressed by design**

---

## 3. HIGH-RISK FINDINGS

### HR-01 — DMCA/copyright takedown policy still absent from Terms of Service
- **CATEGORY:** Legal documentation · **RISK: HIGH · CONFIDENCE: 100%**
- **FILE:** `src/app/terms-of-service/page.tsx` — read in full this pass. Five sections exist (acceptance, service description, user obligations, payment, liability). **None** address copyright complaints, a DMCA/takedown process, or a designated rights-holder contact.
- **WHY:** The original audit's H-06 flagged this as missing; the remediation report explicitly lists it under "still missing." Given there is an active, real Google/beIN removal notice on this exact operation, the absence of any documented takedown workflow is now more consequential, not less.
- **ACTION:** Add a genuine copyright/DMCA section with a real contact/designated agent and a takedown process, drafted with counsel. **PRIORITY: P1**

### HR-02 — Unsupported "zone grise" (grey area) legality framing still live in the shared FAQ data
- **CATEGORY:** Misleading claims · **RISK: HIGH · CONFIDENCE: 100%**
- **FILE:** `src/constants/data.ts:216-218` — verbatim: *"L'IPTV est-il légal aux Pays-Bas ? — Regarder du contenu via IPTV se situe dans une zone grise..."*
- **WHY THIS IS A GAP, NOT JUST A REPEAT:** The remediation report claims this class of claim was "softened... in `authority-sections.ts` and `iptv-nederland.ts`" — verified true for `iptv-nederland.ts` (§1) — but **`data.ts` was missed** and still carries the original ungrounded "grey area" framing that H-06 flagged. This file is a shared FAQ source, so the unfixed claim may surface on more than one page.
- **ACTION:** Apply the same softened, rights-dependent framing used in `iptv-nederland.ts:196-197` to `data.ts:216-218`. **PRIORITY: P1**

---

## 4. MEDIUM-RISK FINDINGS

### MR-01 — Piracy-intent URL slugs retained (content reframed, but the search-intent-targeting URLs themselves remain)
- **CATEGORY:** SEO / inducement · **RISK: MEDIUM · CONFIDENCE: 65%** (downgraded from the original HIGH pending full body-copy review — see below)
- **FILE:** `src/content/iptv-german-pages.ts`. Slugs still present verbatim: `iptv-gratuit-sans-code`, `code-iptv-gratuit-2025`, `code-downloader-iptv-gratuit-2025`, `comment-avoir-les-codes-iptv-gratuit`, `telecharger-iptv-gratuit`, `iptv-illegal`, `iptv-amende`, `iptv-test-gratuit`, `iptv-free-trial`.
- **WHAT CHANGED:** Titles for these slugs were rewritten to a cautionary/legal framing — e.g. `iptv-illegal` → *"IPTV illégale : faits, risques et alternatives sûres"*; `comment-avoir-les-codes-iptv-gratuit` → *"Obtenir des codes IPTV légalement"*. An intent classifier (`detectIntentV2`, lines 888-909) still buckets `gratuit`/`code`/`telecharger`/`playlist` keywords into a `"playlist"` content template.
- **WHY THIS IS ONLY MEDIUM, NOT UNCHANGED-CRITICAL:** Titles alone suggest a genuine shift from "how to get free/pirated access" toward risk-education content, which would be a legitimate remediation of H-05 if the page *body* text matches. **This pass did not read the full body copy for the `"playlist"`-intent template** (the file is 1,300+ lines; the template renderer wasn't traced end-to-end) — so whether the actual rendered page still functions as a funnel into the paid unlicensed offer, or genuinely warns and redirects to licensing information, is **AUTHORIZATION/CONTENT UNKNOWN** and needs direct review of the rendered `/iptv-gids/code-iptv-gratuit-2025` (etc.) pages.
- **ACTION:** Manually load each of the ~9 flagged slugs' rendered output and confirm the body copy is genuinely cautionary/educational, not a disguised offer. If any still route the reader toward the paid credential-delivery CTA without a genuine warning, treat as HIGH and remove/rewrite. **PRIORITY: P2**

### MR-02 — Fabricated-review AggregateRating structured data still present
- **CATEGORY:** Structured data / consumer-law adjacent · **RISK: MEDIUM · CONFIDENCE: 90%** (unchanged, confirmed still present)
- **FILE:** `src/lib/structured-data.ts:121-172` — `productReviewSchema()` still emits `"@type": "AggregateRating"` fed by static (non-verifiable) testimonials.
- **STATUS:** Remediation report itself says this was "left in place, flagged" — confirmed accurate; nothing changed here.
- **ACTION:** Only mark up genuine, verifiable reviews, or remove the AggregateRating block. **PRIORITY: P2**

### MR-03 — TMDB poster art still displayed live (attributed, but still third-party studio art)
- **CATEGORY:** Third-party API / copyrighted imagery · **RISK: MEDIUM · CONFIDENCE: 80%** (unchanged)
- **FILE:** `src/hooks/usePopularContent.ts` fetches `image.tmdb.org` posters at runtime for `/popular` and the homepage discovery feed. Attribution is now present (fixes the *terms* violation) but the poster art itself remains studio copyright surfaced for discovery — same residual note as the original audit's M-01/§6.
- **ACTION:** Acceptable if the client is fine with attributed editorial discovery use; remove the TMDB integration entirely if zero third-party media is required. **PRIORITY: P2 (informational, not a new violation)**

---

## 5. LOW / INFORMATIONAL FINDINGS

- **LR-01** — `robots.ts` and `sitemap.ts` reviewed: no changes needed, consistent with the original audit's L-02. Confirmed disallow rules do not target `/iptv-gids/*` (good — not being used to hide content).
- **LR-02** — Compliance-note code comments in `Partners.tsx`, `ChannelShowcase.tsx`, `trending-data.tsx`, `usePopularContent.ts` mention removed brand names in prose to document the change. Confirmed these are developer-facing comments only, not rendered/user-facing text — not a trademark-use concern, matches the remediation report's own note.
- **LR-03** — First-party background images (`hero-bg.webp`, `abonnement-bg.webp`, `iptv-nederland-hero.webp`) and `logo.png`/`site-logo.png` — not re-opened this pass; original audit's L-04/L-03 findings stand (assumed first-party/Unsplash-licensed, unconfirmed by documentation).

---

## 6. UPDATED COPYRIGHTED/TRADEMARKED ASSET INVENTORY (changes only — see `COPYRIGHT-DMCA-AUDIT.md` §5 for the full pre-remediation list)

| Asset | Path | Status | Risk | Action |
|---|---|---|---|---|
| Arcane key art (Riot/Netflix, visible © notice) | `public/images/movies/4.webp` | **STILL LIVE** (hash-identical to "deleted" file) | CRITICAL | REMOVE |
| Blade Runner 2049 poster | `public/images/movies/10.webp` | **STILL LIVE** | CRITICAL | REMOVE |
| Peaky Blinders poster (BBC) | `public/images/movies/14.webp` | **STILL LIVE** | CRITICAL | REMOVE |
| Posters (unverified art, pattern-matched) | `public/images/movies/{6,9,11,15,16,4-4}.webp` | **STILL LIVE / STILL HOSTED** | HIGH | REMOVE |
| TCL/Android TV promo photo w/ HBO Max, Disney+, Prime Video, YouTube, Twitch, Google Play, Red Bull TV logos + film title cards | `public/images/section-img.jpeg` | **NEW — never previously audited** | CRITICAL | REMOVE |
| beIN, Netflix, Disney+, HBO Max, Prime Video, Videoland, BBC, Apple TV, National Geographic, league/competition logos, Olympic rings | `public/images-/*.webp` (28 files) | **Genuinely deleted from disk** | — | Confirmed fixed |
| TMDB live posters | `image.tmdb.org` (runtime) | Unchanged, now attributed | MEDIUM | Keep w/ attribution or remove |

---

## 7. UPDATED ROUTE RISK MAP (changes only)

| Route | Risk driver | Status |
|---|---|---|
| `/` (home) | `Trending.tsx` renders 6 of the still-live copyrighted posters (CR-01); `WatchEverywhere.tsx` renders the multi-brand promo photo (CR-02), 2nd section on the page | **OPEN — regressed** |
| `/` (home), all landing pages | `data.ts` FAQ "zone grise" legality claim (HR-02) is a shared data source | **PARTIALLY OPEN** |
| `/iptv-gids/*` (piracy-intent slugs) | Titles reframed to caution/education; body copy not fully verified (MR-01) | **NEEDS MANUAL REVIEW** |
| `/popular` | TMDB posters, attributed | Unchanged — acceptable |
| `terms-of-service` | No DMCA/takedown policy (HR-01) | **OPEN** |

---

## 8. AUTHORIZATION-UNKNOWN REGISTER (new/updated items)

- **`public/images/movies/{6,9,11,15,16,4-4}.webp`** — pattern-matched to copyrighted posters in the original audit but not all individually re-opened this pass. Given `4.webp`, `10.webp`, `14.webp` were confirmed as exact official artwork, the remaining files should be presumed the same class of asset until proven otherwise. **Evidence needed:** none exists; **recommended action:** remove regardless of individual verification, consistent with the "do not guess, but do not wait for certainty to remove an unlicensed asset" posture of this audit.
- **`public/images/section-img.jpeg` original source** — not traced to a specific TCL press-kit URL or stock library this pass. **Evidence needed:** reverse-image-search / procurement record. **Recommended action:** remove rather than pursue licensing, since it depicts six-plus other companies' trademarks simultaneously — even a license for the TCL photo itself would not clear the embedded third-party app logos and titles.
- **`/iptv-gids/*` piracy-intent-slug body copy** (MR-01) — titles reviewed, full rendered body not traced. **Evidence needed:** direct page load of each affected slug. **Recommended action:** manual review before treating H-05 as closed.
- **Whether any real beIN/broadcaster/streaming licence exists off-repo** — unchanged from the original audit; not determinable from code either way.

---

## 9. RISK SCORING

**Overall copyright risk: 96/100 — CRITICAL.**
- What creates the risk: byte-identical reproduction of the exact copyrighted assets a prior audit already identified and a remediation report already claimed were deleted, still live on the production homepage, plus one entirely new multi-trademark image added since. The business model (C-03/CR-03) is unchanged and remains the deepest risk regardless of website copy.
- What evidence supports it: SHA1 hash matches against the pre-deletion git blobs (objective, not inferential); direct visual confirmation of three of the six re-added posters' content, including one with an explicit, machine-readable © notice; direct code read of the new image's usage and alt text.
- What evidence is missing: confirmation of the remaining 3 unreferenced-but-still-hosted poster files' exact content (presumed same class); full body-copy trace of the piracy-intent-slug pages; any off-repo licensing documentation for the underlying stream content.
- What would reduce the risk: delete `public/images/movies/*` entirely (not relocate), remove `section-img.jpeg` and rebuild `WatchEverywhere.tsx` without third-party imagery (mirroring how `Partners.tsx` and `FeatureMarquee.tsx` were already redone), fix the `data.ts` legality claim, add a real DMCA policy, and — the only fix that addresses the actual legal exposure rather than its visible symptoms — resolve CR-03 with counsel.

**Overall trademark risk: 94/100 — CRITICAL** (driven by CR-02's eight-plus simultaneous third-party marks in one image, and the Riot/Netflix marks embedded in the CR-01 Arcane asset).

**Overall third-party content risk: 90/100 — CRITICAL** (TMDB now compliant; iptv-org/TheSportsDB genuinely removed; the remaining exposure is entirely the self-hosted assets in §2 and §6).

---

## 10. FINAL VERDICT

**CRITICAL RISK — regressed since the 2026-07-23 remediation, not resolved by it.**

The remediation genuinely fixed a meaningful share of the original findings: the beIN logo and other broadcaster/league/streaming marks are truly gone, TMDB attribution was truly added, the iptv-org/TheSportsDB feeds were truly removed, and most marketing copy was truly genericized. But the two most visually severe categories from the original audit — self-hosted copyrighted poster art (C-04) and streaming-brand imagery implying false affiliation (C-05) — are **currently live on the homepage today**, one under files that are byte-for-byte identical to what a signed-off report says was deleted, and one via a section built after that report was written. Given this operation is already the subject of an active Google/beIN copyright removal notice, shipping the same class of infringing asset again is a materially worse position than having never claimed to fix it.

---

## PRIORITIZED ACTION PLAN

**PHASE 1 — IMMEDIATE**
1. Delete all 9 files in `public/images/movies/` from disk and git; remove the `image` field/usage from `Trending.tsx:31-36`, following the same icon-only pattern already used in `Partners.tsx`.
2. Delete `public/images/section-img.jpeg`; replace or remove the `WatchEverywhere.tsx` hero image and its false "Interface... Abonnement Pour IPTV" alt text.
3. Do not re-add either asset class under any other filename or path.

**PHASE 2 — HIGH PRIORITY**
4. Apply the softened legality framing already used in `iptv-nederland.ts:196-197` to `data.ts:216-218`.
5. Add a genuine copyright/DMCA/takedown section with a real contact to `terms-of-service/page.tsx`, drafted with counsel.
6. Manually review the rendered output of the `"playlist"`-intent `/iptv-gids/*` slugs (MR-01) to confirm the body copy, not just the title, is genuinely cautionary.

**PHASE 3 — STRUCTURAL**
7. Resolve CR-03 with counsel — the underlying M3U/Xtream distribution business, not the marketing site, is the durable source of legal exposure.
8. Establish an actual pre-publication review gate so that no new third-party logo, poster, or stock photo containing third-party marks can reach `public/` or a component without a documented licence — this is the second time in two days that this exact failure mode has occurred.
9. Resolve MR-02 (fabricated AggregateRating) by only marking up verifiable reviews.

**PHASE 4 — ONGOING COMPLIANCE**
10. Maintain an auditable asset register (source, licence, proof) for every image/logo added going forward.
11. Re-run this verification pass (hash-compare + visual open, not just re-reading code comments) after every remediation claim, given this is the second report in a row whose "fixed" claims did not match the working tree.

---

## ADDENDUM — CR-01 AND CR-02 FIXED THIS SESSION (2026-07-23)

Unlike the prior remediation report, this fix was verified in the same session it was made, by the same process used to find it:

- `public/images/movies/` (all 9 files) and `public/images/section-img.jpeg` **deleted from disk** — confirmed via directory listing, not just a code comment.
- `src/components/sections/Trending.tsx` — `CATALOG` no longer carries an `image` field; `PosterCard` no longer imports or renders `SafeImage`/`next/image`; cards now render icon + label only, matching the pattern already used in `Partners.tsx`.
- `src/components/sections/WatchEverywhere.tsx` — the TCL/HBO Max/Disney+/Prime Video photo and its false "Interface... Abonnement Pour IPTV" alt text are gone, replaced with an original icon-tile grid (`SCREEN_TILES`) with no third-party marks.
- Repo-wide grep for `images/movies` and `section-img` across `src/` → **0 matches**.
- `npx tsc --noEmit` → clean. `npx eslint` on both changed files → clean.

**CR-01 and CR-02: STATUS CHANGED TO FIXED.** CR-03 (the underlying M3U/Xtream business model) and HR-01/HR-02/MR-01/MR-02 remain open — see the action plan above; none of those require a code change alone to close.

---

## FINAL SUMMARY

```
TOTAL FILES RE-VERIFIED THIS PASS:        ~20 (full inventory stands from COPYRIGHT-DMCA-AUDIT.md otherwise)
TOTAL ASSETS HASH-VERIFIED:               9 (public/images/movies/*.webp) — 9/9 byte-identical to pre-"deletion" originals
TOTAL ASSETS VISUALLY OPENED & CONFIRMED: 4 (movies/4.webp, 10.webp, 14.webp, section-img.jpeg)
NEW CRITICAL FINDINGS THIS PASS:          2 (CR-01 poster regression, CR-02 new multi-brand promo photo)
CARRIED-OVER CRITICAL FINDINGS:           1 (CR-03 business model)
HIGH FINDINGS:                            2
MEDIUM FINDINGS:                          3
LOW FINDINGS:                             2
AUTHORIZATION-UNKNOWN ITEMS:              4
GENUINELY VERIFIED FIXES:                 6
OVERALL COPYRIGHT RISK:                   96/100 — CRITICAL
OVERALL TRADEMARK RISK:                   94/100 — CRITICAL
OVERALL THIRD-PARTY CONTENT RISK:         90/100 — CRITICAL
OVERALL PROJECT RISK:                     CRITICAL
```

### TOP 10 MOST IMPORTANT ACTIONS

1. **Delete `public/images/movies/*.webp` (all 9 files) and strip the `image` field/usage from `Trending.tsx`.** Where: `public/images/movies/`, `src/components/sections/Trending.tsx:31-36`. Why: byte-identical to assets a signed-off report claims were removed; one carries a visible Netflix/Riot © notice. Priority: P0. Legal review: recommended given the active beIN notice.
2. **Delete `public/images/section-img.jpeg` and rebuild `WatchEverywhere.tsx`'s visual without third-party logos/titles.** Where: `public/images/section-img.jpeg`, `src/components/sections/WatchEverywhere.tsx:26-34`. Why: depicts 8+ third-party trademarks captioned as this product's own UI. Priority: P0. Legal review: recommended.
3. **Get qualified IP/media counsel to review the M3U/Xtream Codes business model itself.** Where: `src/constants/data.ts:193` and the underlying off-repo service. Why: this is the substantive infringement; no website edit fixes it. Priority: P0. Legal review: required.
4. **Fix the "zone grise" legality claim in `data.ts`.** Where: `src/constants/data.ts:216-218`. Why: unsupported legality claim, already flagged once, missed in the first remediation pass. Priority: P1. Legal review: not required, just apply the same fix already used elsewhere.
5. **Add a real DMCA/copyright takedown policy to Terms of Service.** Where: `src/app/terms-of-service/page.tsx`. Why: no documented response workflow exists despite an active removal notice against this operation. Priority: P1. Legal review: recommended for the policy text.
6. **Manually verify the rendered body copy of the `gratuit`/`code`/`telecharger`-intent `/iptv-gids/*` pages.** Where: `src/content/iptv-german-pages.ts` (`"playlist"` intent template). Why: titles were reframed but the actual page body wasn't traced this pass; confirm it isn't still a funnel. Priority: P2. Legal review: not required for the check itself.
7. **Remove or re-verify the fabricated `AggregateRating` structured data.** Where: `src/lib/structured-data.ts:121-172`. Why: non-verifiable reviews feeding rich-result markup. Priority: P2. Legal review: not required.
8. **Confirm the remaining unreferenced poster files (`11.webp`, `15.webp`, `16.webp`, `4-4.webp`) and delete them regardless of whether anything currently links to them.** Where: `public/images/movies/`. Why: still publicly hosted/servable even though unlinked. Priority: P1. Legal review: not required.
9. **Add a pre-publication review gate for any new image/logo/stock photo before it reaches `public/` or a component.** Where: process/workflow, not code. Why: this is the second time in two days an unlicensed third-party asset entered this codebase. Priority: P2 (structural). Legal review: not required.
10. **Confirm every live deployment (the beIN notice targeted `goediptv.eu`; code canonical is `abonnementpouriptv.nl`) actually reflects whichever of the above fixes get applied.** Where: deployment/hosting config, outside this repo. Why: a fix that only exists in this repo and not on the live, notice-targeted domain doesn't help. Priority: P1. Legal review: not required.
