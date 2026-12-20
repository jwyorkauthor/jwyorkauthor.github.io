document.addEventListener('DOMContentLoaded',()=>{
  const toggle=document.querySelector('.nav-toggle'),nav=document.querySelector('.nav');
  if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open))});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));}
  const filters=document.querySelectorAll('[data-filter]'), cards=document.querySelectorAll('[data-audience]'), count=document.querySelector('#filter-count');
  filters.forEach(btn=>btn.addEventListener('click',()=>{filters.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));let n=0;cards.forEach(card=>{card.hidden=btn.dataset.filter!=='all'&&card.dataset.audience!==btn.dataset.filter;if(!card.hidden)n++});if(count)count.textContent=n+' series shown';}));
});
