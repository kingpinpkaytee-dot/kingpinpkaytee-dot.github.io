/* DiggerMan Phase 16 — public HearThis podcast/RSS discovery and network promotion. */
(() => {
  "use strict";
  const FEED_URL = "https://hearthis.at/set/568999-11662975/podcast/";
  const EMBED_URL = "https://app.hearthis.at/set/568999/embed/?style=2&block_size=2&block_space=1";
  const MIX_PAGE = "https://kingpinpkaytee-dot.github.io/diggerman-site/mixes/diggerman-mix-2026/";
  const CATALOGUE = "https://kingpinpkaytee-dot.github.io/diggerman-site/music/";
  const SMARTLINKS = "https://kingpinpkaytee-dot.github.io/diggerman-site/promotions/celestial-smartlinks/";
  const CSS_URL = "https://kingpinpkaytee-dot.github.io/assets/diggerman-phase16-visibility.css?v=20261220-1401";
  const TEAM_CHECKED_URLS = new Set([
    "https://riddimsworld.com/africa/artist/diggerman/",
    "https://musicinafrica.net/directory/diggerman/",
    "https://hearthis.at/diggerman/",
    "https://songstats.com/artist/fic8756h/diggerman/",
    "https://open.spotify.com/artist/7fSMDP0eWrFwYol9Vye2Ty",
    "https://caribsocial.net/artist/diggerman",
    "https://www.linkedin.com/in/kingpin-pkaytee-970036393/",
    "https://soundcloud.com/diggerman-768471594",
    "https://musicbrainz.org/artist/56a9fd42-e71b-4292-93b2-6662e1588503",
    "https://www.submitmusic.ca/artist/diggerman/",
    "https://www.facebook.com/nhlakaniphodube23",
    "https://www.facebook.com/DicoNhlakaniphoPhakathi",
    "https://discord.com/channels/1573869103456845924/1573869105851932700",
    "https://www.reddit.com/user/Massive_Actuary_5810/",
    "https://www.shazam.com/artist/diggerman/6791728105",
    "https://link.deezer.com/s/358qxUdWf7zazSid2Cd6o",
    "https://music.youtube.com/channel/UCwnuf4hPtc7vdTxVhSFxEAg",
    "https://music.apple.com/za/artist/diggerman/6791728105",
    "https://tidal.com/artist/82818606/u",
    "https://www.amazon.com/music/player/artists/B0H953NGWZ/diggerman",
    "https://www.qobuz.com/ca-en/interpreter/diggerman/34494654",
    "https://commusicenter.com/m/diggerman",
    "https://www.findglocal.com/ZA/Pongola/942360285829805/DiggerMan",
    "https://www.instagram.com/nhlakanipho_phakathi/",
    "https://www.threads.net/@nhlakanipho_phakathi/",
    "https://www.tiktok.com/@dico_nhlakaniphophakathi/",
    "https://x.com/KPkaytee1346/",
    "https://global-music-submission-portal.pages.dev/",
    "https://promocards.byspotify.com/api/share/2cd6b32c-b025-4fd7-a4d1-22992267d033"
  ].map(canonicalUrl));


  const NETWORK_PATHS = new Set([
    "/",
    "/blog/",
    "/blog/diggerman-artist-spotlight/",
    "/diggerman-artist-spotlight/",
    "/diggerman-media-press-kit/",
    "/diggerman-media-press-kit/sitemap.html",
    "/entertainment/",
    "/entertainment/sitemap.html",
    "/diggerman-site/",
    "/diggerman-site/music/",
    "/diggerman-site/promotions/celestial-smartlinks/",
    "/diggerman-site/genres/",
    "/diggerman-site/gallery/",
    "/diggerman-site/privacy/",
    "/diggerman-site/mixes/diggerman-mix-2026/",
    "/diggerman-site/sitemap.html",
    "/thekingpin-entertainment-site/",
    "/thekingpin-entertainment-site/riverlea-west-archive/",
    "/thekingpin-entertainment-site/sitemap.html",
    "/sitemap.html"
  ]);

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
    // A page that already contains the official HearThis player has its own
    // feed information block; do not append a duplicate promotional panel.
    if (existingPlayer) return;
    const feature = document.createElement("section");
    feature.id = "diggerman-mix-rss-widget";
    feature.setAttribute("aria-labelledby", "dg-mix-rss-title");
    const player = existingPlayer
      ? '<p class="dg-mix-footnote">The DiggerMan Mix 2026 player is already embedded on this page.</p>'
      : '<div class="dg-mix-frame-wrap"><iframe scrolling="no" id="hearthis_at_set_568999_network" width="100%" height="350" src="' + EMBED_URL + '" title="DiggerMan Mix 2026 — HearThis audio player" loading="lazy" allow="autoplay; web-share; clipboard-write"></iframe></div>';
    feature.innerHTML =
      '<p class="dg-mix-aliases">OFFICIAL DIGGERMAN AUDIO FEATURE · 2026</p>' +
      '<h2 id="dg-mix-rss-title">DiggerMan Podcast &amp; RSS — Mix 2026</h2>' +
      '<p><strong>DiggerMan</strong> is the recording-artist identity associated with Dico Dube, Dico Phakathi, Dico Nhlakanipho Dube and Dico Nhlakanipho Phakathi. Listen to the official Mix 2026 set and subscribe to its public HearThis RSS feed from any compatible podcast app.</p>' +
      player +
      '<p class="dg-mix-footnote">The public HearThis podcast feed is live and carries DiggerMan audio episodes. Open it to browse the current episode list or copy the RSS address into a compatible podcast app to subscribe.</p>' +
      '<div class="dg-mix-links">' +
        '<a class="dg-mix-rss" href="' + FEED_URL + '" target="_blank" rel="noopener noreferrer" aria-label="Open the official DiggerMan Mix 2026 podcast episodes and RSS feed">Subscribe to Podcast / RSS ↗</a>' +
        '<a href="' + MIX_PAGE + '">Dedicated Mix &amp; Podcast Page ↗</a>' +
        '<a href="' + CATALOGUE + '">68-track Music Catalogue ↗</a>' +
        '<a href="' + SMARTLINKS + '">Official DiggerMan SmartLinks ↗</a>' +
        '<a href="https://hearthis.at/diggerman/">HearThis Artist Profile ↗</a>' +
      '</div>' +
      '<p class="dg-mix-footnote">Artist references: Dico Dube · Dico Phakathi · Dico Nhlakanipho Dube · Dico Nhlakanipho Phakathi · DiggerMan.</p>';

    const footer = document.querySelector("footer");
    if (footer && footer.parentNode) footer.parentNode.insertBefore(feature, footer);
    else document.body.appendChild(feature);
  }

  function isNetworkPage() {
    const host = (window.location.hostname || "").toLowerCase();
    const path = window.location.pathname || "/";
    if (host === "global-music-submission-portal.pages.dev") {
      return path === "/" || path === "/sitemap.html";
    }
    const isTrackPage = host === "kingpinpkaytee-dot.github.io" &&
      path.startsWith("/diggerman-site/music/tracks/");
    return host === "kingpinpkaytee-dot.github.io" && (NETWORK_PATHS.has(path) || isTrackPage);
  }

  function canonicalUrl(raw) {
    try {
      const u = new URL(raw, window.location.href);
      if (u.protocol !== "http:" && u.protocol !== "https:") return "";
      u.hash = "";
      u.searchParams.delete("utm_source");
      u.searchParams.delete("utm_medium");
      u.searchParams.delete("utm_campaign");
      if (u.hostname === "threads.com") u.hostname = "www.threads.net";
      if (u.hostname === "instagram.com") u.hostname = "www.instagram.com";
      if (u.hostname === "tiktok.com") u.hostname = "www.tiktok.com";
      if (u.hostname === "facebook.com" && !u.pathname.includes("nhlakanipho.dube.75")) u.hostname = "www.facebook.com";
      if (u.hostname === "x.com" && u.pathname === "/@KPkaytee1346") u.pathname = "/KPkaytee1346";
      if (u.pathname.length > 1) u.pathname = u.pathname.replace(/\/+$/, "") + "/";
      return u.href;
    } catch (_) {
      return "";
    }
  }

  function shouldIncludeLink(u, anchor) {
    if (!u || !anchor) return false;
    const host = u.hostname.replace(/^www\./, "").toLowerCase();
    const path = u.pathname || "/";
    const lowerPath = path.toLowerCase();
    const isAsset = [".png",".jpg",".jpeg",".webp",".gif",".svg",".mp4",".pdf",".zip"].some(ext => lowerPath.endsWith(ext));
    const isSearchPath = lowerPath === "/search" || lowerPath.startsWith("/search/");
    const musicHosts = [
      "open.spotify.com","music.apple.com","music.youtube.com","deezer.com","link.deezer.com",
      "tidal.com","listen.tidal.com","amazon.com","music.amazon.com","qobuz.com","shazam.com",
      "soundcloud.com","last.fm","iheart.com","ffm.to","promocards.byspotify.com"
    ];

    if (isAsset) return false;
    if (lowerPath.includes("/music/tracks/")) return false; // Internal catalogue pages are represented by the catalogue itself.
    if (lowerPath.includes("/faq/") || lowerPath.includes("/api/")) return false;
    if (isSearchPath && !musicHosts.includes(host)) return false;
    if (host === "app.hearthis.at") return false;
    if (host === "supabase.com" || host === "dashboard.paystack.com") return false;

    if (host === "global-music-submission-portal.pages.dev") return true;
    if (host === "kingpinpkaytee-dot.github.io") return true;
    if (host === "hearthis.at") {
      return lowerPath.startsWith("/diggerman/") || lowerPath.startsWith("/set/") ||
        lowerPath === "/diggerman" || lowerPath.startsWith("/set/568999-11662975/podcast");
    }
    if (musicHosts.includes(host)) return true;

    if (host === "riddimsworld.com" || host === "musicinafrica.net" || host === "songstats.com" ||
        host === "caribsocial.net" || host === "linkedin.com" || host === "musicbrainz.org" ||
        host === "submitmusic.ca" || host === "discord.com" || host === "reddit.com" ||
        host === "commusicenter.com" || host === "findglocal.com" || host === "artistlauncher.com" ||
        host === "app.artistlauncher.com" || host === "bsky.app" || host === "threads.net" ||
        host === "instagram.com" || host === "tiktok.com" || host === "x.com" || host === "wa.me" ||
        host === "facebook.com" || host === "senscritique.com" || host === "saha.org.za" ||
        host === "wits.ac.za" || host === "uj.ac.za" || host === "joburg.org.za" ||
        host === "letssubmit.com") return true;
    return false;
  }

  function getAnchorText(a) {
    const preferred = a.querySelector(".brand-copy strong,.dg-identity-reference-copy strong,.dg-discovery-copy strong,.dg-social-copy strong,.profile-link-card strong,.brand-copy,.dg-identity-reference-copy");
    let text = preferred ? preferred.textContent : a.textContent;
    return (text || "").replace(/Team[- ]checked destination/ig,"").replace(/↗/g,"").replace(/\s+/g," ").trim();
  }

  function getDescription(a, label) {
    const small = a.querySelector(".brand-copy small,.dg-identity-reference-copy small,.dg-discovery-copy small,.dg-social-copy small,.team-link-check");
    let desc = small ? small.textContent : "";
    desc = (desc || "").replace(/Team[- ]checked destination/ig,"").replace(/↗/g,"").replace(/\s+/g," ").trim();
    if (!desc) {
      const raw = (a.getAttribute("aria-label") || a.getAttribute("title") || "").trim();
      desc = raw.replace(/Destination URL checked by The Kingpin Entertainment team\./ig,"").trim();
    }
    if (!desc || desc.toLowerCase() === label.toLowerCase()) desc = "Official destination in the DiggerMan Phase 16 identity network.";
    return desc.slice(0,145);
  }

  function hasTeamCheck(a, url) {
    return TEAM_CHECKED_URLS.has(url) || a.getAttribute("data-team-checked") === "true" ||
      !!a.querySelector(".team-link-check,.dg-identity-reference-check,.dg-discovery-team-check") ||
      /Destination URL checked by The Kingpin Entertainment team/i.test(a.getAttribute("title") || "");
  }

  function getLogoNode(a) {
    return a.querySelector(".brand-mark,.dg-identity-reference-logo,.dg-discovery-mark,.dg-social-logo,.legacy-link-icon") ||
      a.querySelector("svg");
  }

  function brandKey(u) {
    let h = (u.hostname || "").toLowerCase();
    if (h.startsWith("www.")) h = h.slice(4);
    if (h === "open.spotify.com" || h === "promocards.byspotify.com") return "spotify";
    if (h === "music.apple.com") return "applemusic";
    if (h === "music.youtube.com") return "youtubemusic";
    if (h === "deezer.com" || h === "link.deezer.com") return "deezer";
    if (h === "tidal.com" || h === "listen.tidal.com") return "tidal";
    if (h === "amazon.com" || h === "music.amazon.com") return "amazonmusic";
    if (h === "qobuz.com") return "qobuz";
    if (h === "shazam.com") return "shazam";
    if (h === "soundcloud.com") return "soundcloud";
    if (h === "facebook.com") return "facebook";
    if (h === "instagram.com") return "instagram";
    if (h === "tiktok.com") return "tiktok";
    if (h === "threads.net" || h === "threads.com") return "threads";
    if (h === "x.com") return "x";
    if (h === "linkedin.com") return "linkedin";
    if (h === "musicbrainz.org") return "musicbrainz";
    if (h === "discord.com") return "discord";
    if (h === "reddit.com") return "reddit";
    return "";
  }

  function guessMonogram(label, u) {
    const host = u.hostname.replace(/^www\./,"").split(".")[0];
    const known = {
      "open.spotify":"SP","spotify":"SP","music.apple":"AM","apple":"AM","music.youtube":"YM",
      "youtube":"YT","deezer":"DZ","tidal":"TD","amazon":"AM","qobuz":"QB","shazam":"SZ",
      "soundcloud":"SC","hearthis":"HT","riddimsworld":"AMW","musicinafrica":"MIA",
      "musicbrainz":"MB","findglocal":"FG","commusicenter":"CC","artistlauncher":"AL",
      "global-music-submission-portal":"AF","bsky":"BS","threads":"TH","instagram":"IG",
      "tiktok":"TT","facebook":"FB","linkedin":"in","discord":"DC","reddit":"RE",
      "songstats":"SS","caribsocial":"CS","last":"LF","senscritique":"SC","iheart":"iH",
      "ffm":"♫","wa":"WA","joburg":"CoJ","wits":"W","uj":"UJ","saha":"SAHA"
    };
    if (known[host]) return known[host];
    const words = (label || host).replace(/[^a-z0-9 ]/gi," ").trim().split(/\s+/).filter(Boolean);
    return words.slice(0,2).map(x=>x[0].toUpperCase()).join("") || "↗";
  }

  function categoryFor(u) {
    const h = u.hostname.replace(/^www\./,"").toLowerCase();
    const p = u.pathname.toLowerCase();
    if (h === "kingpinpkaytee-dot.github.io" || h === "global-music-submission-portal.pages.dev") return "Official websites &amp; artist pages";
    if (h === "ffm.to" || h === "promocards.byspotify.com" || p.includes("/podcast")) return "SmartLinks, mixes &amp; podcast";
    if (["open.spotify.com","music.apple.com","music.youtube.com","deezer.com","tidal.com","listen.tidal.com","amazon.com","music.amazon.com","qobuz.com","shazam.com","soundcloud.com","iheart.com","last.fm"].includes(h)) return "Music &amp; streaming platforms";
    if (["facebook.com","instagram.com","threads.net","tiktok.com","x.com","wa.me","linkedin.com","discord.com","reddit.com","bsky.app"].includes(h)) return "Social &amp; community";
    if (["saha.org.za","wits.ac.za","uj.ac.za","joburg.org.za"].includes(h)) return "Riverlea &amp; institutional references";
    return "Artist profiles, directories &amp; metadata";
  }

  function buildCard(item) {
    const a = document.createElement("a");
    a.className = "dg-phase16-link-card";
    a.href = item.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.setAttribute("aria-label", "Open " + item.label + " — DiggerMan network destination");

    const logo = document.createElement("span");
    logo.className = "dg-phase16-card-logo";
    logo.setAttribute("aria-hidden","true");
    if(item.brand) logo.dataset.brand=item.brand;
    if (item.logo) {
      const copy = item.logo.cloneNode(true);
      copy.removeAttribute && copy.removeAttribute("id");
      copy.querySelectorAll && copy.querySelectorAll("[id]").forEach(n=>n.removeAttribute("id"));
      logo.appendChild(copy);
    } else {
      logo.textContent = item.monogram;
    }

    const copy = document.createElement("span");
    copy.className = "dg-phase16-card-copy";
    const title = document.createElement("strong");
    title.textContent = item.label;
    const desc = document.createElement("small");
    desc.textContent = item.description;
    const status = document.createElement("span");
    status.className = "dg-phase16-card-status" + (item.teamChecked ? " is-team-checked" : "");
    status.textContent = item.teamChecked ? "Team-checked destination" : "Public destination";
    copy.append(title,desc,status);

    const arrow = document.createElement("span");
    arrow.className = "dg-phase16-card-arrow";
    arrow.setAttribute("aria-hidden","true");
    arrow.textContent = "↗";
    a.append(logo,copy,arrow);
    return a;
  }

  function addLinkDirectory() {
    if (!document.body || !isNetworkPage()) return;
    const old = document.getElementById("dg-phase16-link-directory");
    if (old) old.remove();

    const links = new Map();
    document.querySelectorAll("a[href]").forEach(a => {
      if (a.closest("#dg-phase16-link-directory")) return;
      const url = canonicalUrl(a.href || a.getAttribute("href"));
      if (!url) return;
      let parsed;
      try { parsed = new URL(url); } catch (_) { return; }
      if (!shouldIncludeLink(parsed,a)) return;

      let label = getAnchorText(a);
      if (!label || label.length > 96) {
        const host = parsed.hostname.replace(/^www\./,"");
        label = parsed.hostname.includes("hearthis.at") ? "DiggerMan Mix 2026 / HearThis" : host;
      }
      if (parsed.hostname === "ffm.to") {
        const slug=parsed.pathname.split("/").filter(Boolean).pop()||"DiggerMan";
        const friendly={
          "celestial-signal":"CELESTIAL SIGNAL SmartLink",
          "celestial-signal-remake":"CELESTIAL SIGNAL Remake SmartLink",
          "celestial-frequency-10":"CELESTIAL FREQUENCY SmartLink",
          "log-drum-supremacy-10":"Log Drum Supremacy SmartLink",
          "no-limits-10":"No Limits SmartLink",
          "lights-out-10":"Lights Out SmartLink",
          "funk-in-the-city-remix-20":"Funk In The City Remix SmartLink",
          "golden-horizon-10":"Golden Horizon SmartLink",
          "heartbeat-of-africa-10":"Heartbeat Of Africa SmartLink",
          "african-night-remix-20":"African Night Remix SmartLink",
          "running-through-the-lights-10":"Running Through The Lights SmartLink",
          "dance-with-the-fire-10":"Dance With The Fire SmartLink",
          "we-are-one-10":"We Are One SmartLink"
        };
        label=friendly[slug]||label;
      }
      if (parsed.hostname === "hearthis.at" && parsed.pathname.includes("podcast")) label="DiggerMan Mix 2026 Podcast & RSS Feed";
      const description=getDescription(a,label);
      const logoSource=getLogoNode(a);
      const checked=hasTeamCheck(a,url);
      const oldItem=links.get(url);
      if(!oldItem) {
        links.set(url,{
          url,label,description,teamChecked:checked,
          logo:logoSource ? logoSource.cloneNode(true) : null,
          monogram:guessMonogram(label,parsed),brand:brandKey(parsed)
        });
      } else {
        oldItem.teamChecked=oldItem.teamChecked||checked;
        if(oldItem.description.startsWith("Official destination") && !description.startsWith("Official destination")) oldItem.description=description;
        if(!oldItem.logo && logoSource) oldItem.logo=logoSource.cloneNode(true);
      }
    });

    if (!links.size) return;
    const section=document.createElement("section");
    section.id="dg-phase16-link-directory";
    section.setAttribute("aria-labelledby","dg-phase16-link-directory-title");
    const heading=document.createElement("h2");
    heading.id="dg-phase16-link-directory-title";
    heading.textContent="DiggerMan Official Link Network";
    const intro=document.createElement("p");
    intro.className="dg-phase16-directory-intro";
    intro.textContent="Every unique official website, artist profile, music destination, social channel and relevant public reference linked from this Phase 16 page is presented below as a visible destination card.";
    section.append(heading,intro);

    const groups=new Map();
    links.forEach(item=>{
      const category=categoryFor(new URL(item.url));
      if(!groups.has(category))groups.set(category,[]);
      groups.get(category).push(item);
    });
    const order=[
      "Official websites &amp; artist pages",
      "Music &amp; streaming platforms",
      "Artist profiles, directories &amp; metadata",
      "Social &amp; community",
      "SmartLinks, mixes &amp; podcast",
      "Riverlea &amp; institutional references"
    ];
    order.forEach(category=>{
      const items=groups.get(category);
      if(!items||!items.length)return;
      const group=document.createElement("div");
      group.className="dg-phase16-directory-group";
      const h3=document.createElement("h3");
      h3.textContent=category.replace(/&amp;/g,"&");
      const grid=document.createElement("div");
      grid.className="dg-phase16-card-grid";
      items.sort((a,b)=>a.label.localeCompare(b.label));
      items.forEach(item=>grid.appendChild(buildCard(item)));
      group.append(h3,grid);
      section.appendChild(group);
    });
    const note=document.createElement("p");
    note.className="dg-phase16-directory-note";
    note.textContent="A Team-checked destination means The Kingpin Entertainment team checked that URL. It is not a platform-issued verification badge, endorsement or guarantee. Unmarked public destinations are shown as public references.";
    section.appendChild(note);

    const mix=document.getElementById("diggerman-mix-rss-widget");
    const footer=document.querySelector("footer");
    if(mix && mix.parentNode) mix.parentNode.insertBefore(section,mix.nextSibling);
    else if(footer && footer.parentNode) footer.parentNode.insertBefore(section,footer);
    else document.body.appendChild(section);
  }

  function init() {
    if (!isNetworkPage()) return;
    addHeadReferences();
    addMixFeature();
    // The Music Catalogue gets its dedicated, categorized, readable destination-card directory.
    // Keep this page-scoped so unrelated Phase 16 surfaces are not changed by this repair.
    if (window.location.pathname === "/diggerman-site/music/" ||
        window.location.pathname === "/diggerman-site/music/index.html") {
      addLinkDirectory();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
