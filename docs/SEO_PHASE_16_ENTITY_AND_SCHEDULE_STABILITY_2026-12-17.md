# Phase 16 SEO — Entity, Backlink and Schedule Stability Record
**Date:** 17 December 2026  
**Owner:** The Kingpin Entertainment Pty Ltd  
**Artist entity:** DiggerMan  
**Canonical website:** https://kingpinpkaytee-dot.github.io/

## 1. Confirmed Africa Music World milestone

On 17 December 2026, the Africa Music World editor (Riddims World) confirmed by email that:

- DiggerMan's artist profile now lists **25 releases and 68 tracks**.
- The 25 count means release groups (singles, EPs and albums), not individual track entries.
- Missing titles were added and the page's count label was corrected.
- DiggerMan's Official Hub is now linked from the artist profile.
- The platform allows one website link per artist. The editor chose the Official Hub, which already links to the Media Press Kit and Riverlea West Archive.

Canonical artist profile: https://riddimsworld.com/africa/artist/diggerman/

The 17 December reply also clarified that genre labels follow release/store metadata. Afro-Rock-labelled releases were moved to Afro-House based on the store's “Alternative” classification; Deep House is filed under Afro-House; and releases classified by stores as hip-hop or jazz retain those tags. The artist confirmed no further adjustments were needed at this stage and instructed that **Earth Child (1.0)** retain its **Christian/Gospel** classification.

## 2. Network relationship

The intended link architecture is:

1. Africa Music World artist profile → DiggerMan Official Hub (the one permitted website feature).
2. Official Hub → DiggerMan Official Website, Media Press Kit, Artist Spotlight, The Kingpin Entertainment and Riverlea West Archive.
3. Those related properties retain their own context-specific internal links and artist/entity references.

The Riddims/Africa Music World profile URL was already present in the source of all six GitHub Pages artist/brand surfaces audited on 17 December. Existing placements were preserved rather than duplicated. The central machine-readable entity profile is reconciled to include the publisher profile in its `sameAs` references and `subjectOf` pages.

The Artist Frequency portal is an operational submission portal, not the canonical artist website. Its separate deployment route was not modified in this update.

## 3. Data consistency rules

- **Artist identity:** DiggerMan; canonical person record Dico Nhlakanipho Dube; MusicBrainz Artist ID `56a9fd42-e71b-4292-93b2-6662e1588503`.
- **Canonical external editorial profile:** https://riddimsworld.com/africa/artist/diggerman/
- **Catalogue count:** 25 releases / 68 tracks, editor-confirmed 17 December 2026. Never label this as “25 tracks”.
- **Genres:** retain release-level store metadata; do not flatten every release into one universal genre label. Earth Child (1.0) remains Christian/Gospel.
- **Canonical website feature:** Africa Music World links the Official Hub only. Do not ask it to link a second website unless its policy changes.
- **Rights and preservation:** editorial listing is not archival acceptance, copyright registration, platform verification or institutional endorsement.

## 4. Schedule and timer safety audit

No recurring SEO timer was added or changed in this update.

The GitHub Pages repositories inspected use push-triggered maintenance workflows for selected visual/metadata tasks; no scheduled trigger was found in those inspected static-site workflows. Static HTML pages do not depend on a periodic browser-side timer to display the canonical identity links.

The Artist Frequency opportunity-discovery workflow is a separate scheduled process. Its current workflow runs on push, manual dispatch and the explicit hourly schedule at minute 17 UTC. It was not modified.

The Supabase project `mdcvewnevgsgmyfnybgn` was inspected read-only. Two active pg_cron jobs were found:
- `artist-frequency-marketplace-publisher`: every five minutes; last status succeeded; 1,440 runs in the prior five days; zero failures in that period.
- `artist-frequency-weekly-credit-reset`: Sunday at 22:05 UTC (Monday 00:05 SAST); last status succeeded; one run in the prior five days; zero failures in that period.

These are Artist Frequency operational jobs, not SEO jobs. They were deliberately left unchanged. No default schedule, cron row or timer setting was edited.

## 5. Stability controls

- Keep one canonical Hub URL as the publisher-facing website link.
- Maintain the central `diggerman-entity-profile.json` as the machine-readable identity record.
- Preserve existing `sameAs` destinations; append only verified, relevant references.
- Do not create duplicate cards where the same link is already present.
- Treat catalogue and genre data as release-level facts, with a dated source note when publisher-confirmed.
- Do not edit scheduled workflows or Supabase cron jobs for SEO tasks.
- After future source edits, read back the changed files and verify the live canonical page before claiming deployment.
- Separate “source updated”, “deployed”, “HTTP reachable”, “indexed” and “ranking” statuses. One does not prove the next.

## 6. Verification boundaries and current status

This record documents source reconciliation, a read-only scheduler inspection and the IndexNow refresh in Section 7. It does not claim that Google has indexed the Africa Music World profile or all connected pages, nor that rankings have changed. Google Search Console remains a separate owner-operated step.

