'use strict';
(() => {
async function boot(){
await window.YORK_READY;
const raw=Array.isArray(window.YORK_CATALOGUE)?window.YORK_CATALOGUE:[];
const slug=s=>String(s||'').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'book';
const knownSeries=new Map(raw.filter(b=>b.series&&b.seriesId).map(b=>[b.author+'|'+b.series.toLowerCase(),b.seriesId]));
const items=raw.map(b=>{const id=b.id||slug(b.author+'-'+b.title);const seriesId=b.series?knownSeries.get(b.author+'|'+b.series.toLowerCase())||slug(b.author+'-'+b.series):id;return {...b,id,seriesId,cover:(b.cover||'').replace(/^\/assets\//,'assets/'),video:(b.video||'').replace(/^\/assets\//,'assets/')}});
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safe=v=>/^(https:\/\/|assets\/)/i.test(v||'')?String(v):'';
const image=v=>/^(data:image\/(png|jpeg|webp|gif);base64,|assets\/|https:\/\/)/i.test(v||'')?esc(v):'';
const groupKey=b=>b.seriesId||b.id;
const grouped=new Map();for(const b of items){const key=groupKey(b);if(!grouped.has(key))grouped.set(key,[]);grouped.get(key).push(b)}
const groups=[...grouped].map(([id,books])=>({id,books:books.sort((a,b)=>Number(a.number||0)-Number(b.number||0)),first:books[0]}));
const seriesURL=id=>'series.html?id='+encodeURIComponent(id);
const action=(label,url,ext=false)=>url?'<a class="btn" href="'+esc(url)+'"'+(ext?' target="_blank" rel="noopener noreferrer"':'')+'>'+esc(label)+'</a>':'';
function artwork(b){const src=image(b.cover);return src?'<img src="'+src+'" loading="lazy" alt="'+esc((b.coverKind||'Book cover')+' — '+b.title)+'">':'<div class="title-art">'+esc(b.title)+'<small>Cover pending</small></div>'}
function card(g){const b=g.first,art=g.books.find(x=>x.cover)||b, name=b.series||b.title;return '<article class="series-card"><div class="visual">'+artwork(art)+'</div><div class="inside"><div class="meta">'+esc(b.genre||'Fiction')+'</div><h3>'+esc(name)+'</h3><p>'+esc(b.seriesDescription||b.description||'Details coming soon.')+'</p><p class="meta">'+g.books.length+' '+(g.books.length===1?'book':'books')+'</p>'+action(b.series?'Explore series':'View book',seriesURL(g.id))+'</div></article>'}
function show(grid,mode){let list=groups;if(mode==='young')list=groups.filter(g=>g.first.author==='Joseph York');if(mode==='adult')list=groups.filter(g=>g.first.author==='J.W. York');if(mode==='home')list=groups.slice(0,3);grid.innerHTML=list.map(card).join('')||'<p>No books listed yet.</p>';const count=document.querySelector('#filter-count');if(count)count.textContent=list.length+' '+(list.length===1?'collection':'collections')+' shown'}

 const menu=document.querySelector('.nav-toggle'),nav=document.querySelector('.nav');if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))})}
 const grid=document.querySelector('[data-catalogue]');if(grid){show(grid,grid.dataset.catalogue);document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===button)));show(grid,button.dataset.filter)}))}
 const detail=document.querySelector('[data-series-page]');if(detail){const id=new URLSearchParams(location.search).get('id');const g=groups.find(x=>x.id===id);if(!g){detail.innerHTML='<section class="section"><div class="wrap"><h1>Book not found</h1><p><a href="books.html">Return to the catalogue</a></p></div></section>';return}
 const b=g.first,name=b.series||b.title;document.title=name+' | York Author';detail.innerHTML='<section class="pagehead"><div class="wrap"><div class="crumb"><a href="books.html">Books</a> / '+esc(b.author)+'</div><h1>'+esc(name)+'</h1><p>'+esc(b.seriesDescription||b.genre)+'</p></div></section><section class="section"><div class="wrap"><h2>'+(b.series?'Reading order':'About the book')+'</h2>'+g.books.map(x=>'<article class="book-feature catalogue-book" id="'+esc(x.id)+'"><div>'+artwork(x)+'<p class="meta">'+esc(x.cover?x.coverKind||'Book cover':'Cover pending')+'</p></div><div><p class="meta">'+(x.series?'Book '+esc(x.number)+' · ':'')+esc(x.status)+'</p><h2>'+esc(x.title)+'</h2><p>'+esc(x.genre)+'</p>'+(x.date?'<p>Publication date: '+esc(x.date)+'</p>':'')+'<p class="preserve-lines">'+esc(x.description)+'</p><div class="actions">'+action(x.amazonLabel||'View on Amazon',safe(x.amazon),true)+(x.video?action('Watch trailer','trailers.html#'+encodeURIComponent(x.id)):'')+'</div></div></article>').join('')+'</div></section>'}
 const videos=document.querySelector('[data-video-catalogue]');if(videos){const list=items.filter(x=>safe(x.video));videos.innerHTML=list.map(x=>{const media=safe(x.video),direct=/\.mp4(?:\?|$)|\.webm(?:\?|$)/i.test(x.video);return '<article class="video-card" id="'+esc(x.id)+'">'+(direct?'<video controls playsinline preload="metadata"'+(image(x.cover)?' poster="'+image(x.cover)+'"':'')+' src="'+esc(media)+'" aria-label="'+esc(x.title)+' trailer"></video>':action('Watch video',media,true))+'<p class="meta">'+esc(x.videoLabel||'Promotional video')+'</p><h3>'+esc(x.title)+'</h3>'+action('Explore book',seriesURL(groupKey(x)))+'</article>'}).join('')||'<p>No trailers available yet.</p>'}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
