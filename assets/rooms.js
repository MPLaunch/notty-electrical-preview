(function(){
var d=document,$=function(s,r){return (r||d).querySelector(s)},$$=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
/* tap a room, see a real job, add it to the quote */
var N=window.NQ,q=N.q,tray=$('.tray');
function marks(){
  $$('.hot').forEach(function(h){h.classList.toggle('add',N.has(h.dataset.name))});
  tray.innerHTML='';var t=d.createElement('span');t.textContent=q.length?(q.length===1?'1 thing on your quote.':q.length+' things on your quote.'):'Nothing on your quote yet.';tray.appendChild(t);
  if(q.length){var a=d.createElement('a');a.href='#quote';a.className='txt';a.textContent='Finish my quote';tray.appendChild(a)}
}
function show(r,user){
  $$('.hot').forEach(function(h){var on=h.dataset.r===r;h.classList.toggle('on',on);h.setAttribute('aria-pressed',on)});
  $$('.job').forEach(function(j){j.classList.toggle('on',j.id==='job-'+r)});
  if(user&&innerWidth<1080){var b=$('#job-'+r).getBoundingClientRect();if(b.top>innerHeight*.62)scrollBy({top:b.top-innerHeight*.42,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
}
$$('.hot').forEach(function(h){h.setAttribute('role','button');
  h.addEventListener('click',function(e){e.preventDefault();show(h.dataset.r,1)});
  h.addEventListener('keydown',function(e){if(e.key===' '){e.preventDefault();show(h.dataset.r,1)}})});
show('bathroom');N.after.push(marks);marks();
})();
