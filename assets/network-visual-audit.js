/* Network-wide contrast and branded-link repair. No external assets or tracking. */
(()=>{
  'use strict';
  const svg=(body)=>`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${body}</svg>`;
  const brands={
    spotify:{name:'Spotify',mark:svg('<circle cx="12" cy="12" r="10" fill="currentColor" stroke="none"/><path d="M6.4 9.3c3.7-1.1 7.8-.7 11.1 1.3M7.1 12.1c3- .8 6.3-.4 9 1.2M7.8 14.7c2.4-.6 4.9-.3 6.9 1" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/>'),cls:'spotify'},
    apple:{name:'Apple Music',mark:svg('<path d="M15.8 3.2v12.4a3.1 3.1 0 1 1-1.7-2.8V7.1L8.7 8.5v9a3.1 3.1 0 1 1-1.7-2.8V7.1z"/>'),cls:'apple'},
    youtube:{name:'YouTube Music',mark:svg('<rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="m10 8.2 5.6 3.8-5.6 3.8z" fill="#fff" stroke="none"/>'),cls:'youtube'},
    deezer:{name:'Deezer',mark:svg('<path d="M3 15h3v5H3zm4.5-3H11v8H7.5zm4.5-3H16v11h-4zm4.5-3H21v14h-4.5z"/>'),cls:'deezer'},
    tidal:{name:'TIDAL',mark:svg('<path d="m12 3 4 4-4 4-4-4zm-6 6 4 4-4 4-4-4zm12 0 4 4-4 4-4-4zm-6 6 4 4-4 4-4-4z"/>'),cls:'tidal'},
    soundcloud:{name:'SoundCloud',mark:svg('<path d="M3 13.5a2.8 2.8 0 0 1 2-2.7 4.7 4.7 0 0 1 8.9-1.3A3.5 3.5 0 1 1 18 16H5.2A2.2 2.2 0 0 1 3 13.8z"/>'),cls:'soundcloud'},
    hearthis:{name:'HearThis',mark:svg('<path d="M4 6v12M8 9v6m4-10v14m4-11v8m4-10v12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'),cls:'hearthis'},
    musicbrainz:{name:'MusicBrainz',mark:'MB',cls:'musicbrainz'},
    instagram:{name:'Instagram',mark:svg('<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2"/>'),cls:'instagram'},
    facebook:{name:'Facebook',mark:svg('<path d="M13.8 21v-8h2.8l.5-3h-3.3V8c0-.9.3-1.5 1.6-1.5h1.8V3.8c-.4-.1-1.5-.2-2.7-.2-2.7 0-4.5 1.6-4.5 4.6V10H7.2v3H10v8z"/>'),cls:'facebook'},
    threads:{name:'Threads',mark:'@',cls:'threads'}, x:{name:'X',mark:'X',cls:'x'},
    tiktok:{name:'TikTok',mark:'♪',cls:'tiktok'}, whatsapp:{name:'WhatsApp',mark:'WA',cls:'whatsapp'},
    linkedin:{name:'LinkedIn',mark:'in',cls:'linkedin'}, digger:{name:'DiggerMan',mark:'D',cls:'digger'},
    kingpin:{name:'The Kingpin Entertainment',mark:'K',cls:'kingpin'},generic:{name:'Link',mark:'↗',cls:'generic'}
  };
  function getBrand(href){
    let host='';try{host=new URL(href,location.href).hostname.toLowerCase()}catch{}
    const full=(host+' '+href).toLowerCase();
    if(full.includes('spotify'))return brands.spotify;
    if(full.includes('apple.com')||full.includes('applemusic'))return brands.apple;
    if(full.includes('youtube')||full.includes('youtu.be'))return brands.youtube;
    if(full.includes('deezer'))return brands.deezer;
    if(full.includes('tidal'))return brands.tidal;
    if(full.includes('soundcloud'))return brands.soundcloud;
    if(full.includes('hearthis'))return brands.hearthis;
    if(full.includes('musicbrainz'))return brands.musicbrainz;
    if(full.includes('instagram'))return brands.instagram;
    if(full.includes('facebook'))return brands.facebook;
    if(full.includes('threads'))return brands.threads;
    if(full.includes('tiktok'))return brands.tiktok;
    if(full.includes('wa.me')||full.includes('whatsapp'))return brands.whatsapp;
    if(full.includes('linkedin'))return brands.linkedin;
    if(full.includes('kingpinpkaytee-dot.github.io'))return brands.digger;
    if(full.includes('mailto:'))return {...brands.generic,name:'Email'};
    if(host){const name=host.replace(/^www\./,'').split('.')[0];return {...brands.generic,name,mark:name.slice(0,2).toUpperCase()||'↗'}}
    return brands.digger;
  }
  function cardAlreadyExists(a){
    if(a.querySelector('.brand-mark,.dg-social-logo,.network-link-logo,.ksf-icon'))return true;
    const c=[...a.classList].join(' ').toLowerCase();
    return /team-outbound-link|profile-link-card|identity-reference-link|dsp-link-card|dg-social-link|dg-discovery-link|connect-card|ksf-/.test(c);
  }
  function inProtectedNavigation(a){
    return !!a.closest('nav,header,table,#kingpin-social-footer,.ksf-grid,.navlinks,[role="navigation"]');
  }
  function inExistingCard(a){
    return !!a.parentElement?.closest('.card,.gallery-card,.article,.link-card,.profile-card,.network-link-card,.team-outbound-link,.profile-link-card,.identity-card,.dg-discovery-panel,.dg-social-grid,.dg-social-dashboard');
  }
  function addCardLogo(a){
    const b=getBrand(a.getAttribute('href')||'');
    a.classList.add('network-link-card');
    a.dataset.networkBrand=b.cls;
    const logo=document.createElement('span');
    logo.className='network-link-logo network-link-logo--'+b.cls;
    logo.setAttribute('aria-hidden','true');
    const logoColors={spotify:'#147d43',apple:'#111827',youtube:'#f03',deezer:'#7b61ff',tidal:'#111827',soundcloud:'#ff5500',hearthis:'#ff4500',musicbrainz:'#ba478f',instagram:'#d62976',facebook:'#1877f2',threads:'#111827',x:'#111827',tiktok:'#111827',whatsapp:'#147d43',linkedin:'#0a66c2',digger:'#d5ad3c',kingpin:'#d5ad3c',generic:'#d5ad3c'};
    const logoColor=logoColors[b.cls]||'#d5ad3c';
    logo.style.setProperty('color',logoColor,'important');
    logo.style.setProperty('-webkit-text-fill-color',logoColor,'important');
    if(typeof b.mark==='string'&&b.mark.startsWith('<svg'))logo.innerHTML=b.mark; else logo.textContent=b.mark;
    const markSvg=logo.querySelector('svg');
    if(markSvg)markSvg.style.setProperty('color',logoColor,'important');
    a.insertBefore(logo,a.firstChild);
    for(const [property,value] of Object.entries({'background-color':'#fff','color':'#172033','-webkit-text-fill-color':'#172033','text-shadow':'none'}))a.style.setProperty(property,value,'important');
    for(const child of a.querySelectorAll(':not(.network-link-logo):not(.network-link-logo *)'))for(const [property,value] of Object.entries({'color':'#172033','-webkit-text-fill-color':'#172033','text-shadow':'none'}))child.style.setProperty(property,value,'important');
    if(!a.getAttribute('aria-label')&&!a.textContent.trim())a.setAttribute('aria-label',b.name);
  }
  function repairLinks(){
    for(const a of document.querySelectorAll('a[href]')){
      const href=a.getAttribute('href')||'';
      if(!href||/^\s*(#|javascript:|data:)/i.test(href)||inProtectedNavigation(a))continue;
      if(a.hasAttribute('download')||a.closest('[hidden],[aria-hidden="true"]'))continue;
      if(cardAlreadyExists(a))continue;
      const parentCard=inExistingCard(a);
      const cardish=/\b(btn|button|dsp|actions|link-card|platform-link|cta)\b/i.test([a.className||'',a.parentElement?.className||''].join(' '));
      const linkIsExternal=/^(https?:)?\/\//i.test(href)||/^(mailto:|tel:)/i.test(href);
      if(linkIsExternal||cardish||href.startsWith("/")||!/^\s*#/.test(href))addCardLogo(a);
    }
  }
  function markSurfaces(){
    const elements=[document.documentElement,...document.body.querySelectorAll('*')];
    for(const el of elements){
      if(el.matches('script,style,svg,path,meta,link,.network-link-logo'))continue;
      const s=getComputedStyle(el), image=s.backgroundImage&&s.backgroundImage!=='none'&&(/url\(/i.test(s.backgroundImage)||/linear-gradient|radial-gradient/i.test(s.backgroundImage));
      if(image)el.classList.add('network-image-surface');
      const m=s.backgroundColor.match(/rgba?\(([^)]+)\)/i);
      if(!m)continue;
      const n=m[1].split(/[,/ ]+/).filter(Boolean).map(Number),r=n[0],g=n[1],b=n[2],a=n.length>3?n[3]:1;
      if(a>.88&&r>=220&&g>=220&&b>=220)el.classList.add('network-white-surface');
      else if(!image&&a>.76&&r<90&&g<115&&b<150)el.classList.add('network-dark-surface');
    }
    for(const el of document.querySelectorAll('h1,h2,h3,h4,h5,h6,p,li,small,span,strong,em,blockquote,figcaption,dt,dd,label,summary,a')){
      if(el.closest('.network-link-card,.network-link-logo,.brand-mark,.dg-social-logo'))continue;
      const surface=el.closest('.network-white-surface,.network-dark-surface,.network-image-surface');
      if(!surface)continue;
      const color=surface.classList.contains('network-white-surface')?'#172033':'#fff';
      for(const [property,value] of Object.entries({'color':color,'-webkit-text-fill-color':color,'opacity':'1','text-shadow':color==='#fff'?'0 1px 8px rgba(0,0,0,.62)':'none'}))el.style.setProperty(property,value,'important');
    }
  }
  let mutationObserver=null,refreshPending=false;
  function observeDynamicContent(){
    if(!document.body||mutationObserver)return;
    mutationObserver=new MutationObserver(records=>{
      if(refreshPending||!records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1)))return;
      refreshPending=true;
      requestAnimationFrame(()=>{refreshPending=false;repairLinks();markSurfaces()});
    });
    mutationObserver.observe(document.body,{childList:true,subtree:true});
  }
  function run(){repairLinks();markSurfaces();observeDynamicContent()}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run();
  window.addEventListener('load',()=>{repairLinks();markSurfaces()},{once:true});
})();
