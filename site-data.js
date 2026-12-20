'use strict';
window.YORK_READY=(async()=>{
 if(location.protocol==='http:'||location.protocol==='https:'){
  const get=async(path)=>{const r=await fetch(path,{cache:'no-cache'});if(!r.ok)throw Error('Could not load '+path);return r.json()};
  try{const [catalogue,settings]=await Promise.all([get('content/books.json'),get('content/settings.json')]);if(Array.isArray(catalogue.books))window.YORK_CATALOGUE=catalogue.books;if(settings&&typeof settings==='object')window.YORK_SETTINGS={...window.YORK_SETTINGS,...settings};}catch(error){console.warn('Using packaged catalogue and settings:',error)}
 }
 const settings=window.YORK_SETTINGS||{};
 const localMedia=v=>typeof v==='string'&&/^\/?assets\//.test(v)?v.replace(/^\//,''):typeof v==='string'&&/^https:\/\//i.test(v)?v:'';
 document.querySelectorAll('[data-image]').forEach(el=>{const value=localMedia(settings[el.dataset.image]);if(value)el.src=value;if(el.dataset.alt&&settings[el.dataset.alt])el.alt=settings[el.dataset.alt]});
 document.querySelectorAll('[data-copy]').forEach(el=>{const val=settings[el.dataset.copy];if(typeof val==='string'&&val)el.textContent=val});
 const isHttps=v=>typeof v==='string'&&/^https:\/\//i.test(v);
 document.querySelectorAll('[data-link]').forEach(el=>{let val=settings[el.dataset.link];if(isHttps(val)){el.href=val;el.hidden=false}else el.hidden=true});
 document.querySelectorAll('[data-contact]').forEach(el=>{const email=String(settings.contactEmail||'').trim();if(/^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(email)){el.href='mailto:'+email+'?subject='+encodeURIComponent(settings.contactSubject||'Message for the author');el.hidden=false}else el.hidden=true});
 const links={facebookJoseph:'Joseph York on Facebook',facebookJW:'J.W. York on Facebook',goodreads:'Goodreads',tiktok:'TikTok'};
 document.querySelectorAll('[data-social-links]').forEach(el=>{el.replaceChildren();for(const key of Object.keys(links)){if(!isHttps(settings[key]))continue;const a=document.createElement('a');a.href=settings[key];a.textContent=links[key];a.target='_blank';a.rel='noopener noreferrer';el.append(a)}});
})();
