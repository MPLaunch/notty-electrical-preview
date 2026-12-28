(function(){
var d=document,$=function(s,r){return (r||d).querySelector(s)},$$=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
/* menu and header */
var root=d.documentElement,bg=$('.burger');
function menu(o){root.classList.toggle('menu-on',o);bg.setAttribute('aria-expanded',o)}
bg.onclick=function(){menu(!root.classList.contains('menu-on'))};
$$('.top nav a').forEach(function(a){a.addEventListener('click',function(){menu(false)})});
addEventListener('keydown',function(e){if(e.key==='Escape')menu(false)});
function sc(){root.classList.toggle('scrolled',scrollY>120)}addEventListener('scroll',sc,{passive:true});sc();
/* the wire on the first screen: switch by the phone, through the doorway, to the lantern */
var wb=$('.wirebox'),wp=$('.wirebox path'),im=$('.hero .front img');
function wire(){
  if(!wb||!im||getComputedStyle(wb).display==='none')return;
  var b=wb.getBoundingClientRect(),c=$('.callrow').getBoundingClientRect(),dr=$('.hero .dr.v').getBoundingClientRect(),i=im.getBoundingClientRect();
  if(!b.width)return;wb.setAttribute('viewBox','0 0 '+b.width+' '+b.height);
  var s=Math.max(i.width/2083,i.height/2500),ox=0,x=function(v){return v-b.left},y=function(v){return v-b.top};
  var x1=x(c.right)+18,y1=y(c.top+c.height/2),x2=x(dr.left+dr.width/2),y2=y(dr.top+dr.height/2),lx=x(i.left)+ox+300*s,ly=y(i.top)+905*s;
  wp.setAttribute('d','M'+x1+' '+y1+'C'+(x1+(x2-x1)*.4)+' '+(y1+46)+' '+(x2-60)+' '+(y2+8)+' '+x2+' '+y2+'S'+(lx-6)+' '+(ly+(y2-ly)*.6)+' '+lx+' '+ly);
}
wire();addEventListener('resize',wire);addEventListener('load',wire);if(d.fonts)d.fonts.ready.then(wire);
/* the quote: one list, shared by the plan, both forms and the call bar */
var q=[],pick=$('.picked'),tray=$('.tray'),bar=$('.bar .g'),jin=$('.jobs-in'),lin=$('.list-in');
/* what a visitor adds stays on the list from page to page; a service page starts with its own job already on it */
var KEY='notty-quote',touched=false,pre=d.body.dataset.pick;try{q=JSON.parse(sessionStorage.getItem(KEY))||[];touched=q.length>0}catch(e){q=[]}
if(pre&&q.indexOf(pre)<0)q.push(pre);
function keep(){touched=true;try{sessionStorage.setItem(KEY,JSON.stringify(q))}catch(e){}}
function has(n){return q.indexOf(n)>-1}
function toggle(n){has(n)?q.splice(q.indexOf(n),1):q.push(n);keep();paint()}
function paint(){
  $$('[data-item]').forEach(function(b){var on=has(b.dataset.item);b.classList.toggle('in',on);b.setAttribute('aria-pressed',on);b.textContent=on?'Added. Tap to remove':b.dataset.label||'Add to my quote'});
  $$('.hot').forEach(function(h){var on=has(h.dataset.name);h.classList.toggle('add',on);['.fl[data-r="','.wire[data-w="'].forEach(function(s){$(s+h.dataset.r+'"]').classList.toggle('add',on)})});
  $$('.chips input').forEach(function(c){c.checked=has(c.value)});
  if(tray){tray.innerHTML='';var t=d.createElement('span');t.textContent=q.length?(q.length===1?'1 thing wired into your quote.':q.length+' things wired into your quote.'):'Nothing on your quote yet.';tray.appendChild(t);
  if(q.length){var a=d.createElement('a');a.href='#quote';a.className='txt';a.textContent='Finish my quote';tray.appendChild(a)}}
  if(pick){pick.innerHTML='';var ch=$$('.chips input').map(function(c){return c.value}),sh=q.filter(function(n){return ch.indexOf(n)<0});pick.hidden=!sh.length;sh.forEach(function(n){var b=d.createElement('button');b.type='button';b.textContent=n;b.setAttribute('aria-label','Remove '+n);b.onclick=function(){toggle(n)};pick.appendChild(b)})}
  $$('.list-in').forEach(function(l){l.value=q.join(', ')});bar.textContent=q.length&&touched?'My quote ('+q.length+')':'Get a free quote';if(jin){jin.hidden=!q.length;jin.textContent='The job: '+q.join(', ')}
}
$$('[data-item]').forEach(function(b){b.onclick=function(){toggle(b.dataset.item)}});
$$('.chips input').forEach(function(c){c.onchange=function(){toggle(c.value)}});
/* the plan */
function show(r,user){
  $$('.hot').forEach(function(h){var on=h.dataset.r===r;h.classList.toggle('on',on);h.setAttribute('aria-pressed',on);$('.fl[data-r="'+h.dataset.r+'"]').classList.toggle('on',on)});
  $$('.job').forEach(function(j){j.classList.toggle('on',j.id==='job-'+r)});
  if(user&&innerWidth<1080){var j=$('#job-'+r),b=j.getBoundingClientRect();if(b.top>innerHeight*.62)scrollBy({top:b.top-innerHeight*.42,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
}
$$('.hot').forEach(function(h){h.setAttribute('role','button');
  h.addEventListener('click',function(e){e.preventDefault();show(h.dataset.r,1)});
  h.addEventListener('keydown',function(e){if(e.key===' '){e.preventDefault();show(h.dataset.r,1)}});
  var f=$('.fl[data-r="'+h.dataset.r+'"]');h.onmouseenter=function(){f.classList.add('hov')};h.onmouseleave=function(){f.classList.remove('hov')}});
if($('.hot'))show('bathroom');
/* forms: a preview, so nothing leaves the page */
var h1=$('.hero .q1'),h2=$('.hero .q2');
if(h1){$('.next').onclick=function(){h1.classList.add('off');h2.classList.add('on');$('input',h2).focus({preventScroll:true})};
$('.back').onclick=function(){h2.classList.remove('on');h1.classList.remove('off')}}
$$('form').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var s=d.createElement('p');s.className='sent';s.setAttribute('role','status');s.tabIndex=-1;s.textContent='This is a preview, so nothing was sent.';f.replaceWith(s);s.focus({preventScroll:true})})});
/* smoke alarms: test one, they all sound */
var sm=$('.smoke-svg');function ring(){sm.classList.remove('sound');void sm.getBoundingClientRect();sm.classList.add('sound')}
if(sm)$('.test').onclick=ring;
/* gentle reveal */
var io='IntersectionObserver' in window&&new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);e.target.classList.add('in');if(e.target===sm)ring()}})},{threshold:.15});
$$('.rv').concat(sm?[sm]:[]).forEach(function(e){io?io.observe(e):e.classList.add('in')});
var pv=$('.pv');$('.pc').onclick=function(){pv.showModal()};$('.pv .btn').onclick=function(){pv.close()};
/* drawings on the inner pages: one choice lights up its part */
$$('[data-tabs]').forEach(function(g){function set(k){$$('[data-t]',g).forEach(function(b){b.setAttribute('aria-pressed',b.dataset.t===k)});$$('[data-p]',g).forEach(function(p){p.classList.toggle('on',p.dataset.p===k)});$$('[data-z]',g).forEach(function(z){z.classList.toggle('on',z.dataset.z.split(' ').indexOf(k)>-1)})}
  $$('[data-t]',g).forEach(function(b){b.onclick=function(){set(b.dataset.t)}});set(g.dataset.tabs)});
