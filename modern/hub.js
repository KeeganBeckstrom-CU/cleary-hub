/* ===== Modern look for the Hub ===== Reads projects.js, so adding a project still means adding one entry there. */
(function(){
const root=document.documentElement; root.classList.add('mx'); root.dataset.mxteam='hub';
const $=(s,r=document)=>r.querySelector(s), P=window.HUB_PROJECTS||[], esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* 2027 spring schedule, from the team calendar: first day, dates, opponent, home or away, games */
const G=[['2027-02-05','Feb 5-6','Pikeville','at',4],['2027-02-20','Feb 20-21','Midway','at',4],['2027-02-27','Feb 27-28','Rio Grande','at',4],['2027-03-05','Mar 5-6','Lindsey Wilson','at',4],['2027-03-13','Mar 13-14','Great Lakes Christian','vs',4],['2027-03-19','Mar 19-20','Cornerstone','at',4],['2027-03-26','Mar 26-27','Rochester Christian','vs',4],['2027-04-03','Apr 3-4','Northwestern Ohio','at',4],['2027-04-09','Apr 9','Michigan-Dearborn','vs',2],['2027-04-10','Apr 10','Madonna','at',2],['2027-04-17','Apr 17','Indiana Tech','at',2],['2027-04-18','Apr 18','Aquinas','at',2],['2027-04-24','Apr 24-25','Lawrence Tech','vs',4],['2027-04-30','Apr 30-May 1','Defiance','vs',4]];
const wm=document.createElement('div'); wm.className='mx-wm'; wm.innerHTML='<img src="modern/cougars.webp" alt="">'; document.body.prepend(wm);
let role='p'; try{ role=localStorage.getItem('cuhub-role')||'p'; }catch(e){}
const d=new Date(), t=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-'), up=G.filter(g=>g[0]>=t), n=up[0], days=n?Math.round((new Date(n[0]+'T12:00')-new Date(t+'T12:00'))/864e5):0;
const main=$('main'), head=$('header'); main.classList.add('mx-old');
const box=document.createElement('div'); box.className='mx-hub'; head.replaceWith(box);
const tile=(p,big)=>`<a class="mx-app ${big?'big':''}" href="${esc(p.url)}">${p.icon?`<img src="${esc(p.icon)}" alt="">`:`<i>${esc(p.name[0])}</i>`}<span><b>${esc(p.ask||p.name)}</b><small><u>${esc(p.name)}</u>${esc(p.about)}</small>${p.note?`<em>${esc(p.note)}</em>`:p.lock?'<em>Coach sign-in needed</em>':''}</span></a>`;
function draw(){
  const mine=p=>p.player?Object.assign({},p,{lock:false,more:null},p.player):p;
  const first=role==='p'?P.filter(p=>p.group==='players'||p.player).map(mine):P.filter(p=>p.group==='staff'), rest=role==='p'?P.filter(p=>p.group==='staff'&&!p.lock&&!p.player):P.filter(p=>p.group==='players'), bld=role==='c'?P.filter(p=>!['players','staff'].includes(p.group)):[];
  box.innerHTML=`<div class="mx-top"><img src="img/cu-logo.svg" alt="Cleary University"><b>Cleary Baseball Hub</b></div>
  <section class="mx-hero"><img class="mx-lg" src="modern/cougars.webp" alt=""><h1>${role==='p'?'What do you need today?':'What are you working on?'}</h1><div class="mx-role" role="group" aria-label="Who are you?"><button type="button" data-r="p" aria-pressed="${role==='p'}">I play</button><button type="button" data-r="c" aria-pressed="${role==='c'}">I coach</button></div></section>
  <div class="mx-grid"><div class="mx-apps">${first.map(p=>tile(p,1)).join('')}</div><aside>${n?`<section class="mx-card mx-game"><h2>Next game</h2><p class="mx-big">${n[3]} ${n[2]}</p><p class="mx-m">${n[1]}, ${n[4]} games</p><p class="mx-cnt"><b>${days}</b> ${days===1?'day':'days'} to go</p><h3>After that</h3><ul>${up.slice(1,5).map(g=>`<li><b>${g[3]} ${g[2]}</b><span>${g[1]}</span></li>`).join('')}</ul></section>`:''}</aside></div>
  <h2 class="mx-also">${role==='p'?'Also good to know':'What your players use'}</h2><div class="mx-apps two">${rest.map(p=>tile(p)).join('')}${bld.map(p=>tile(p)).join('')}</div>`;
  main.hidden=role!=='c';
}
box.addEventListener('click',e=>{ const b=e.target.closest('[data-r]'); if(!b) return; role=b.dataset.r; try{ localStorage.setItem('cuhub-role',role); }catch(x){} draw(); $(`[data-r=${role}]`).focus({preventScroll:true}); });
draw();
})();