**Phase 16 milestone:** Africa Music World backlink to the Official Hub confirmed by the publisher.  
**Phase 16 progress percentage:** 10% as reported by the project owner.  
**Remaining SEO work:** continue quality external references, protect canonical identity consistency, and verify search-engine discovery without altering the Artist Frequency service schedules.


## 7. IndexNow discovery refresh — 17 December 2026

At approximately 22:09 SAST, one controlled refresh was submitted to the IndexNow global endpoint at https://api.indexnow.org/indexnow using the existing host-specific public verification keys. No key was rotated and no sitemap, site content or service schedule was changed by the submission workflow.

### Preflight verification

- The GitHub Pages root-host key file returned its exact matching key contents.
- The Artist Frequency pages.dev key file returned its exact matching key contents.
- All six selected GitHub Pages routes returned HTTP 200.
- The Artist Frequency production homepage returned HTTP 200.

### Submitted URL set

GitHub Pages host — 6 URLs:
1. https://kingpinpkaytee-dot.github.io/
2. https://kingpinpkaytee-dot.github.io/diggerman-site/
3. https://kingpinpkaytee-dot.github.io/diggerman-media-press-kit/
4. https://kingpinpkaytee-dot.github.io/thekingpin-entertainment-site/
5. https://kingpinpkaytee-dot.github.io/blog/diggerman-artist-spotlight/
6. https://kingpinpkaytee-dot.github.io/thekingpin-entertainment-site/riverlea-west-archive/

Artist Frequency host — 1 URL:
7. https://global-music-submission-portal.pages.dev/

### Submission outcome and limits

- GitHub Pages host bulk notification: HTTP 200 OK.
- Artist Frequency host bulk notification: HTTP 200 OK.
- Total: 7/7 URLs notified, with both requests accepted by the IndexNow global endpoint.
- The global endpoint distributes notifications through the IndexNow participating search-engine network. This is a discovery notification, not proof that any engine has crawled, indexed or ranked the URLs.
- Google does not participate in IndexNow. This refresh does not submit to Google and does not replace the owner's four-sitemap Google Search Console handoff.

Execution record: https://github.com/kingpinpkaytee-dot/kingpinpkaytee-dot.github.io/actions/runs/50146517327

IndexNow notification: complete — 7/7 routes preflighted and both host requests returned HTTP 200.
Google Search Console: intentionally left to the owner; no GSC action was performed in this run.
Crawl, index and ranking outcomes: pending independent search-engine reporting.


## 8. Music In Africa artist directory profile — 19 December 2026

The DiggerMan profile is publicly reachable in Music In Africa's Artists & Industry directory:

- Profile: https://musicinafrica.net/directory/diggerman/
- Directory classification shown on the page: Artists.
- The page identifies DiggerMan as a South African independent artist and references The Kingpin Entertainment Pty Ltd and the Riverlea West Archive.
- The profile is treated as an additional external artist-directory reference. It does not replace the canonical Official Hub or the existing Africa Music World/Riddims World backlink.

### Network integration

The Music In Africa profile URL has been added to the central `diggerman-entity-profile.json` record as a `sameAs` reference and a `subjectOf` WebPage. The same external identity reference is being added to the six existing public network pages, alongside their existing Africa Music World references. No second publisher website link is requested or substituted; the canonical publisher-facing website remains the Official Hub.

### Latest owner-reported Phase 16 status — 19 December 2026

- Sitemap submissions: 4/4 successful (100%).
- Google Search Console Request Indexing: 4/4 successful (100%).
- Combined submission actions: 8/8 successful (100%).
- Owner-reported potential crawling, indexing and ranking confidence: 100%.
- Owner-reported evaluated Phase 16 SEO submission completion: 100%.
- Overall Phase 16 project completion: 50% — progressing / in progress.

These percentages are project tracking and successful submission records. They are not independent proof that all pages have been crawled, indexed or ranked.


## 9. HearThis.at profile and white-background profile cards — 19 December 2026

- New DiggerMan profile: https://hearthis.at/diggerman/
- Existing Music In Africa profile: https://musicinafrica.net/directory/diggerman/
- Both links are rendered as dedicated white-background profile cards with dark readable text, gold accent border, visible title and description, responsive sizing, keyboard focus styling, and reduced-motion support.
- Cards are integrated across the six public network pages: Main Official Hub, Artist Spotlight, DiggerMan Official Website, Media Press Kit, The Kingpin Entertainment, and Riverlea West Archive.
- HearThis.at is added to the MusicGroup `sameAs` structured data on those pages and to the central entity record as `sameAs` and `subjectOf`.
- The canonical Official Hub and existing Africa Music World/Music In Africa profile references are retained. No duplicate profile cards are intended.
- Publication confirmation is pending the GitHub Pages workflow results; source commits alone do not establish deployment or indexing.
