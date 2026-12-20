/* DiggerMan Mix 2026 — shared Phase 16 embed and podcast/RSS feature. */
(() => {
  "use strict";
  const FEED_URL = "https://hearthis.at/set/568999-11662975/podcast/";
  const EMBED_URL = "https://app.hearthis.at/set/568999/embed/?style=2&block_size=2&block_space=1";
  const MIX_PAGE = "https://kingpinpkaytee-dot.github.io/diggerman-site/mixes/diggerman-mix-2026/";
  const CATALOGUE = "https://kingpinpkaytee-dot.github.io/diggerman-site/music/";
  const SMARTLINKS = "https://kingpinpkaytee-dot.github.io/diggerman-site/promotions/celestial-smartlinks/";
  const CSS_URL = "https://kingpinpkaytee-dot.github.io/assets/diggerman-phase16-visibility.css";

  function addHeadReferences() {
    if (!document.head) return;
    if (!document.querySelector('link[rel="alternate"][type="application/rss+xml"][href="' + FEED_URL + '"]')) {
      const feed = document.createElement("link");
      feed.rel = "alternate";
      feed.type = "application/rss+xml";
      feed.title = "DiggerMan Mix 2026 — HearThis Podcast RSS";
      feed.href = FEED_URL;
      document.head.appendChild(feed);
    }
    if (!document.querySelector('link[data-dg-phase16-visibility="true"]')) {
      const css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = CSS_URL;
      css.dataset.dgPhase16Visibility = "true";
      document.head.appendChild(css);
    }
  }

  function addMixFeature() {
    if (!document.body || document.getElementById("diggerman-mix-rss-widget")) return;
    const existingPlayer = document.getElementById("hearthis_at_set_568999") ||
      document.querySelector('iframe[src*="/set/568999/embed/"]');
    const feature = document.createElement("section");
    feature.id = "diggerman-mix-rss-widget";
    feature.setAttribute("aria-labelledby", "dg-mix-rss-title");
    const player = existingPlayer
      ? '<p class="dg-mix-footnote">The DiggerMan Mix 2026 player is already embedded on this page.</p>'
      : '<div class="dg-mix-frame-wrap"><iframe scrolling="no" id="hearthis_at_set_568999_network" width="100%" height="350" src="' + EMBED_URL + '" title="DiggerMan Mix 2026 — HearThis audio player" loading="lazy" allow="autoplay; web-share; clipboard-write"></iframe></div>';
    feature.innerHTML =
      '<p class="dg-mix-aliases">OFFICIAL DIGGERMAN AUDIO FEATURE · 2026</p>' +
      '<h2 id="dg-mix-rss-title">DiggerMan Mix 2026 — Listen &amp; Subscribe</h2>' +
      '<p><strong>DiggerMan</strong> is the recording-artist identity associated with Dico Dube, Dico Phakathi, Dico Nhlakanipho Dube and Dico Nhlakanipho Phakathi.</p>' +
      player +
      '<p class="dg-mix-footnote">The HearThis Set has its own podcast/RSS feed. Open the feed link to view episodes or copy the address into a compatible podcast app.</p>' +
      '<div class="dg-mix-links">' +
        '<a class="dg-mix-rss" href="' + FEED_URL + '" target="_blank" rel="noopener noreferrer">Podcast Episodes &amp; RSS Feed ↗</a>' +
        '<a href="' + MIX_PAGE + '">Dedicated Mix Page ↗</a>' +
        '<a href="' + CATALOGUE + '">68-track Music Catalogue ↗</a>' +
        '<a href="' + SMARTLINKS + '">Official DiggerMan SmartLinks ↗</a>' +
        '<a href="https://hearthis.at/diggerman/">HearThis Artist Profile ↗</a>' +
      '</div>' +
      '<p class="dg-mix-footnote">Artist references: Dico Dube · Dico Phakathi · Dico Nhlakanipho Dube · Dico Nhlakanipho Phakathi · DiggerMan.</p>';

    const footer = document.querySelector("footer");
    if (footer && footer.parentNode) footer.parentNode.insertBefore(feature, footer);
    else document.body.appendChild(feature);
  }

  function init() {
    addHeadReferences();
    addMixFeature();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
