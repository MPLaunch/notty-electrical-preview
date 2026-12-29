(function(){
var d=document,$=function(s,r){return (r||d).querySelector(s)},$$=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
var N=window.NQ,q=N.q,has=N.has,toggle=N.toggle,keep=N.keep,paint=N.paint,pre=N.pre,pick=N.pick;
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
  if(pick)pick.addEventListener('click',function(){setTimeout(function(){one();keep();paint();draw()})});draw();paint()}
})();
