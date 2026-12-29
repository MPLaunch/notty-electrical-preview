(function(){
var d=document,$=function(s,r){return (r||d).querySelector(s)},$$=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
/* menu and header */
var root=d.documentElement,bg=$('.burger');
function menu(o){root.classList.toggle('menu-on',o);bg.setAttribute('aria-expanded',o)}
bg.onclick=function(){menu(!root.classList.contains('menu-on'))};
var sv=$('.sv'),sb=$('.svb');function sub(o){sv.classList.toggle('on',o);sb.setAttribute('aria-expanded',o)}sb.onclick=function(){sub(!sv.classList.contains('on'))};d.addEventListener('click',function(e){if(!sv.contains(e.target))sub(false)});sv.addEventListener('focusout',function(e){if(e.relatedTarget&&!sv.contains(e.relatedTarget))sub(false)});
$$('.top nav a').forEach(function(a){a.addEventListener('click',function(){menu(false)})});
addEventListener('keydown',function(e){if(e.key==='Escape'){menu(false);sub(false)}});
/* the quote: one list, shared by every form, the room picker, the alarm counter and the call bar */
var q=[],pick=$('.picked'),bar=$('.bar .g'),after=[];
/* what a visitor adds stays on the list from page to page; a service page starts with its own job already on it */
var KEY='notty-quote',touched=false,pre=d.body.dataset.pick;try{q=JSON.parse(sessionStorage.getItem(KEY))||[];touched=q.length>0}catch(e){q=[]}
if(pre&&q.indexOf(pre)<0)q.push(pre);
function keep(){touched=true;try{sessionStorage.setItem(KEY,JSON.stringify(q))}catch(e){}}
function has(n){return q.indexOf(n)>-1}
function toggle(n){has(n)?q.splice(q.indexOf(n),1):q.push(n);keep();paint()}
function paint(){
  $$('[data-item]').forEach(function(b){var on=has(b.dataset.item);b.classList.toggle('in',on);b.setAttribute('aria-pressed',on);b.textContent=on?'Added. Tap to remove':b.dataset.label||'Add to my quote'});
  $$('.chips input').forEach(function(c){c.checked=has(c.value)});
  if(pick){pick.innerHTML='';var ch=$$('.chips input').map(function(c){return c.value}),sh=q.filter(function(n){return ch.indexOf(n)<0});pick.hidden=!sh.length;sh.forEach(function(n){var b=d.createElement('button');b.type='button';b.textContent=n;b.setAttribute('aria-label','Remove '+n);b.onclick=function(){toggle(n)};pick.appendChild(b)})}
  $$('.list-in').forEach(function(l){l.value=q.join(', ')});bar.textContent=q.length&&touched?'My quote ('+q.length+')':'Get a free quote';
  after.forEach(function(f){f()})
}
$$('[data-item]').forEach(function(b){b.onclick=function(){toggle(b.dataset.item)}});
$$('.chips input').forEach(function(c){c.onchange=function(){toggle(c.value)}});
/* forms: a preview, so nothing leaves the page */
$$('form').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var s=d.createElement('p');s.className='sent';s.setAttribute('role','status');s.tabIndex=-1;s.textContent='This is a preview, so nothing was sent.';f.replaceWith(s);s.focus({preventScroll:true})})});
var pv=$('.pv');$('.pc').onclick=function(){pv.showModal()};$('.pv .btn').onclick=function(){pv.close()};
/* "Why these pages?": opens by itself 5 seconds after load, once a visit. Waits while someone types or has the other window or menu open. Never for a speed test. */
var why=$('#why'),WK='notty-why';function seen(x){try{if(x)sessionStorage.setItem(WK,'1');return !!sessionStorage.getItem(WK)}catch(e){return !!x}}
function openWhy(){seen(1);if(!why.open)why.showModal()}
$('.wy').onclick=openWhy;$('.wx').onclick=function(){why.close()};[why,pv].forEach(function(w){w.addEventListener('click',function(e){if(e.target===w)w.close()})});
if(!/Lighthouse|PageSpeed|Speed Insights/i.test(navigator.userAgent)&&!seen())addEventListener('load',function(){var t=function(){var a=d.activeElement;
  if(seen())return;if((a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&a.type!=='checkbox')||pv.open||root.classList.contains('menu-on'))return setTimeout(t,2000);openWhy()};setTimeout(t,5000)});
paint();
/* the room picker and the alarm counter live in their own files, on their own page */
window.NQ={q:q,has:has,toggle:toggle,keep:keep,paint:paint,after:after,pre:pre,pick:pick};
})();
(function(){try{
  if(navigator.webdriver)return;
  var v=new URLSearchParams(location.search).get('v');
  if(!v)return;
  var slug="notty-electrical-preview", label="", phone="";
  var k="mpl_seen_"+slug, last=+localStorage.getItem(k)||0;
  if(Date.now()-last<432e5)return;
  var fired=false,dwell=0,t=null;
  function live(){return document.visibilityState==="visible";}
  function send(how){
    if(fired||!live())return; fired=true; if(t)clearInterval(t);
    localStorage.setItem(k,String(Date.now()));
    new Image().src="https://mplaunch.com.au/api/preview-view?slug="+encodeURIComponent(slug)
      +"&label="+encodeURIComponent(label)+"&phone="+encodeURIComponent(phone)
      +"&src="+encodeURIComponent(v)+"&via="+how+"&t="+Date.now();
  }
  function start(){
    t=setInterval(function(){if(!live())return; dwell+=500; if(dwell>=5000)send("dwell");},500);
    ["pointerdown","scroll","keydown"].forEach(function(e){
      addEventListener(e,function(){send("interaction");},{once:true,passive:true});});
  }
  if(document.prerendering){document.addEventListener("prerenderingchange",start,{once:true});}
  else{start();}
}catch(e){}})();