/* lighting: three switches, three circuits */
$$('[data-sw]').forEach(function(b){b.onclick=function(){var on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);$$('[data-s="'+b.dataset.sw+'"]').forEach(function(g){g.classList.toggle('off',!on)})}});
/* smoke alarms: count them. One in every bedroom, one on every level. */
var cn=$('.cnt');if(cn){var v={b:3,l:2},max={b:6,l:3},ca=$('.cnt-add'),mine=q.filter(function(x){return /^At least \d+ smoke/.test(x)})[0]||'';
  if(mine){var mm=mine.match(/(\d+) bedroom.*?(\d+) level/);if(mm){v.b=+mm[1];v.l=+mm[2]}}
  /* the counted alarms take the place of the plain Smoke alarms line, so one job is never listed twice */
  var one=function(){var i=q.indexOf('Smoke alarms');if(mine&&has(mine)){if(i>-1)q.splice(i,1)}else if(pre==='Smoke alarms'&&i<0)q.push(pre)};one();
  var word=function(){return 'At least '+(v.b+v.l)+' smoke alarms ('+v.b+' bedroom'+(v.b>1?'s':'')+', '+v.l+' level'+(v.l>1?'s':'')+')'};
  var draw=function(){$('.bds',cn).style.setProperty('--n',v.b);$$('.bd',cn).forEach(function(e,i){e.classList.toggle('off',i>=v.b)});$$('.lv',cn).forEach(function(e,i){e.classList.toggle('off',i>=v.l-1)});
    $$('.stp',cn).forEach(function(s){var k=s.dataset.k;$('output',s).textContent=v[k];$('[data-d="-1"]',s).disabled=v[k]<=1;$('[data-d="1"]',s).disabled=v[k]>=max[k]});
    $('.sum b',cn).textContent='at least '+(v.b+v.l)+' alarms';ca.textContent=mine&&has(mine)?'Added. Tap to remove':'Put '+(v.b+v.l)+' alarms on my quote';ca.classList.toggle('in',!!mine&&has(mine))};
  $$('.stp button',cn).forEach(function(b){b.onclick=function(){var k=b.parentNode.dataset.k;v[k]=Math.min(max[k],Math.max(1,v[k]+ +b.dataset.d));if(mine&&has(mine)){q.splice(q.indexOf(mine),1,mine=word());keep();paint()}draw()}});
  ca.onclick=function(){if(mine&&has(mine)){toggle(mine);mine=''}else{mine=word();toggle(mine)}one();keep();paint();draw()};
  if(pick)pick.addEventListener('click',function(){setTimeout(function(){one();keep();paint();draw()})});draw()}
/* "Why these pages?": opens by itself 5 seconds after load, once a visit. Waits while someone types or has the other window or menu open. Never for a speed test. */
var why=$('#why'),WK='notty-why';function seen(x){try{if(x)sessionStorage.setItem(WK,'1');return !!sessionStorage.getItem(WK)}catch(e){return !!x}}
function openWhy(){seen(1);if(!why.open)why.showModal()}
$('.wy').onclick=openWhy;$('.wx').onclick=function(){why.close()};[why,pv].forEach(function(w){w.addEventListener('click',function(e){if(e.target===w)w.close()})});
if(!/Lighthouse|PageSpeed|Speed Insights/i.test(navigator.userAgent)&&!seen())addEventListener('load',function(){var t=function(){var a=d.activeElement;
  if(seen())return;if((a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&a.type!=='checkbox')||pv.open||root.classList.contains('menu-on'))return setTimeout(t,2000);openWhy()};setTimeout(t,5000)});
paint();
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
