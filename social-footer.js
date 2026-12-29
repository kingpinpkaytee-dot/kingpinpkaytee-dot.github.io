/* Shared social footer — DiggerMan / The Kingpin */
(()=>{"use strict";
const dgSubmitMusicProfile="https://www.submitmusic.ca/artist/diggerman";
if(document.head&&!document.querySelector('link[rel="me"][href="'+dgSubmitMusicProfile+'"]')){const rel=document.createElement("link");rel.rel="me";rel.href=dgSubmitMusicProfile;document.head.appendChild(rel);}
if(document.head&&!document.querySelector('meta[property="og:see_also"][content="'+dgSubmitMusicProfile+'"]')){const meta=document.createElement("meta");meta.setAttribute("property","og:see_also");meta.content=dgSubmitMusicProfile;document.head.appendChild(meta);}
if(document.head){
 const dgProfileDescription="DiggerMan's public SubmitMusic.ca artist profile connects his Spotify releases with the platform's curated playlist discovery and rotation network.";
 const dgProfilePage={"@type":"WebPage","@id":dgSubmitMusicProfile+"#webpage","url":dgSubmitMusicProfile,"name":"DiggerMan artist profile — SubmitMusic.ca","description":"Public DiggerMan artist profile connecting the artist's Spotify music with SubmitMusic.ca's curated playlist discovery and rotation network.","about":{"@id":"https://kingpinpkaytee-dot.github.io/#musicgroup"}};
 document.querySelectorAll('script[type="application/ld+json"]').forEach(function(el){
  try{
   const data=JSON.parse(el.textContent);const seen=new WeakSet();let changed=false;
   function visit(node){
    if(!node||typeof node!=="object"||seen.has(node))return;seen.add(node);
    if(node["@type"]==="MusicGroup"){
     if(!Array.isArray(node.sameAs))node.sameAs=[];
     if(!node.sameAs.includes(dgSubmitMusicProfile)){node.sameAs.push(dgSubmitMusicProfile);changed=true;}
     if(typeof node.description==="string"&&!/SubmitMusic\.ca/i.test(node.description)){node.description+=" "+dgProfileDescription;changed=true;}
     if(!Array.isArray(node.subjectOf))node.subjectOf=[];
     if(!node.subjectOf.some(function(item){return item&&(item.url===dgSubmitMusicProfile||item["@id"]===dgSubmitMusicProfile+"#webpage");})){node.subjectOf.push(dgProfilePage);changed=true;}
    }
    if(Array.isArray(node))node.forEach(visit);else Object.keys(node).forEach(function(key){visit(node[key]);});
   }
   visit(data);if(changed)el.textContent=JSON.stringify(data);
  }catch(_error){}
 });
}
const dgPhase16Css="https://kingpinpkaytee-dot.github.io/assets/diggerman-phase16-visibility.css?v=20261220-1391";
const dgPhase16Js="https://kingpinpkaytee-dot.github.io/assets/diggerman-mix-rss-network.js?v=20261220-1390";
if(document.head&&!document.querySelector('link[data-dg-phase16-visibility="true"]')){
 const link=document.createElement("link");
 link.rel="stylesheet";link.href=dgPhase16Css;link.dataset.dgPhase16Visibility="true";
 document.head.appendChild(link);
}
if(document.head&&!document.querySelector('script[data-dg-mix-rss-network="true"],script[src*="diggerman-mix-rss-network.js"]')){
 const script=document.createElement("script");
 script.src=dgPhase16Js;script.defer=true;script.dataset.dgMixRssNetwork="true";
 document.head.appendChild(script);
}

if(document.getElementById("kingpin-social-footer"))return;
const profiles=[
["Threads","@nhlakanipho_phakathi","https://www.threads.net/@nhlakanipho_phakathi","threads",'<path d="M18.26 11.1c-.03-3.49-1.92-5.59-5.11-5.59-2.13 0-3.92.96-4.86 2.5l2.06 1.44c.54-.85 1.27-1.54 2.63-1.54 1.53 0 2.32.85 2.54 2.43a15 15 0 0 0-2.23-.17c-4.13 0-6.07 1.87-6.07 4.34s1.94 3.99 4.8 3.99c3.14 0 5.02-2.12 5.78-4.74.8.36 1.35 1.2 1.35 2.47 0 3.39-3.91 5.23-7.22 5.23-4.89 0-8.08-3.2-8.08-8.42 0-6.39 4.22-10.49 9.9-10.49 3.81 0 5.69 1.67 6.97 3.91l2.11-1.47C21.44 2.08 18.33 0 13.66 0 6.23 0 1.17 5.28 1.17 12.93 1.17 19.93 6.12 24 12.02 24c4.88 0 9.81-2.85 9.81-7.72 0-2.54-1.46-4.23-3.57-5.18Z"/>'],
["Instagram","@nhlakanipho_phakathi","https://www.instagram.com/nhlakanipho_phakathi","instagram",'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>'],
["TikTok","@dico_nhlakaniphophakathi","https://www.tiktok.com/@dico_nhlakaniphophakathi","tiktok",'<path d="M14 2h3c.2 2.1 1.4 3.7 4 4v3.2c-1.6 0-3.1-.5-4.2-1.3v7.2a6 6 0 1 1-6-6v3.2a2.8 2.8 0 1 0 2.8 2.8V2Z"/>'],
["X","@KPkaytee1346","https://x.com/KPkaytee1346","x",'<path d="M3 3 21 21M21 3 3 21" stroke-width="2.4"/>'],
["WhatsApp","+27 62 501 0696","https://wa.me/27625010696","whatsapp",'<path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.4L3 20l.9-4.7a8.5 8.5 0 1 1 16.6-3.5Z"/><path d="M8.3 8.1c.3-.6.6-.6 1-.6h.4c.2 0 .4.1.5.4l.8 1.8c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.4 0 .7.5.9 1.3 1.7 2.3 2.2.3.2.5.2.7-.1l.8-.9c.2-.2.4-.3.7-.2l1.7.8"/>'],
["DiggerMan Facebook","Official artist page","https://www.facebook.com/nhlakaniphodube23","facebook",'<path d="M14 21v-8h3l.5-3H14V8c0-.9.3-1.5 1.6-1.5H18V4c-.4-.1-1.5-.2-2.7-.2-2.7 0-4.5 1.6-4.5 4.6V10H8v3h2.8v8H14Z"/>'],
["The Kingpin Facebook","Official company page","https://www.facebook.com/DicoNhlakaniphoPhakathi","facebook",'<path d="M14 21v-8h3l.5-3H14V8c0-.9.3-1.5 1.6-1.5H18V4c-.4-.1-1.5-.2-2.7-.2-2.7 0-4.5 1.6-4.5 4.6V10H8v3h2.8v8H14Z"/>'],
["YouTube Music","DiggerMan official channel","https://music.youtube.com/channel/UCwnuf4hPtc7vdTxVhSFxEAg","youtube",'<circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4V8Z" fill="#111827" stroke="none"/>'],
["DiggerMan Official Hub","Official artist biography, music catalogue & verified destinations","https://kingpinpkaytee-dot.github.io/","artist-hub",'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9 21v-7h6v7"/>'],
["YouTube","Official videos & artist updates • @KingpinPkaytee","https://www.youtube.com/@KingpinPkaytee","youtube-channel",'<path d="M23.5 6.2a3.1 3.1 0 0 0-2.2-2.2C19.4 3.5 12 3.5 12 3.5s-7.4 0-9.3.5A3.1 3.1 0 0 0 .5 6.2 32 32 0 0 0 0 12a32 32 0 0 0 .5 5.8 3.1 3.1 0 0 0 2.2 2.2c1.9.5 9.3.5 9.3.5s7.4 0 9.3-.5a3.1 3.1 0 0 0 2.2-2.2A32 32 0 0 0 24 12a32 32 0 0 0-.5-5.8Z" fill="#ff0033" stroke="none"/><path d="m9.6 15.5 6.5-3.5-6.5-3.5z" fill="#fff" stroke="none"/>'],
["ArtistLauncher Artist Profile","DiggerMan artist identity page","https://app.artistlauncher.com/a/kingpinpkaytee","artistlauncher",'<path d="M14 3h7v7"/><path d="M10 14 21 3"/><path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>']
["SubmitMusic Artist Profile","Public profile & Spotify curator-playlist discovery","https://www.submitmusic.ca/artist/diggerman","submitmusic",'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/><path d="M9 9l12-2"/>'],
];
const style=document.createElement("style");style.id="kingpin-social-footer-style";
style.textContent="#kingpin-social-footer{box-sizing:border-box;width:min(1120px,calc(100% - 32px));margin:38px auto 24px;padding:24px clamp(16px,3vw,28px);border:1px solid rgba(226,190,91,.58);border-top:3px solid #d8b44f;border-radius:18px;background:linear-gradient(135deg,#071326,#101d34 65%,#17233b);color:#fff;font-family:inherit;box-shadow:0 14px 36px rgba(0,0,0,.18)}#kingpin-social-footer *{box-sizing:border-box}#kingpin-social-footer h2{margin:0 0 7px;color:#fff;font-size:clamp(1.15rem,2vw,1.5rem);font-weight:800}#kingpin-social-footer p{margin:0 0 17px;color:rgba(255,255,255,.82);line-height:1.5}#kingpin-social-footer .ksf-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:10px}#kingpin-social-footer a{min-width:0;min-height:62px;display:flex;align-items:center;gap:11px;padding:10px 12px;border:1px solid rgba(255,255,255,.22);border-radius:12px;background:#fff;color:#172033!important;border-color:#d7dfe8;text-decoration:none!important;box-shadow:0 4px 12px rgba(0,0,0,.08)}#kingpin-social-footer a:hover,#kingpin-social-footer a:focus-visible{border-color:#d5ad3c;background:#fffaf0;outline:2px solid #d5ad3c;outline-offset:2px}#kingpin-social-footer .ksf-icon{flex:0 0 38px;width:38px;height:38px;display:grid;place-items:center;border-radius:10px;background:#fff;color:#172033}#kingpin-social-footer .ksf-icon svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}#kingpin-social-footer .ksf-copy{display:flex;min-width:0;flex-direction:column;gap:3px}#kingpin-social-footer strong{color:#172033!important;font-size:.88rem;line-height:1.2}#kingpin-social-footer small{color:#526078!important;font-size:.74rem;line-height:1.3;overflow-wrap:anywhere}#kingpin-social-footer .ksf-arrow{margin-left:auto;color:#e8c56c;font-size:1.15rem}#kingpin-social-footer .ksf-instagram .ksf-icon{color:#d62976;background:#fff0f7}#kingpin-social-footer .ksf-whatsapp .ksf-icon{color:#128c4a;background:#e9fff2}#kingpin-social-footer .ksf-facebook .ksf-icon{color:#1877f2;background:#edf4ff}#kingpin-social-footer .ksf-youtube .ksf-icon{color:#f03;background:#fff0f1}#kingpin-social-footer .ksf-artistlauncher .ksf-icon{color:#2563eb;background:#eff6ff}@media(max-width:600px){#kingpin-social-footer{width:calc(100% - 24px);margin:26px auto 18px;padding:18px 14px}#kingpin-social-footer .ksf-grid{grid-template-columns:1fr}}";
style.textContent += "#kingpin-social-footer .ksf-submitmusic .ksf-icon{flex:0 0 124px;width:124px;min-width:124px;background:#fff;border:1px solid #dcefe5;padding:2px 4px}#kingpin-social-footer .ksf-submitmusic .ksf-icon img{display:block;width:100%;height:auto;max-height:34px;object-fit:contain}.dg-social-dashboard .dg-social-link--submitmusic .dg-social-logo{background:#fff!important;color:#16a36a!important}.dg-social-dashboard .dg-social-link--submitmusic .dg-social-brand-logo{display:block;width:112px;max-width:100%;height:auto;object-fit:contain}";
style.textContent += ".dg-social-dashboard .dg-social-link--youtube-channel .dg-social-logo{background:#fff0f1!important;color:#ff0033!important}.dg-social-dashboard .dg-social-link--youtube-channel .dg-social-icon{fill:currentColor!important;color:#ff0033!important}";/* FindGlocal currently serves an empty badge SVG; this local fallback keeps the directory link visible and accessible. */
style.textContent += ".ksf-findglocal-badge{display:flex;flex-direction:column;justify-content:center;align-items:center;width:100%;margin:14px auto 0;min-height:48px}.ksf-findglocal-badge .ksf-findglocal-link{display:inline-flex!important;align-items:center;justify-content:center;gap:8px;width:163px;height:48px;min-height:48px!important;margin:0 auto;padding:5px 8px!important;border:1px solid #cbd5df!important;border-radius:8px!important;background:#fff!important;color:#0b3b54!important;-webkit-text-fill-color:#0b3b54!important;box-shadow:0 3px 9px rgba(0,0,0,.18)!important;text-decoration:none!important;line-height:1!important}.ksf-findglocal-badge .ksf-findglocal-link:hover,.ksf-findglocal-badge .ksf-findglocal-link:focus-visible{border-color:#0876a8!important;outline:2px solid #87cfe9;outline-offset:2px}.ksf-findglocal-mark{display:grid;place-items:center;flex:0 0 32px;width:32px;height:32px;border-radius:8px;background:#e4f2ea;color:#219653}.ksf-findglocal-mark svg{display:block;width:22px;height:22px}.ksf-findglocal-copy{display:flex;flex-direction:column;align-items:flex-start;gap:3px;min-width:0;color:#0b3b54!important;-webkit-text-fill-color:#0b3b54!important}.ksf-findglocal-copy small{color:#4b5563!important;-webkit-text-fill-color:#4b5563!important;font-size:7px!important;font-weight:800!important;line-height:1;letter-spacing:.06em}.ksf-findglocal-copy strong{color:#0b3b54!important;-webkit-text-fill-color:#0b3b54!important;font-size:13px!important;line-height:1.1}.ksf-findglocal-caption{display:block;margin-top:6px;color:rgba(255,255,255,.82);font-size:.72rem;text-align:center;line-height:1.35}";document.head.appendChild(style);
function addFindGlocalBadge(container){
 if(!container||container.querySelector(".ksf-findglocal-badge"))return;
 const badge=document.createElement("div");
 badge.className="ksf-findglocal-badge";
 badge.setAttribute("aria-label","DiggerMan public artist directory listing — Featured on FindGlocal");
 badge.innerHTML='<a class="ksf-findglocal-link" href="https://www.findglocal.com/l/942360285829805" target="_blank" rel="noopener noreferrer" aria-label="Open DiggerMan featured artist directory listing on FindGlocal" title="DiggerMan artist directory listing — Featured on FindGlocal"><span class="network-link-logo ksf-findglocal-mark" aria-hidden="true" style="display:grid;place-items:center;flex:0 0 32px;width:32px;height:32px;border-radius:8px;background:#e4f2ea;color:#219653"><svg viewBox="0 0 24 24" focusable="false"><path d="M12 22s7-7.1 7-13a7 7 0 1 0-14 0c0 5.9 7 13 7 13Z" fill="#219653"/><circle cx="12" cy="9" r="2.5" fill="#fff"/></svg></span><span class="ksf-findglocal-copy"><small>FEATURED ON</small><strong>FindGlocal</strong></span></a><span class="ksf-findglocal-caption">DiggerMan artist directory listing on FindGlocal</span>';
 container.appendChild(badge);
}
function connectFindGlocalToDiggerManEntity(){
 const directoryUrl="https://www.findglocal.com/ZA/Pongola/942360285829805/DiggerMan";
 function walk(node){
  if(!node||typeof node!=="object")return false;
  if(Array.isArray(node)){let changed=false;node.forEach(item=>{changed=walk(item)||changed;});return changed;}
  const type=node["@type"];
  const musicGroup=type==="MusicGroup"||(Array.isArray(type)&&type.includes("MusicGroup"));
  let changed=false;
  if(musicGroup&&node.name==="DiggerMan"){
   if(!Array.isArray(node.sameAs))node.sameAs=node.sameAs?[node.sameAs]:[];
   if(!node.sameAs.includes(directoryUrl)){node.sameAs.push(directoryUrl);changed=true;}
  }
  Object.values(node).forEach(value=>{changed=walk(value)||changed;});
  return changed;
 }
 document.querySelectorAll('script[type="application/ld+json"]').forEach(script=>{
  try{
   const data=JSON.parse(script.textContent||"");
   if(walk(data))script.textContent=JSON.stringify(data);
  }catch(_){/* Leave malformed or non-JSON-LD scripts untouched. */}
 });
}
connectFindGlocalToDiggerManEntity();
const existing=document.querySelector("#diggerman-social-dashboard,.dg-social-dashboard");
const grid=existing&&existing.querySelector(".dg-social-grid");
if(grid){const anchors=Array.from(grid.querySelectorAll("a[href]"));const hrefs=new Set(anchors.map(a=>a.href));profiles.forEach(p=>{if((p[3]!=="facebook"&&anchors.some(a=>a.classList.contains("dg-social-link--"+p[3])))||hrefs.has(p[2]))return;const a=document.createElement("a");a.className="dg-social-link dg-social-link--"+p[3];a.href=p[2];a.target="_blank";a.rel="noopener noreferrer";a.title=p[3]==="youtube-channel"?"Official DiggerMan YouTube social doorway for music videos, visual releases and artist updates; separate from YouTube Music.":p[0]+" — "+p[1];a.setAttribute("aria-label",p[3]==="youtube-channel"?"Visit DiggerMan’s official YouTube social channel @KingpinPkaytee. This is the managed video and artist-update doorway, separate from YouTube Music.":p[0]+" — "+p[1]);const brandMark=p[3]==="submitmusic"?'<img class="dg-social-brand-logo" src="https://kingpinpkaytee-dot.github.io/assets/submitmusic-logo.svg" alt="Submit Music.ca logo" loading="lazy" decoding="async">':'<svg class="dg-social-icon" role="img" aria-label="'+p[3]+' logo" viewBox="0 0 24 24" fill="currentColor">'+p[4]+'</svg>';a.innerHTML='<span class="dg-social-logo">'+brandMark+'</span><span class="dg-social-copy"><strong>'+p[0]+'</strong><small>'+p[1]+'</small></span><span class="dg-social-arrow">↗</span>';grid.appendChild(a);});addFindGlocalBadge(existing);return;}
const section=document.createElement("section");section.id="kingpin-social-footer";section.setAttribute("aria-label","Official DiggerMan and The Kingpin social network links");
section.innerHTML='<h2>Connect with DiggerMan &amp; The Kingpin</h2><p>Follow the official social profiles or contact directly. Visit the DiggerMan Official Hub for the artist biography, music catalogue and official destinations, or open the managed YouTube channel for videos and artist updates. These two destinations are connected; YouTube Music remains the separate DSP artist profile. DiggerMan’s public SubmitMusic.ca artist profile also connects his Spotify music with curator-playlist discovery and rotation.</p><div class="ksf-grid">'+profiles.map(p=>{const brandMark=p[3]==="submitmusic"?'<img src="https://kingpinpkaytee-dot.github.io/assets/submitmusic-logo.svg" alt="Submit Music.ca logo" loading="lazy" decoding="async">':'<svg role="img" aria-label="'+p[3]+' logo" viewBox="0 0 24 24">'+p[4]+'</svg>';return '<a class="ksf-'+p[3]+'" href="'+p[2]+'" target="_blank" rel="noopener noreferrer" title="'+(p[3]=== "youtube-channel" ? "Official DiggerMan YouTube social doorway for music videos, visual releases and artist updates; connected to the DiggerMan Official Hub and separate from YouTube Music." : p[3]=== "artist-hub" ? "Official DiggerMan Hub: biography, music catalogue and official destinations; connected to the @KingpinPkaytee YouTube channel." : p[0]+" — "+p[1])+'" aria-label="'+(p[3]=== "youtube-channel" ? "Visit DiggerMan’s official YouTube social channel @KingpinPkaytee, connected to the DiggerMan Official Hub." : p[3]=== "artist-hub" ? "Visit the DiggerMan Official Hub for biography, catalogue and official artist destinations." : "Open "+p[0])+'"><span class="ksf-icon">'+brandMark+'</span><span class="ksf-copy"><strong>'+p[0]+'</strong><small>'+p[1]+'</small></span><span class="ksf-arrow" aria-hidden="true">↗</span></a>';}).join("")+'</div>';
addFindGlocalBadge(section);
const footer=document.querySelector("footer");if(footer&&footer.parentNode)footer.parentNode.insertBefore(section,footer);else document.body.appendChild(section);
})();